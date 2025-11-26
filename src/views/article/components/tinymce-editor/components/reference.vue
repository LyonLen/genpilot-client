<script setup lang="ts">
import { chatService } from "@/services";
import {libraryServices} from "@/services";
import i18n from "@/locales";
import {useCopilotStore, useLibraryStore} from "@/stores";
import { checkIsValidHttpUrl, requireMessage } from "@/utils";
import { ElMessage } from "element-plus";
import type { FormRules, FormInstance } from "element-plus";
import { storeToRefs } from "pinia";
import tinymce from "tinymce";
import { computed, nextTick, reactive, ref, watch ,onMounted} from "vue";
import {cloneDeep, omit} from "lodash";
import dateBaseList from "@/views/literature/components/db-details.vue";
import type {Writing} from "@/types";
import {useArticle} from "@/views/article/components/hooks/useArticle";
import { vOnClickOutside } from "@vueuse/components";

const props = defineProps<{ showSidebar: boolean; isSelection: boolean }>();
const emit = defineEmits(["updateHeight", "hidePopToolbar"]);
const copilotStore = useCopilotStore();
const { currentWriting, addReferenceLoading } = storeToRefs(copilotStore);
const isZhCn = computed(() => i18n.global.locale.value === "zhCn");
const addReferenceDialogRef = ref();
const addReferenceFormRef = ref<FormInstance>();
const showReference = ref(true);

const addReferenceVisible = ref(false);
// 自定义作者校验
const checkAuthors = (rule: any, value: any, callback: any) => {
  const reg = /[^a-zA-Z.]/g; //判断是否全英文
  if (!value.length) {
    callback(new Error(requireMessage(i18n.global.t("copilot.authors"))));
  } else if (value.find((i: any) => i.firstName === "")) {
    callback(new Error(requireMessage(i18n.global.t("copilot.firstname"))));
  } else if (value.find((i: any) => i.lastName === "")) {
    callback(new Error(requireMessage(i18n.global.t("copilot.lastname"))));
  } else if (
    value.find(
      (i: any) =>
        reg.test(i.firstName) || reg.test(i.middleName) || reg.test(i.lastName)
    )
  ) {
    callback(new Error(i18n.global.t("copilot.authorsOnlyEnglish")));
  } else {
    callback();
  }
};
const addReferenceRules = computed<FormRules>(() => ({
  title: [
    {
      required: true,
      trigger: "change",
      message: requireMessage(i18n.global.t("copilot.docTitle")),
    },
  ],
  writers: [
    {
      required: true,
      validator: checkAuthors,
      trigger: "change",
    },
  ],
  release_year: [
    {
      required: true,
      trigger: "change",
      message: requireMessage(i18n.global.t("copilot.publishYear")),
    },
  ],
  journal_name: [
    {
      required: true,
      message: requireMessage(i18n.global.t("copilot.journal")),
    },
  ],
}));
const addReferenceForm = reactive({
  title: "",
  writers: [
    {
      firstName: "",
      middleName: "",
      lastName: "",
    },
  ],
  release_year: "",
  journal_name: "",
  journal_volume_number: "",
  journal_issue_number: "",
  journal_page_number: "",
  url: "",
});

const closeAddReference = () => {
  addReferenceFormRef.value?.resetFields();
  addReferenceForm.writers = [
    {
      firstName: "",
      middleName: "",
      lastName: "",
    },
  ];
  addReferenceForm.journal_volume_number = "";
  addReferenceForm.journal_issue_number = "";
  addReferenceForm.journal_page_number = "";
  nextTick(() => {
    tinymce.activeEditor?.focus();
  });
};

const addWriters = () => {
  addReferenceForm.writers.push({
    firstName: "",
    middleName: "",
    lastName: "",
  });
};

