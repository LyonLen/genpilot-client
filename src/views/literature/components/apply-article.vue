<template>
 <div class="apply_acticle_box" v-on-click-outside="clickoutSideFun" :exclude="['.custom-select-dropdown']">
    <span class="el-dropdown-link" >
       <slot name="content_btn"></slot>
       <el-button v-show="!hasSlot" :loading="applying"
                  @click="updateVisible()"
                  text>
         <svg-icon v-show="!applying"
             icon="copilot-applyAct"
             :size="16"
         ></svg-icon>
         {{$t('library.subscribed.relateArite')}}
       </el-button>
    </span>
   <div class="dropdown_proper" v-show="uploadDialogVisible">
     <div class="dropdown_proper_left">
       <div v-for="(art,indexA) in writings" class="dropdown_proper_item"
            :key="indexA"
            @click.stop="handleCommand(art.writing_id)"
       >
         <span :title="art.title_name">
           {{art.title_name}}
         </span>
       </div>
       <div class="dropdown_proper_fix">
         <div v-if="!addArticleVisible"
              class="dropdown_proper_item"
              @click.stop="handleCommand('addNew')"
         >
           <svg-icon :size="14" icon="copilot-plus"></svg-icon
           >{{ $t('copilot.newPaper') }}
         </div>
         <div v-else class="dropdown_proper_item">
           <el-select
               v-model="designForm.type"
               :placeholder="$t('library.subscribed.Collation')"
               popper-class="custom-select-dropdown"
               @visible-change="isDropdownOpen = $event"
           >
             <el-option
                 :label="$t('copilot.blankDocument')"
                 value="5"
             />
             <el-option
                 v-for="item in tplList"
                 :key="item.uiId"
                 :label="item.moduleName[isZhCn ? 0 : 1]"
                 :value="item.id"
             />
           </el-select>
         </div>
       </div>
     </div>
     <div class="drowpdown_input" v-show="addArticleVisible">
       <el-input v-model="designForm.name"
                 type="textarea"
                 autosize
                 clearable
                 :placeholder="$t('copilot.paperTitle')"
                 @keyup.enter="newTplFile()"></el-input>
     </div>
   </div>
 </div>
</template>

<script setup lang="ts">
import {onMounted, ref, computed, watch} from "vue";
import {useCopilotStore, useLibraryStore} from "@/stores";
import {storeToRefs} from "pinia";
import articleTplJson from "@/dataconfig/readable_data/client/cdc_article_tmpl_conf.json";
import i18n from "@/locales";
import {chatService} from "@/services";
import {ElMessage} from "element-plus";
import {useArticle} from "@/views/article/components/hooks/useArticle";
import {useRouter} from "vue-router";
import {Writing} from "@/types";
import {isFunction} from "lodash";
import { vOnClickOutside } from "@vueuse/components";

interface Tpl {
  id: number;
  uiId: number;
  moduleName: string[];
  contentTitles: string[];
  content: string;
  tmplTitle?: string;
}
const tplList: Tpl[] = articleTplJson.entries;

const props = defineProps<{
  visible?: any;
  hasSlot?: boolean;
  docHashs?: string[];
  selectCallback?: (data: any) => void;
  curLibrary?: any
}>();
const emit = defineEmits(['update:visible','update:loading']);
const applying = ref(false);
const uploadDialogVisible = computed({
  get() {
    return props.visible;
  },
  set(visible: boolean) {
    emit("update:visible", visible);
  },
});
const updateVisible = (show?:boolean | undefined) => {
  uploadDialogVisible.value = !uploadDialogVisible.value;
  if(show !== undefined){
    uploadDialogVisible.value = show;
  }
  addArticleVisible.value = false;
}
const designForm = ref({
  type: '5',
  name: ''
});

const isZhCn = computed(() => i18n.global.locale.value === "zhCn");
const copilotStore = useCopilotStore();
const { writings, currentWriting, downloadLoading } = storeToRefs(copilotStore);
const newTplFile = async (id?: any) => {
  if(designForm.value.name === ""){
    updateVisible(false);
    return;
  }
  applying.value = true;
  emit('update:visible', true);
  emit('update:loading', true);
  updateVisible(false);
  const tpl = tplList.find((item) => item.id == Number(designForm.value.type));
  const params = {
    user_id: copilotStore.user_info?.user_id as number,
    title_name: tpl?.contentTitles[isZhCn.value ? 0 : 1] ||
        i18n.global.t("copilot.newFile"),
    menu_item_names: [i18n.global.t("copilot.content")],
  };
  try {
    const res = await chatService.createWriting(params);
    if (res.ret === 0 && res.new_writing_info) {
      currentWriting.value = res.new_writing_info;
      writings.value.unshift(res.new_writing_info);
      copilotStore.isNewArticle = false;
      copilotStore.htmlMd5 = "";
      copilotStore.valueHtml = tpl?.content || "";
      setTimeout(async () => {
        await copilotStore.saveWriting(
            currentWriting.value?.writing_id as number,
            0
        );
        await saveTitle();
        updateVisible(false);
        designForm.value.name = '';
        handleCommand(currentWriting.value?.writing_id);
      }, 500);
    } else {
      ElMessage.error(res.msg);
    }
  } catch (e){
    console.log("error")
  }
};

