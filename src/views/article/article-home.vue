<script setup lang="ts">
import { onMounted, ref, watch } from "vue";
import { useCopilotStore } from "@/stores";
// import { ArticleList, ArticleHome } from "./components";
import { HISTORY_WIDTH } from "@/utils/config";
import { storeToRefs } from "pinia";
import { onUnmounted } from "vue";
import type { Session } from "@/types";
import i18n from "@/locales";
import { useRouter, useRoute } from "vue-router";

const router = useRouter();
const route = useRoute();

const copilotStore = useCopilotStore();
// const showSidebar = storeToRef;
// const articleLoading = ref(false);
// const articleRef = ref();
const { showArticleSidebar } = storeToRefs(copilotStore);

// onMounted(async () => {
//   articleLoading.value = true;
//   await copilotStore.getWritings();
//   articleLoading.value = false;
// });
// const props = defineProps<{
//   showBack: boolean;
// }>();
// onUnmounted(() => copilotStore.addNewArticle());
// const emit = defineEmits(["update:showWrite"]);

// 只提取二级路由部分 (例如从 /writing/create 获取 create)
const routerRegex = /^\/[^/]+\/([^/]+)/;
const routerMatch = route.path.match(routerRegex);

console.log("routerMatch", routerMatch);
const currentModule = ref<string | undefined>(
  routerMatch?.[1] || route.path.split("/")[1] || ""
);
watch(
  () => route.path,
  (val) => {
    const routerMatch = val.match(routerRegex);
    currentModule.value = routerMatch?.[1];
  }
);

const openFeedback = () =>
  window.open(
    i18n.global.locale.value === "zhCn"
      ? import.meta.env.VITE_URL_FEEDBACK
      : import.meta.env.VITE_URL_FEEDBACK_EN
  );
</script>
<template>
  <div class="article-home-container flex w-full h-full">
  <div
    class="menu-bar w-80 flex flex-col flex-shrink-0 items-center overflow-auto br-#EBEDF0 bg-#f9fafb"
    v-if="showArticleSidebar"
  >
    <el-menu
      class="w-64 !mt-14 flex-shrink-0"
      :default-active="currentModule"
      router
    >
      <el-menu-item index="writing">
        <svg-icon icon="article-writing" :size="24"></svg-icon>
        <span class="menu-text">{{ $t("copilot.menus.writing") }}</span>
      </el-menu-item>
      <el-menu-item index="review">
        <svg-icon icon="article-review" :size="24"></svg-icon>
        <span class="menu-text">{{ $t("copilot.menus.approval") }}</span>
      </el-menu-item>
    </el-menu>

    <div
      @click="openFeedback"
      class="flex-col w-64 h-64 items-center justify-center hover:bg-[var(--el-menu-hover-bg-color)] cursor-pointer mb-14 rounded-4 color-#414855"
    >
      <svg-icon
        class="flex-shrink-0"
        icon="chat-feedback"
        :size="24"
      ></svg-icon>
      <span class="mt-10 font-size-12 text-center lh-12">
        {{ $t("copilot.feedback") }}</span
      >
    </div>
  </div>

  <el-popover
    class="box-item"
    placement="bottom"
    width="80px"
    :popper-style="{ 'min-width': '80px', padding: '14px 8px' }"
    v-else
  >
    <template #reference>
      <svg-icon
        icon="chat-sidebar"
        class="icon-fold z-999 hover:color-primary absolute top-24 left-24 cursor-pointer"
        @click="showArticleSidebar = true"
        :size="16"
      ></svg-icon>
    </template>
    <div
      class="flex-col w-64 h-64 items-center justify-center hover:bg-[var(--el-menu-hover-bg-color)] cursor-pointer rounded-4 mb-8 color-#414855"
      :class="{
        'bg-[var(--el-menu-hover-bg-color)] color-primary':
          currentModule === 'writing',
      }"
      @click="router.push({ name: 'ArticleWriting' })"
    >
      <svg-icon
        class="flex-shrink-0"
        icon="article-writing"
        :size="24"
      ></svg-icon>
      <span class="mt-10 font-size-12 text-center lh-12">
        {{ $t("copilot.menus.writing") }}</span
      >
    </div>
    <div
      class="flex-col w-64 h-64 items-center justify-center hover:bg-[var(--el-menu-hover-bg-color)] cursor-pointer rounded-4 mb-8 color-#414855"
      :class="{
        'bg-[var(--el-menu-hover-bg-color)] color-primary':
          currentModule === 'review',
      }"
      @click="
        () => {
          showArticleSidebar = true;
          router.push({ name: 'ArticleReview' });
        }
      "
    >
      <svg-icon
        class="flex-shrink-0"
        icon="article-review"
        :size="24"
      ></svg-icon>
      <span class="mt-10 font-size-12 text-center lh-12">
        {{ $t("copilot.menus.approval") }}</span
      >
    </div>

    <div class="bt-#EBEDF0 w-48 ml-8 mb-8"></div>
    <div
      class="flex-col w-64 h-64 items-center justify-center hover:bg-[var(--el-menu-hover-bg-color)] cursor-pointer rounded-4 color-#414855"
      @click="openFeedback"
    >
      <svg-icon
        class="flex-shrink-0"
        icon="chat-feedback"
        :size="24"
      ></svg-icon>
      <span class="mt-10 font-size-12 text-center lh-12">
        {{ $t("copilot.feedback") }}</span
      >
    </div>
  </el-popover>
  <div class="article-content flex-1 overflow-auto">
    <router-view></router-view>
  </div>
  </div>
</template>
<style scoped lang="less">
.article-home-container {
  position: relative;
}

.article-content {
  min-width: 0;
}

.el-menu {
  border-right: none;
  width: 64px;
  // margin-top: 4px;
  flex: 1;
  border: none;
  --el-menu-bg-color: #f9fafb;
  --el-menu-hover-bg-color: var(--el-color-primary-light-10);
  --el-menu-item-font-size: 12px;
  --el-menu-text-color: #414855;

  .el-menu-item {
    padding-left: 0 !important;
    padding: 0;
    height: 64px;
    flex-direction: column;
    justify-content: center;
    margin-bottom: 10px;
    border-radius: 4px;
    &.is-active {
      background: var(--el-menu-hover-bg-color);
      font-weight: bold;
    }
    .menu-text {
      margin-top: 10px;
      line-height: 12px;
      max-width: 80px;
      white-space: pre-line;
      text-align: center;
    }
    .svg-icon {
      height: 24px;
      width: 24px;
      flex-shrink: 0;
      display: block;
    }
  }
}
</style>