const referenceScrollRef = ref();
const referenceOlRef = ref();
const confirmAddReference = () => {
  addReferenceFormRef.value?.validate(async (valid: boolean) => {
    if (valid) {
      try {
        addReferenceLoading.value = true;
        const reference_info = {
          ...addReferenceForm,
          writers: addReferenceForm.writers.map((i) =>
            [
              i.firstName,
              i.middleName?.[0]?.toUpperCase(),
              i.lastName?.[0]?.toUpperCase(),
            ]
              .filter((i) => !!i)
              .join(" ")
          ),
          // 非httpUrl 加入 doi前缀
          url: !addReferenceForm.url
            ? ""
            : checkIsValidHttpUrl(addReferenceForm.url)
            ? addReferenceForm.url
            : `https://doi.org/${addReferenceForm.url}`,
        };
        const res = await chatService.writingReferenceOperate({
          writing_id: currentWriting.value?.writing_id as number,
          operate: 0,
          reference_info,
        });
        if (res.ret === 0) {
          if (!currentWriting.value?.references?.length) {
            currentWriting.value!.references = [reference_info];
          } else {
            currentWriting.value?.references?.push(reference_info);
          }
          addReferenceVisible.value = false;
          nextTick(() => scrollTop());
        } else {
          ElMessage.error(res.msg);
        }
      } finally {
        addReferenceLoading.value = false;
      }
    }
  });
};

const scrollTop = () => {
  referenceScrollRef.value.setScrollTop(referenceOlRef.value!.clientHeight);
};

// 当前文章的参考文献格式转换
const apa7LinkTransform = (item: any) => {
  const authorsList = item.writers;
  let authorsStr = "";
  if (authorsList.length > 2) {
    authorsStr = authorsList[0] + " et al. ";
  } else if (authorsList.length > 1) {
    authorsStr = authorsList.join(" & ");
  } else {
    authorsStr = authorsList[0];
  }
  return `${authorsStr} , ${item.release_year}`;
};
const currentReferences = computed(
  () =>
    currentWriting?.value?.references?.map((item) => {
      return {
        vancouver: `${item?.writers?.join(", ")}. ${item.title}. ${
          item.journal_name
        }. ${item.release_year}; ${item.journal_issue_number}(${
          item.journal_volume_number
        }): ${item.journal_page_number}`,
        apa7: `${item?.writers?.join(", ")} (${item.release_year}). ${
          item.title
        }, ${item.journal_name}, ${item.journal_volume_number}${
          item.journal_issue_number !== ""
            ? `(${item.journal_issue_number})`
            : ""
        }, ${item.journal_page_number}. ${item.url}`,
        linkStr: apa7LinkTransform(item),
        ...item,
      };
    }) || []
);

watch(
  () => currentReferences.value?.length,
  (val) => {
    if (!val) {
      showReference.value = false;
    } else {
      // 参考文献数量变化更新展开后的组件高度
      showReference.value = true;
      nextTick(() => emit("updateHeight"));
    }
  },
  {
    immediate: true,
  }
);

// 删除参考文献
const deleteReference = async (index: number, linkStr: string, url: string) => {
  addReferenceLoading.value = true;
  try {
    const res = await chatService.writingReferenceOperate({
      writing_id: currentWriting.value?.writing_id as number,
      operate: 1,
      delete_idx: index,
    });
    if (res.ret === 0) {
      currentWriting.value?.references?.splice(index, 1);
    } else {
      ElMessage.error(res.msg);
    }
  } finally {
    addReferenceLoading.value = false;
  }
};

// 插入参考文献
const insertReference = (reference: any) => {
  const htmlString = `(<a title="${reference.title}" href="${
    reference.url || "#"
  }" target="_blank" rel="noopener">${reference.linkStr}</a>)`;
  if (props.isSelection) {
    // 插入 HTML 内容到选中的文本位置, 需要先删除选中内容，再插入，直接替换回车时tinymce报错
    tinymce.activeEditor?.selection.setContent("", { format: "text" });
    tinymce.activeEditor?.insertContent(htmlString);
  } else {
    // 插入 HTML 内容到当前光标位置
    tinymce.activeEditor?.insertContent(htmlString);
  }
};

