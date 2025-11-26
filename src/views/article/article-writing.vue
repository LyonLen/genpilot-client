<script setup lang="ts">
import { onMounted, ref } from "vue";
import { useCopilotStore } from "@/stores";
import { ArticleList, ArticleHome } from "./components";
import { HISTORY_WIDTH } from "@/utils/config";
import { storeToRefs } from "pinia";
import { onUnmounted } from "vue";
import type { Session } from "@/types";

const copilotStore = useCopilotStore();
const articleLoading = ref(false);
const articleRef = ref();
const { downloadLoading, showArticleSidebar } = storeToRefs(copilotStore);

onMounted(async () => {
  articleLoading.value = true;
  await copilotStore.getWritings();
  articleLoading.value = false;
});
// const props = defineProps<{
//   showBack: boolean;
// }>();
onUnmounted(() => copilotStore.addNewArticle());
const emit = defineEmits(["update:showWrite"]);
</script>
<template>
  <div class="article-main">
    <!-- <svg-icon @click="emit('update:showWrite',false)"
              class="cursor-pointer hover:color-primary backIocn"
              icon="copilot-chevron-up"
              :size="24"
              v-show="showBack"
    ></svg-icon> -->
    <svg-icon
      icon="chat-sidebar"
      v-if="showArticleSidebar"
      class="icon-collapse"
      @click="showArticleSidebar = !showArticleSidebar"
      :size="16"
    ></svg-icon>
    <div
      class="sidebar"
      v-show="showArticleSidebar"
      :style="{ width: HISTORY_WIDTH + 'px' }"
    >
      <div class="article-container">
        <article-list v-model:loading="articleLoading"></article-list>
      </div>
    </div>
    <div
      class="article"
      :class="{ marginLeft48: !showArticleSidebar }"
      v-loading="articleLoading || downloadLoading"
    >
      <article-home ref="articleRef" :loading="articleLoading"></article-home>
    </div>
  </div>
</template>
<style scoped lang="less">
:deep(.el-button:focus-visible) {
  outline: none !important;
}

:deep(.el-empty__description p) {
  color: #939cab;
}

:deep(*) {
  box-sizing: border-box;
  word-break: break-word;
  --el-font-weight-primary: 400;
}

:deep(.el-button.is-link) {
  color: #939cab;
  &:hover {
    color: var(--el-color-primary);
    opacity: 1;
  }
  &.is-disabled:hover {
    color: #939cab;
  }
}

:deep(.el-table--border) .el-table__cell {
  border-right: none;
  padding: 8px 0;
}

.article-main {
  height: 100%;
  display: flex;
  overflow: hidden;
  position: relative;
  flex: 1;

  .icon-collapse {
    position: absolute;
    left: 198px;
    top: 24px;
    height: 16px;
    width: 16px;
    cursor: pointer;
    @media (max-width: 700px) {
      display: none;
    }
  }

  .icon-fold {
    position: absolute;
    left: 24px;
    top: 16px;
    cursor: pointer;
    background: #fff;
    z-index: 1;
  }
  .show_back_icon {
    left: 40px;
    top: 24px;
  }
  .backIocn {
    position: absolute;
    left: 16px;
    top: 21px;
    cursor: pointer;
    background: #fff;
    z-index: 1;
  }
  .sidebar {
    @media (max-width: 700px) {
      display: none;
    }
    display: flex;
    flex-direction: column;
    border-right: 1px solid #ebedf0;
    box-sizing: border-box;
    background: #f9fafb;

    .article-container {
      height: 100%;
      padding: 24px 8px 0;
      display: flex;
      flex-direction: column;
    }

    .subscribe-container {
      background: #fff;
      z-index: 999;
      height: 64px;
      padding: 24px;
      border-top: 1px solid #ebedf0;
    }
  }

  .article {
    @media (max-width: 700px) {
      width: 100%;
    }
    width: calc(100% - 242px);

    &.marginLeft48 {
      margin-left: 48px;
      width: calc(100% - 48px);
    }
  }
}
</style>
