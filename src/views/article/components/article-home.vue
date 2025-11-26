<script setup lang="ts">
import { chatService } from "@/services";
import { useCopilotStore } from "@/stores";
import { storeToRefs } from "pinia";
import { ref, nextTick, watch, computed, reactive } from "vue";
import { dayjs, ElMessage } from "element-plus";
import type { FormInstance, FormRules } from "element-plus";
import { useArticle } from "./hooks/useArticle";
import tinymceEditor from "./tinymce-editor/tinymce-editor.vue";
import i18n from "@/locales";
import { mdNoBtn, requireMessage } from "@/utils";
import { pendingXHRMap } from "@/api/interceptors/cancel";
import articleTplJson from "@/dataconfig/readable_data/client/cdc_article_tmpl_conf.json";
import noDataImg from "@/assets/img/copilot/nodata.svg";

interface Tpl {
  id: number;
  uiId: number;
  moduleName: string[];
  contentTitles: string[];
  content: string;
  tmplTitle?: string;
}

const props = defineProps<{ loading: boolean }>();
const emit = defineEmits(["update:loading"]);
const tplList: Tpl[] = articleTplJson.entries;

const { getCurrentWriting, isNewArticle } = useArticle();
const copilotStore = useCopilotStore();
const { writings, currentWriting, downloadLoading } = storeToRefs(copilotStore);

const newTplFile = async (tpl?: Tpl) => {
  editTitleDialogVisible.value = false;
  const params = {
    user_id: copilotStore.user_info?.user_id as number,
    title_name:
      tpl?.contentTitles[isZhCn.value ? 0 : 1] ||
      i18n.global.t("copilot.newFile"),
    menu_item_names: [i18n.global.t("copilot.content")],
  };
  try {
    emit("update:loading", true);
    const res = await chatService.createWriting(params);
    if (res.ret === 0 && res.new_writing_info) {
      currentWriting.value = res.new_writing_info;
      writings.value.unshift(res.new_writing_info);
      copilotStore.isNewArticle = false;
      copilotStore.htmlMd5 = "";
      copilotStore.valueHtml = tpl?.content || "";
      setTimeout(() => editorRef.value?.autoSave(), 500);
    } else {
      ElMessage.error(res.msg);
    }
  } catch {
    emit("update:loading", false);
  }
};

const editTitleDialogVisible = ref(false);


const editorRef = ref();

const designTplDialogVisible = ref(false);
const designFormRef = ref<FormInstance>();
const designForm = reactive({
  type: 1,
  other_type: "",
  subject: "",
  required: i18n.global.t("copilot.outlinePrompt"),
  optional: "",
});
const designRules = computed<FormRules>(() => {
  return {
    type: [
      {
        required: true,
      },
    ],
    other_type: [
      {
        required: true,
        message: requireMessage(i18n.global.t("copilot.articleType")),
      },
    ],
    subject: [
      {
        required: true,
        message: requireMessage(i18n.global.t("copilot.topic")),
      },
    ],
    required: [
      {
        required: true,
        message: requireMessage(i18n.global.t("copilot.designRequire")),
      },
    ],
  };
});
const generateLoading = ref(false);
const showTpl = ref(false);
const generateTpl = () => {
  designFormRef.value?.validate(async (valid: boolean) => {
    if (valid) {
      const params = {
        tools: ["outline_generate"],
        style:
          designForm.type === 4
            ? designForm.other_type
            : i18n.global.t(`copilot.designType${designForm.type}`),
        subject: designForm.subject,
        required: designForm.required,
        optional: designForm.optional,
      };
      try {
        generateLoading.value = true;
        showTpl.value = true;
        const res = await chatService.writingWithAiNoStream(params);
        if (res.ret === 0) {
          console.log(res);
          const htmlInfo = mdNoBtn.render(
            res.messages?.[0].data?.content || ""
          );
          anchorHtmlList.value.push(htmlInfo);
          tplIndex.value = anchorHtmlList.value.length - 1;
        } else {
          ElMessage.error(res.msg);
        }
      } finally {
        generateLoading.value = false;
      }
    }
  });
};

const applyTpl = async () => {
  designTplDialogVisible.value = false;
  const title_name = i18n.global.t("copilot.newFile");
  const params = {
    user_id: copilotStore.user_info?.user_id as number,
    title_name,
    menu_item_names: [i18n.global.t("copilot.content")],
  };
  try {
    emit("update:loading", true);
    const res = await chatService.createWriting(params);
    if (res.ret === 0 && res.new_writing_info) {
      currentWriting.value = res.new_writing_info;
      writings.value.unshift(res.new_writing_info);
      copilotStore.isNewArticle = false;
      copilotStore.htmlMd5 = "";
      copilotStore.valueHtml = anchorHtmlList.value[tplIndex.value] || "";
      nextTick(() => editorRef.value?.autoSave());
    } else {
      ElMessage.error(res.msg);
    }
  } catch {
    emit("update:loading", false);
  }
};
const anchorHtmlList = ref<string[]>([]);
const tplIndex = ref(-1);
const onDesignDialogClosed = () => {
  const designCancel = pendingXHRMap.get(
    JSON.stringify({ duplicatedKey: "postchat_svr/writing_with_ai_no_stream" })
  );
  designCancel && designCancel();
  showTpl.value = false;
  anchorHtmlList.value = [];
  designForm.other_type = "";
  designForm.type = 1;
};