const addReference = () => {
  emit("hidePopToolbar");
  addReferenceVisible.value = true;
};



//新增参考文献
const showCascader = ref(false);
const libraryStore = useLibraryStore();
const {libraryDbList,curDataDb,batchParams} = storeToRefs(libraryStore);
const dbProps = ref({
  docdb_id: '',
  curDb: {},
  isHideAction: true,
  searchParams:{
    except_upload: true
  },
  selectconfig:{
    notLocal:true
  },
  isShowHoverClass:true,
})
const options = computed(()=>{
  return [
    {
      value: 'selectByDb',
      label: t('library.subscribed.selectByDb'),
      children:libraryDbList.value.map((lb:any)=>{
        return {...lb,...{value:lb.md5,label:lb.title}}
      })
    },
    {
      value: 'selfAdd',
      label: t('library.subscribed.manuaadd'),
    },
  ]
})
onMounted(async ()=>{
  await libraryStore.getLbDbList();
})

const selectLbVisible = ref(false);
const addHandle = (modelValue: Array<string>) => {
  const action = modelValue[0];
  let curObj:any = {};
  modelValue[1] && (curObj = libraryDbList.value.find((t:any)=>t.md5 === modelValue[1]));
  libraryStore.setCurDataDb(curObj);
  curDataDb.value = cloneDeep(curObj);
  dbProps.value.docdb_id = curDataDb.value?.md5;
  dbProps.value.curDb = curDataDb.value || {};
  switch (action) {
    case "selfAdd":
      addReference();
      break;
    case "selectByDb":
      selectLbVisible.value = true;
      break;
  }
  showCascader.value = false;
}
//确认添加文献到参考中
const selectLoading = ref(false);
const confirmSelectReference = async () => {
  console.log("选中参数",batchParams.value)
  const {select_all,select_list} = batchParams.value;
  if(!select_all && !select_list.length){
    ElMessage.warning(i18n.global.t('library.lastOne'));
    return;
  }
  // await getQuery_reference();
  selectLoading.value = true;
  queryRefrence();
}

const {t} = i18n.global;
const queryRefrence = async () => {
  selectLbVisible.value = false;
  selectLoading.value = true;
  try {
    
    let params:any = {
      writing_id: currentWriting.value?.writing_id as number,
      operate: 2,
      doc_hash: [''],
      // uid: uids,
    }
    params.doc_hash = batchParams.value.select_list.map(item => item.doc_hash);
    const res = await chatService.writingReferenceOperate(params);
    if(res.ret === 0){
      selectLbVisible.value = false;
      const reference_info = res.data_reference_info;
      ElMessage.success(t("copilot.success"));
      selectLoading.value = false;
      if (!currentWriting.value?.references?.length) {
        currentWriting.value!.references = reference_info;
      } else {
        if (currentWriting.value) {
          currentWriting.value.references = (currentWriting.value.references || []).concat(reference_info);
        }
        selectLoading.value = false;
      }
      nextTick(() => scrollTop());
    }else {
      ElMessage.error(res.msg);
      selectLoading.value = false;
    }
  }catch (e){
    console.log("error");
    selectLoading.value = false;
  }
}
//生成引用
// const  getQuery_reference = async () => {
//   const params = omit({...batchParams.value,...(batchParams.value?.searchOptions || {})},
//       ['cancel_list',"select_list",'page','page_num','page_size']);
//   const res = await libraryServices.docdb_create_reference_batch({...params,...{pmids: params.pmids || []}});
//   if(res.ret === 0) {
//     return res.data || [];
//   }else {
//     ElMessage.error(res.msg);
//     selectLoading.value = false;
//     return []
//   }
// }


const clickoutSideFun = (event:any) => {
  showCascader.value = false;
}