// 保存文章标题
const saveTitle = async () => {
  const oldTitle = currentWriting.value?.title_name;
  if (designForm.value.name === "") {
    designForm.value.name = oldTitle as string;
  } else if (designForm.value.name !== oldTitle) {
    try {
      const res = await CopilotService.operateWritingInfo({
        user_id: copilotStore.user_info?.user_id as number,
        writing_id: currentWriting.value?.writing_id as number,
        operate: 0,
        new_title_name: designForm.value.name,
      });
      if (res.ret === 0) {
        currentWriting.value!.title_name = designForm.value.name ?? "";
      } else {
        ElMessage.error(res.msg);
      }
    } catch (e) {
      console.log("error")
    }
  }
};
const { getCurrentWriting } = useArticle();
const router = useRouter();
const addArticleVisible = ref<any>(false);
const handleCommand = async (command:any) => {
  if(command === 'addNew'){
    addArticleVisible.value = true;
    return;
  }
  applying.value = true;
  emit('update:visible', true);
  emit('update:loading', true);
  updateVisible(false);
  currentWriting.value = (writings.value.find((item:any) => item.writing_id === (command as number))) as Writing;
  //插入引用
  if(props.selectCallback && isFunction(props.selectCallback)){
    props.selectCallback(currentWriting.value);
    return;
  }
  queryRefrence();
}

const {t} = i18n.global;
const libraryStore = useLibraryStore();
const {curLibraryInfo,batchParams} = storeToRefs(libraryStore);
const queryRefrence = async () => {
  try {
    let params:any = {
      writing_id: currentWriting.value?.writing_id as number,
      operate: 2,
      doc_hash: [''],
      uid: [''],
    }
    if(props.curLibrary || batchParams.value.select_list.length > 0)
      params.doc_hash = props.curLibrary ? [props.curLibrary.doc_hash] : batchParams.value.select_list.map(item => item.doc_hash);
    if(props.hasSlot && props.docHashs && props.docHashs.length > 0){
      params.uid = props.docHashs;
      //eslint-disable-next-line
      delete params.doc_hash;
    }else {
      //eslint-disable-next-line
      delete params.uid;
    }
    const res = await CopilotService.writingReferenceOperate(params);
    if(res.ret === 0){
      ElMessage.success(t("copilot.success"));
      getCurrentWriting(currentWriting.value as Writing);
      applying.value = false;
      emit('update:visible', false);
      emit('update:loading', false);
      router.push({
        name:"ArticleWriting",
      })
    }else {
      applying.value = false;
      emit('update:visible', false);
      emit('update:loading', false);
      ElMessage.error(res.msg);
    }
  }catch (e){
    applying.value = false;
    emit('update:visible', false);
    emit('update:loading', false);
    console.log("error")
  }
}

//点击其他地方设置updateVisible为false
const handleClick = (e:any) => {
  // debugger
  // if (!document.querySelector('.apply_acticle_box')?.contains(e.target)) {
  //   updateVisible(false);
  // }
}
onMounted(async () => {
  window.addEventListener('click', handleClick);
  if(writings.value.length === 0){
    await copilotStore.getWritings();
  }
})
defineExpose({
  updateVisible
})

const isDropdownOpen = ref(false)
const clickoutSideFun = (event:any) => {
  const dropdowns = document.querySelectorAll('.el-select-dropdown');
  const isClickingDropdown = Array.from(dropdowns).some(dropdown =>
      dropdown.contains(event?.target)
  );
  if (!isClickingDropdown) {
    // 执行关闭逻辑
    uploadDialogVisible.value = false;
    addArticleVisible.value = false;
  }
  // console.log(e.target.offsetParent?.classNamee.target.className || e.target.offsetParent?.className)
  // if(['el-select-dropdown__item is-hovering'].includes(e.target.className || e.target.offsetParent?.className))return;

}
</script>

<style scoped lang="less">
.apply_acticle_box{
  position: relative;
  .dropdown_proper{
    position: absolute;
    bottom: 34px;
    background: var(--el-bg-color-overlay);
    border: 1px solid var(--el-border-color-light);
    box-shadow: var(--el-cascader-menu-shadow);
    display: flex;
    right: 0px;
    padding-bottom: 2px;
    &_left{
      max-height: 208px;
      overflow-y: auto;
    }
    &_fix{
      position: sticky;
      bottom: 0px;
      background-color: #FFFFFF;
      box-shadow: inset 0px 1px 0px 0px #EBEDF0;
      border-radius: 0px 0px 2px 0px;
    }
    &_item{
      position: relative;
      display: flex;
      align-items: center;
      padding: 0px 16px;
      height: 34px;
      line-height: 34px;
      outline: none;
      width: 120px;
      cursor: pointer;
      color: #232332;
      span{
        text-overflow: ellipsis;
        overflow: hidden;
        white-space: nowrap;
        -webkit-line-clamp: 1;
        display: inline-block;
      }
      &:hover{
        background-color: var(--el-menu-hover-bg-color);
        color: var(--el-menu-hover-text-color);
        outline: none;
        :deep(.el-select){
          .el-select__wrapper{
            background-color: transparent;
            color: var(--el-menu-hover-text-color);
          }
        }
      }
    }
    .drowpdown_input{
      width: 192px;
      display: flex;
      align-items: end;
      padding: 0px 16px;
      border-left: 1px var(--el-border-color) var(--el-border-style);
    }
    :deep(.el-select){
      border: 0px;
      .el-select__wrapper{
        border: 0px;
        padding: 0px;
        box-shadow: none;
      }
    }
  }
}
.el-dropdown-link{
  span{
    display: flex;
    align-items: center;
    cursor: pointer;
    gap: 4px;
    height: 19px;
    &:hover{
      color: var(--el-color-primary);
    }
  }
  .el-button{
    padding: 0px;
    color: #232332!important;
    font-family: Roboto;
    font-size: 14px;
    .svg-icon{
      padding-right: 4px;
      width: 18px!important;
      height: 18px!important;
    }
    &:hover{
      color: var(--el-color-primary);
      background-color: transparent;
      opacity: 1;
    }
  }
}
</style>