const isZhCn = computed(() => i18n.global.locale.value === "zhCn");
</script>
<template>
  <el-scrollbar v-show="isNewArticle" class="new-article">
    <div class="title">
      {{ $t("copilot.newPaper") }}
    </div>
    <div class="new-article-list">
      <div class="new-article-item">
        <el-button @click="newTplFile()"
          ><svg-icon
            icon="copilot-plus"
            :size="32"
            color="currentColor"
          ></svg-icon
        ></el-button>
        <span>{{ $t("copilot.blankDocument") }}</span>
      </div>
      <div class="new-article-item" v-for="item in tplList" :key="item.id">
        <el-button @click="newTplFile(item)">
          <span class="template-title" v-if="item.tmplTitle">{{
            item.tmplTitle
          }}</span>
          <svg-icon
            :icon="
              item.uiId === 1 ? 'copilot-template' : 'copilot-template-fund'
            "
            class="template-icon"
          ></svg-icon>
        </el-button>
        <span>{{ item.moduleName[isZhCn ? 0 : 1] }}</span>
      </div>
      <div class="new-article-item">
        <el-button @click="designTplDialogVisible = true">
          <span class="template-title ai-title">{{
            $t("copilot.aiTemplate")
          }}</span>
          <svg-icon icon="copilot-template-ai" class="template-icon"></svg-icon>
        </el-button>
        <span>{{ $t("copilot.aiTemplate") }}</span>
      </div>
    </div>
    <div class="title">{{ $t("copilot.recentPaper") }}</div>
    <el-table :data="writings.slice(0, 5)" border>
      <template #empty>
        <el-empty
          class="nodata"
          :description="$t('copilot.noData')"
          :image-size="180"
          :image="noDataImg"
        />
      </template>
      <el-table-column :label="$t('copilot.paperTitle')" min-width="75%">
        <template #default="scope">
          <div
            class="truncate paper-title"
            @click="getCurrentWriting(scope.row)"
          >
            <svg-icon :size="16" icon="article-file"></svg-icon>
            {{ scope.row.title_name }}
          </div>
        </template>
      </el-table-column>
      <el-table-column :label="$t('copilot.updatedTime')" min-width="25%">
        <template #default="scope">
          <span class="color-#939cab">
            {{
              dayjs.unix(scope.row.edited_time).format("YYYY-MM-DD HH:mm:ss") +
              $t("copilot.updated")
            }}
          </span>
        </template>
      </el-table-column>
    </el-table>
  </el-scrollbar>
  <tinymce-Editor
    ref="editorRef"
    v-if="!isNewArticle && !downloadLoading"
  ></tinymce-Editor>
  <el-dialog
    class="design-tpl-dialog"
    v-model="designTplDialogVisible"
    width="720px"
    :title="$t(showTpl ? 'copilot.articleOutline' : 'copilot.designOutline')"
    append-to-body
    @close="designFormRef?.resetFields()"
    @closed="onDesignDialogClosed()"
  >
    <el-scrollbar v-if="showTpl" max-height="50vh" v-loading="generateLoading">
      <div class="anchor-bar" v-html="anchorHtmlList[tplIndex]"></div>
    </el-scrollbar>
    <el-form
      v-show="!showTpl"
      ref="designFormRef"
      label-position="left"
      label-width="96px"
      :model="designForm"
      :rules="designRules"
      class="design-form"
    >
      <el-form-item
        :label="$t('copilot.articleType')"
        :prop="designForm.type === 4 ? 'other_type' : 'type'"
      >
        <el-radio-group v-model="designForm.type">
          <div class="radio-row">
            <el-radio :value="1">{{ $t("copilot.designType1") }}</el-radio>
            <el-radio :value="2">{{ $t("copilot.designType2") }}</el-radio>
            <el-radio :value="3">{{ $t("copilot.designType3") }}</el-radio>
          </div>
          <div class="radio-row">
            <el-radio :value="4">{{ $t("copilot.other") }}</el-radio>
            <el-input
              v-trim
              v-show="designForm.type === 4"
              v-model="designForm.other_type"
              :placeholder="$t('copilot.pleaseInput')"
            ></el-input>
          </div>
        </el-radio-group>
      </el-form-item>
      <el-form-item :label="$t('copilot.topic')" prop="subject">
        <el-input
          v-trim
          v-model="designForm.subject"
          :placeholder="$t('copilot.pleaseInput')"
        ></el-input>
      </el-form-item>
      <el-form-item :label="$t('copilot.designRequire')" prop="required">
        <el-input
          type="textarea"
          resize="none"
          v-model="designForm.required"
          :placeholder="$t('copilot.pleaseInput')"
        ></el-input>
      </el-form-item>
      <el-form-item :label="$t('copilot.otherRequire')" prop="optional">
        <el-input
          type="textarea"
          resize="none"
          v-model="designForm.optional"
          :placeholder="$t('copilot.pleaseInput')"
        ></el-input>
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <div
          class="pagination select-none"
          :class="{
            'z--1': [0, 1].includes(anchorHtmlList.length) || !showTpl,
          }"
        >
          <el-button
            link
            :disabled="tplIndex === 0 || generateLoading"
            @click="tplIndex--"
            >
            <svg-icon :size="16" class="rotate-180" icon="copilot-chevron-right"></svg-icon>
        </el-button>
          <span>{{ tplIndex + 1 }}/{{ anchorHtmlList.length }}</span>
          <el-button
            link
            :disabled="
              tplIndex === anchorHtmlList.length - 1 || generateLoading
            "
            @click="tplIndex++"
            ><svg-icon :size="16" icon="copilot-chevron-right"></svg-icon></el-button>
        </div>
        <div class="right-bar">
          <template v-if="showTpl">
            <el-button
              link
              :disabled="generateLoading"
              @click="
                showTpl = false;
                anchorHtmlList = [];
              "
              ><svg-icon icon="copilot-rollback" :size="16"></svg-icon
              >{{ $t("copilot.reDesign") }}</el-button
            >
            <el-button
              link
              :disabled="generateLoading"
              @click="generateTpl"
              color="#939CAB"
              ><svg-icon icon="copilot-refresh" :size="16"></svg-icon
              >{{ $t("copilot.reTry") }}</el-button
            >
          </template>
          <el-button @click="designTplDialogVisible = false">
            {{ $t("copilot.cancel") }}
          </el-button>
          <el-button
            type="primary"
            v-if="showTpl"
            @click="applyTpl"
            :disabled="generateLoading"
          >
            {{ $t("copilot.apply") }}
          </el-button>
          <el-button type="primary" v-else @click="generateTpl">
            {{ $t("copilot.generateOutline") }}
          </el-button>
        </div>
      </div>
    </template>
  </el-dialog>
