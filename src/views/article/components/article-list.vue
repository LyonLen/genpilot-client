<script setup lang="ts">
import i18n from "@/locales";
import { useCopilotStore } from "@/stores";
import { ElMessage } from "element-plus";
import { storeToRefs } from "pinia";
import { ref, nextTick, computed } from "vue";
import { useArticle } from "./hooks/useArticle";
import { chatService } from "@/services";
import { vOnClickOutside } from "@vueuse/components";
import type { Session } from "@/types";

const emit = defineEmits(["getDetail", "addArticle", "update:loading"]);

defineProps<{
  loading: boolean;
  // showBack: boolean;
}>();

const copilotStore = useCopilotStore();

const { writings, currentWriting, downloadLoading, isNewArticle } =
  storeToRefs(copilotStore);

const searchText = ref("");

const { getCurrentWriting } = useArticle();

const addNewArticle = async () => {
  copilotStore.addNewArticle();
};

const onDelete = async (id: number) => {
  emit("update:loading", true);
  try {
    const res = await chatService.operateWritingInfo({
      user_id: copilotStore.user_info?.user_id as number,
      writing_id: id,
      operate: 1,
    });
    if (res.ret === 0) {
      const index = writings.value.findIndex(
        (writing) => writing.writing_id === id
      );
      writings.value.splice(index, 1);
      if (id === currentWriting.value!.writing_id) {
        addNewArticle();
      }
    } else {
      ElMessage.error(res.msg);
    }
  } finally {
    emit("update:loading", false);
  }
};

const editTitle = ref("");
const editInputRefs = ref<any>({});

const startEdit = (item: any) => {
  const i = writings.value.find(
    (writing) => writing.writing_id === item.writing_id
  );
  if (i) {
    i.isEdit = true;
    i.dropShow = false;
    editTitle.value = item.title_name;
    nextTick(() => {
      editInputRefs.value[item.writing_id].focus();
    });
  }
};

const saveEditTitle = async (i: any) => {
  const item = writings.value.find(
    (writing) => writing.writing_id === i.writing_id
  ) as any;
  if (item) {
    if (editTitle.value === "") {
      ElMessage.error(i18n.global.t("copilot.newTitleTips"));
    } else if (item.title_name === editTitle.value) {
      item.isEdit = false;
    } else {
      try {
        const res = await chatService.operateWritingInfo({
          user_id: copilotStore.user_info?.user_id as number,
          writing_id: i.writing_id,
          operate: 0,
          new_title_name: editTitle.value,
        });
        if (res.ret === 0) {
          item.isEdit = false;
          item.title_name = editTitle.value;
          if (i.writing_id === currentWriting.value?.writing_id) {
            currentWriting.value!.title_name = editTitle.value;
          }
        } else {
          ElMessage.error(res.msg);
        }
      } catch (e) {
        return;
      }
    }
  }
};

const cancelEdit = async (i: any) => {
  const item = writings.value.find(
    (writing) => writing.writing_id === i.writing_id
  ) as any;
  item.isEdit = false;
};

const onDropShow = (item: any, e: any) => {
  const i = writings.value.find(
    (writing) => writing.writing_id === item.writing_id
  );
  if (i) {
    i.dropShow = e;
  }
};

const searchResult = computed(() =>
  writings.value.filter((writing) =>
    writing.title_name.includes(searchText.value)
  )
);

const onCopy = async (writing_id: number) => {
  emit("update:loading", true);
  try {
        const res = await chatService.copyWriting({
      user_id: copilotStore.user_info?.user_id as number,
      writing_id,
    });
    if (res.ret === 0) {
      writings.value.unshift(res.new_writing_info);
    }
  } finally {
    emit("update:loading", false);
  }
};

// const dialogVisible = ref(false);
// const fileList = ref<UploadUserFile[]>([]);