defineExpose({
  showReference,
  currentReferences,
  insertReference,
  scrollTop,
  clickoutSideFun
});
</script>
<template>
  <div
    :class="[
      'references',
      { collapse: showReference },
      showSidebar ? 'right-240' : 'right-0',
    ]"
    v-loading="addReferenceLoading"

  >
    <div class="references-title">
      <span class="references-title-text" v-if="currentReferences?.length">{{
        $t("copilot.referencePapers")
      }}</span>
      <span class="no-reference" v-else>
        {{ $t("copilot.noReference") }}
      </span>
      <div class="right-action" >
        <div style="position: relative;" class="custom-select-dropdown">
          <el-button size="small" :loading="selectLoading"
                     @click.stop="showCascader = !showCascader">{{
              $t("copilot.addReference")
            }}</el-button><!--addReference-->
          <el-cascader-panel v-on-click-outside="clickoutSideFun"
              class="reference_casc_popper"
              v-if="showCascader"
              style="width: fit-content" :options="options"
              @change="addHandle"
              placement="top-end"
          >
            <template #default="{ node }">
              <span :title="node.label">{{ node.label }}</span>
            </template>
          </el-cascader-panel>
        </div>
        <svg-icon
          @click="currentReferences?.length && (showReference = !showReference)"
          :class="[
            { 'rotate-90': showReference },
            { disabled: !currentReferences?.length },
          ]"
          icon="copilot-chevron-right"
          :size="16"
        ></svg-icon>
      </div>
    </div>
    <el-dialog
      class="add-reference-dialog"
      :title="$t('copilot.addReference')"
      v-model="addReferenceVisible"
      width="560px"
      append-to-body
      destroy-on-close
      @close="closeAddReference"
      ref="addReferenceDialogRef"
    >
      <el-scrollbar max-height="50vh">
        <el-form
          :model="addReferenceForm"
          :rules="addReferenceRules"
          :label-width="isZhCn ? '102px' : '144px'"
          label-position="left"
          ref="addReferenceFormRef"
        >
          <el-form-item :label="$t('copilot.docTitle')" prop="title">
            <el-input
              v-trim
              v-model="addReferenceForm.title"
              :placeholder="$t('copilot.docTitle')"
            ></el-input>
          </el-form-item>
          <el-form-item :label="$t('copilot.docAuthor')" prop="writers">
            <div
              v-for="(writer, index) in addReferenceForm.writers"
              :key="index"
              class="writer-wrap"
            >
              <el-input
                v-trim
                :placeholder="$t('copilot.firstname')"
                v-model="writer.firstName"
              ></el-input>
              <el-input
                v-trim
                :placeholder="$t('copilot.middlename')"
                v-model="writer.middleName"
              ></el-input>
              <el-input
                v-trim
                :placeholder="$t('copilot.lastname')"
                v-model="writer.lastName"
              ></el-input>
              <svg-icon
                v-if="addReferenceForm.writers.length !== 1"
                icon="copilot-remove"
                :size="16"
                @click="addReferenceForm.writers.splice(index, 1)"
              ></svg-icon>
              <svg-icon
                v-if="index === addReferenceForm.writers.length - 1"
                icon="copilot-add-small"
                :size="16"
                @click="addWriters"
              ></svg-icon>
            </div>
          </el-form-item>
          <el-form-item :label="$t('copilot.publishYear')" prop="release_year">
            <el-date-picker
              style="width: 96px"
              v-model="addReferenceForm.release_year"
              type="year"
              value-format="YYYY"
              :placeholder="$t('copilot.epub_year')"
            />
          </el-form-item>
          <el-form-item
            :label="$t('copilot.journalInfo')"
            prop="journal_name"
            class="journal-form-item"
          >
            <el-input
              v-trim
              v-model="addReferenceForm.journal_name"
              :placeholder="$t('copilot.journalName')"
            ></el-input>
          </el-form-item>
          <el-form-item label="" prop="ohter_journal_info">
            <div class="other-journal-info">
              <el-input
                v-trim
                :placeholder="$t('copilot.volumnNum')"
                v-model="addReferenceForm.journal_volume_number"
              ></el-input>
              <el-input
                v-trim
                :placeholder="$t('copilot.issueNum')"
                v-model="addReferenceForm.journal_issue_number"
              ></el-input>
              <el-input
                v-trim
                :placeholder="$t('copilot.pages')"
                v-model="addReferenceForm.journal_page_number"
              ></el-input>
            </div>
          </el-form-item>
          <el-form-item label="Url" prop="url">
            <el-input
              v-trim
              v-model="addReferenceForm.url"
              :placeholder="$t('copilot.urlPlaceholder')"
            ></el-input>
          </el-form-item>
        </el-form>
      </el-scrollbar>
      <template #footer>
        <el-button
          @click="addReferenceVisible = false"
          :loading="addReferenceLoading"
          >{{ $t("copilot.cancel") }}</el-button
        >
        <el-button
          type="primary"
          @click="confirmAddReference"
          :loading="addReferenceLoading"
          >{{ $t("copilot.confirm") }}</el-button
        >
      </template>
    </el-dialog>
    <el-scrollbar
      max-height="15vh"
      stlye="width:100%"
      v-if="showReference"
      ref="referenceScrollRef"
    >
      <ol v-if="currentReferences?.length" ref="referenceOlRef">
        <div
          :title="reference.apa7"
          class="max-line-2 reference-item"
          v-for="(reference, index) in currentReferences || []"
          :key="index"
        >
          <li v-if="reference?.msg" v-html="reference?.msg"></li>
          <li v-else>
            <a v-if="reference.url" :href="reference.url">{{
              reference.apa7
            }}</a>
            <span v-else>{{ reference.apa7 }}</span>
          </li>
          <div class="reference-item-action">
            <svg-icon
              icon="copilot-plus"
              :size="16"
              @click="insertReference(reference)"
            ></svg-icon>
            <svg-icon
              icon="copilot-delete"
              :size="16"
              @click="deleteReference(index, reference.linkStr, reference.url)"
            ></svg-icon>
          </div>
        </div>
      </ol>
    </el-scrollbar>
    <el-dialog
        class="add-reference-dialog select-reference-dialog"
        :title="$t('copilot.addReference')"
        v-model="selectLbVisible"
        width="1000px"
        append-to-body
        destroy-on-close>
      <div style="height: 55vh;overflow:hidden;">
        <dateBaseList ref="dbRef"
                      v-bind="dbProps"
        ></dateBaseList>
      </div>
      <template #footer>
        <span class="right_btn">
            <el-icon><WarningFilled /></el-icon>
            {{$t("library.subscribed.selectDbTips")}}
        </span>
        <el-space>
          <el-button
               @click="selectLbVisible = false">{{ $t("copilot.cancel") }}</el-button
          >
          <el-button
              type="primary"
              @click="confirmSelectReference"
          >{{ $t("copilot.confirm") }}</el-button
          >
        </el-space>

      </template>
    </el-dialog>
  </div>