</template>
<style scoped lang="less">
.title {
  font-weight: bold;
  font-size: 16px;
  margin-bottom: 13px;
}

.new-article {
  padding: 24px;
}

.new-article-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, 156px);
  grid-gap: 16px;
  gap: 16px;
  margin-bottom: 36px;

  .el-button {
    margin-bottom: 6px;
  }

  .new-article-item {
    display: flex;
    position: relative;
    flex-direction: column;
    align-items: center;
    color: #414855;
    .template-icon {
      width: 110px;
      height: 146px;
      color: #ebedf0;
    }

    .template-title {
      position: absolute;
      color: #232332;
      font-weight: bold;
      top: 52px;
      left: 40px;
      right: 40px;
      font-size: 12px;
      line-height: 17px;
      white-space: pre-wrap;
    }

    .ai-title {
      background-image: linear-gradient(
        90deg,
        #93F1E5 0%,
        #2EC5B1 34%,
        #1AAEE9 66%,
        #0095FE 100%
      );
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }
  }
  .el-button {
    width: 156px;
    height: 216px;
    --el-border-color: #ebedf0;
    --el-button-text-color: #939cab;
  }
}

.paper-title {
  display: flex;
  align-items: center;
  // font-weight: bold;
  cursor: pointer;
  &:hover {
    color: var(--el-color-primary);
  }
  .svg-icon {
    flex-shrink: 0;
    margin-right: 4px;
  }
}
</style>

<style lang="less">
.design-tpl-dialog {
  .el-dialog__body {
    padding: 0;
    .el-form {
      padding: 24px 24px 0;
      .el-radio-group {
        flex-direction: column;
        align-items: start;
        .radio-row {
          display: flex;
          width: 576px;
          .el-radio {
            margin-right: 48px;
          }
          .el-input {
            margin-left: -32px;
          }
        }
      }
    }
    .anchor-bar {
      padding: 0 24px;
      min-height: 264px;
    }
  }
  .el-dialog__footer {
    padding: 16px 24px 24px;
    .dialog-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      .pagination {
        display: flex;
        align-items: center;
        height: 16px;
        color: #939cab;
        padding-top: 0;
      }

      .right-bar {
        .el-button + .el-button {
          margin-left: 8px;
        }
        .el-button.is-link {
          color: #939cab;
          margin-right: 8px;
        }
        .svg-icon {
          margin-right: 4px;
        }
      }
    }
  }
}
</style>