// const fileUploadChange = async (file: UploadFile, list: UploadFiles) => {
//   if (!list.length) {
//     fileList.value = [];
//     return;
//   }
//   const isWord = [
//     "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
//     "application/msword",
//   ].includes(file.raw!.type);
//   const isLt30M = (file.size as number) / 1024 / 1024 < 30;
//   if (!isWord) {
//     ElMessage.error(i18n.global.t("copilot.uploadPaperTips2"));
//     fileList.value = [];
//     return;
//   }
//   if (!isLt30M) {
//     ElMessage.error(i18n.global.t("copilot.sizeLimit"));
//     fileList.value = [];
//     return;
//   }
//   fileList.value = list;
// };
</script>
<template>
  <div class="article-title">{{ $t("copilot.menus.writing") }}</div>
  <div class="button-bar">
    <el-button
      type="primary"
      class="new-article"
      @click="addNewArticle"
      :disabled="isNewArticle"
      ><svg-icon :size="14" icon="copilot-plus"></svg-icon
      >{{ $t("copilot.newPaper") }}</el-button
    >
    <!-- <el-button @click="dialogVisible = true"
      ><svg-icon :size="14" icon="copilot-upload-article"></svg-icon
      >{{ $t("copilot.uploadPaper") }}</el-button
    > -->
  </div>
  <el-input
    class="history-input"
    :placeholder="$t('copilot.paperTitle')"
    v-model="searchText"
    clearable
  >
    <template #prefix>
      <svg-icon :size="16" icon="copilot-search" color="#BEC4CD"></svg-icon>
    </template>
  </el-input>
  <el-scrollbar class="article-history" v-loading="loading || downloadLoading">
    <el-empty
      size="mini"
      :description="$t('copilot.noData')"
      v-if="!searchResult.length"
    />
    <div
      :class="[
        'article',
        {
          active:
            item.writing_id === currentWriting?.writing_id || item.dropShow,
        },
      ]"
      v-for="item in searchResult"
      :key="item.writing_id"
    >
      <span
        v-if="item.isEdit"
        class="edit-input"
        @click.stop
        size="small"
        v-on-click-outside="() => saveEditTitle(item)"
      >
        <!-- 编辑标题时点击外部或者enter保存会话 -->
        <el-input
          v-trim
          size="small"
          v-model="editTitle"
          :ref="(el:any) => (editInputRefs[item.writing_id] = el)"
          @keyup.enter="saveEditTitle(item)"
        >
        </el-input>
        <div class="edit-input-append">
          <el-icon
            color="var(--el-color-primary)"
            @click.stop="saveEditTitle(item)"
            ><Select
          /></el-icon>
          <el-icon
            color="var(--el-color-primary)"
            @click.stop="cancelEdit(item)"
          >
            <CloseBold />
          </el-icon>
        </div>
      </span>
      <template v-else>
        <div class="article-content" @click="getCurrentWriting(item)">
          <div class="max-line-2">
            {{ item.title_name }}
          </div>
        </div>
        <div
          class="action-bar"
          :style="item.dropShow ? 'display: flex; opacity: 1;' : ''"
        >
          <svg-icon
            icon="copilot-copy"
            :size="16"
            :title="$t('copilot.copy')"
            @click.stop="onCopy(item.writing_id)"
          ></svg-icon>
          <svg-icon
            icon="copilot-edit"
            :size="16"
            :title="$t('copilot.rename')"
            @click.stop="startEdit(item)"
          ></svg-icon>
          <el-popconfirm
            :title="$t('copilot.confirmDelete')"
            icon="WarningFilled"
            width="200"
            :teleported="false"
            @confirm="onDelete(item.writing_id)"
            @show="onDropShow(item, true)"
            @hide="onDropShow(item, false)"
          >
            <template #reference>
              <svg-icon
                @click.stop
                icon="copilot-delete"
                :size="16"
                :title="$t('copilot.delete')"
              ></svg-icon>
            </template>
          </el-popconfirm>
        </div>
      </template>
    </div>
  </el-scrollbar>

  <!-- <el-dialog
    :title="$t('copilot.uploadPaper')"
    v-model="dialogVisible"
    width="720px"
    destroy-on-close
    @close="fileList = []"
    class="copilot-upload-dialog"
    append-to-body
  >
    <div class="title">{{ $t("copilot.uploadPaperTitle") }}</div>
    <el-upload
      drag
      v-model:file-list="fileList"
      :auto-upload="false"
      :on-change="(file: UploadFile, fileList: UploadFiles) => fileUploadChange(file, fileList)"
      :limit="1"
      accept=".doc,.docx"
    >
      <el-icon class="el-icon--upload"><upload-filled /></el-icon>
      <div class="el-upload__text">
        {{ $t("copilot.fileDrop") }}&nbsp;<em>{{ $t("copilot.fileUpload") }}</em>
      </div>
      <template #tip>
        <div class="tipBox">
          <div class="tipItem">
            {{ $t("copilot.uploadPaperTips1") }}
          </div>
          <div class="tipItem">{{ $t("copilot.uploadPaperTips2") }}</div>
        </div>
      </template>
    </el-upload>
    <template #footer>
      <el-space>
        <el-button @click="dialogVisible = false">{{
          $t("copilot.cancel")
        }}</el-button>
        <el-button :disabled="!fileList[0]" type="primary">{{
          $t("copilot.confirm")
        }}</el-button>
      </el-space>
    </template>
  </el-dialog> -->