</template>
<style scoped lang="less">
.references {
  position: absolute;
  box-sizing: border-box;
  left: 0;
  bottom: 0;
  padding: 24px;
  min-height: 78px;
  border-top: 1px solid #ebedf0;
  z-index: 1;
  &.collapse {
    padding: 16px 0 0;
    border: none;
    margin: 1px;
    background: #fff;
    .references-title {
      padding: 0 24px;
    }
    &::before {
      content: "";
      position: absolute;
      height: 48px;
      top: -48px;
      left: 16px;
      right: 16px;
      background: linear-gradient(
        180deg,
        rgba(255, 255, 255, 0) 0%,
        #ffffff 100%
      );
      pointer-events: none;
    }
  }

  &-title {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0;
    margin-bottom: 4px;

    &-text {
      cursor: pointer;
      font-weight: bold;
      font-size: 16px;
      &:hover {
        color: var(--el-color-primary);
      }
    }

    .no-reference {
      font-weight: bold;
      font-size: 16px;
      color: #939cab;
    }

    .right-action {
      display: flex;
      align-items: center;
      .svg-icon {
        &.disabled {
          color: #bec4cd !important;
          cursor: not-allowed;
        }
        margin-left: 16px;
        cursor: pointer;
        &:hover {
          color: var(--el-color-primary);
        }
      }
    }
  }

  // :deep(ol) {
  //   padding-inline-start: 16px;
  //   & > li {
  //     padding-left: 8px;
  //   }
  //   & > li::marker {
  //     color: #bec4cd;
  //   }
  // }

  ol {
    padding-inline-start: 8px;
    margin: 0;
    .reference-item {
      padding: 4px 16px;
      max-height: 52px;
      line-height: 22px;
      position: relative;

      &-action {
        position: absolute;
        right: 0;
        top: 0;
        bottom: 0;
        align-items: center;
        padding-left: 56px;
        display: none;

        background: linear-gradient(
          90deg,
          rgba(239, 250, 249, 0) 0%,
          #EFFAF9 25%,
          #EFFAF9 100%
        );
        .svg-icon {
          cursor: pointer;
          margin-right: 16px;
          &:hover {
            color: var(--el-color-primary);
          }
        }
      }

      li {
        margin-left: 16px;
        padding-left: 8px;

        a:not(:hover) {
          color: #232332;
        }
      }
      li::marker {
        color: #bec4cd;
      }
      &:hover {
        .reference-item-action {
          display: flex;
        }
        background: var(--el-color-primary-light-10);
        border-radius: 0px 2px 2px 0px;
      }
    }
  }
}

.writer-wrap {
  display: flex;
  align-items: center;
  &:not(:last-child) {
    margin-bottom: 8px;
  }
  .el-input {
    width: 96px;
    &:not(:first-child) {
      margin-left: 8px;
    }
  }

  .svg-icon {
    margin-left: 16px;
    cursor: pointer;
    &:hover {
      color: var(--el-color-primary);
    }
  }
}

.other-journal-info {
  margin-top: -10px;
  display: flex;
  .el-input {
    width: 100px;
    &:not(:first-child) {
      margin-left: 8px;
    }
    &:last-child {
      width: calc(100% - 200px);
    }
  }
}
</style>

<style lang="less">
.add-reference-dialog {
  .journal-form-item {
    .el-form-item__error {
      top: calc(100% + 40px);
    }
  }
  .el-form-item__label {
    white-space: nowrap;
  }
  .el-dialog__footer {
    padding: 0 24px 24px;
  }
}
/*.batch_popper{
  position: absolute;
  bottom: 32px;
  background-color: #ffffff;
}*/
.reference_casc_popper{
  box-shadow: var(--el-cascader-menu-shadow);
  border: 0px;
  bottom: 32px;
  position: absolute;
  z-index: 1;
  background: #ffffff;
  .el-scrollbar{
    &:nth-child(1){
      border: 0px;
    }
    &:nth-child(2){
      border-left: 3px solid #EBEDF0;
    }
    width: 140px;
    min-width: 120px;
    .el-cascader-node{
      padding: 0px 8px;
      .el-cascader-node__prefix{
        display: none;
      }
    }
    .el-cascader-menu__wrap{
      height: 155px;
    }
  }
  .el-cascader-node:not(.is-disabled):focus, .el-cascader-node:not(.is-disabled):hover{
    background-color: var(--el-menu-hover-bg-color);
    color: var(--el-menu-hover-text-color);
    outline: none;
  }
}
.select-reference-dialog{
  .el-dialog__body{
    padding-top: 0px;
  }
  .el-dialog__footer{
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    .right_btn{
      color: #939CAB;
      gap: 4px;
      text-align: left;
      height: 32px;
      line-height: 32px;
    }
  }
}
</style>