</template>
<style scoped lang="less">
:deep(.el-empty__image) {
  display: none;
}

.svg-icon {
  margin-right: 4px;
}

.article-title {
  font-weight: bold;
  font-size: 16px;
  margin-bottom: 24px;
  padding: 0 16px;
}

.new-article:not(.is-disabled) {
  background: #2ec5b11a;
  color: #0fa091;
  border: none;
}

.button-bar {
  display: flex;
  margin: 0 16px;
  // padding-bottom: 24px;
  // border-bottom: 1px solid #ebedf0;
  .el-button {
    // width: 93px;
    width: 100%;
    &.is-disabled:not(.is-link) {
      // background: #efe5f2 !important;
      // color: #fff !important;
      border: none;
    }
  }
}

// .new-article,
// .history-input {
//   width: calc(100% - 32px);
//   height: 32px;
//   margin: 0 16px 16px;
// }

.history-input {
  width: calc(100% - 32px);
  height: 32px;
  margin: 8px 16px 16px;
  font-size: 14px;
  border: none;
  --el-input-bg-color: rgba(235, 237, 240, 0.6);
  --el-input-border-color: transparent;
}

.article-history {
  flex: 1;
  // height: calc(100% - 150px);
  width: 100%;

  .article {
    width: 218px;
    // padding-right: 16px;
    // padding: 12px 16px;
    position: relative;

    .article-content {
      padding: 8px 0 8px 16px;
      line-height: 22px;
    }
    .edit-input {
      display: flex;
      justify-content: space-between;
      width: calc(100% - 32px);
      padding: 12px 16px;

      .el-input {
        height: 20px;
        width: 130px;
      }

      &-append {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-left: 4px;
        width: 36px;

        img {
          cursor: pointer;
        }
      }
    }

    .action-bar {
      opacity: 0;
      position: absolute;
      right: 0;
      top: 0;
      bottom: 0;
      align-items: center;
      padding: 0 16px 0 40px;
      background: linear-gradient(
        90deg,
        rgba(225, 228, 233, 0) 0%,
        #e1e4e9 25%,
      );

      .svg-icon {
        margin-right: 0;
      }

      .svg-icon + .svg-icon {
        margin-left: 8px;
      }
    }

    &.active,
    &:hover {
      background: #bec4cd66;
    }

    &:hover {
      cursor: pointer;
      .action-bar {
        display: -webkit-flex; /* safari*/
        display: flex;
        opacity: 1;
        .svg-icon {
          color: #232332;
          &:hover {
            color: var(--el-color-primary);
          }
        }
      }
    }
  }
}
// .showBack_padding{
//   padding-left: 32px;
// }
</style>
