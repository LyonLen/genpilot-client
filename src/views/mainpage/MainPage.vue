<template>
  <div class="mainpage-container">
    <div class="search-container">
      <div class="search-header">
        <h1 class="search-title">学术搜索</h1>
        <p>
          请输入您想要搜索的学术关键词或问题，我将为您查找相关的学术文献和研究成果。
        </p>
      </div>
      <!-- 搜索标签页 -->
      <el-tabs v-model="activeTab" class="search-tabs">
        <el-tab-pane label="学术搜索" name="academic">
          <div class="chat-interface">
            <div class="chat-input-wrapper">
              <el-input
                v-model="searchQuery"
                placeholder="请输入学术关键词或问题..."
                class="chat-input"
                @keyup.enter="handleSearch"
                type="textarea"
                :rows="3"
              >
              </el-input>
              <div class="controls-container">
                <div class="deep-search-switch">
                  <el-switch
                    v-model="isDeepSearch"
                    active-text="深度搜索"
                    inactive-text=""
                    style="--el-switch-on-color: #409eff"
                  />
                </div>
                <!-- <div class="model-selection">
                  <el-select v-model="selectedModel" class="model-select">
                    <el-option label="DeepSeek-V3" value="deepseek-v3" />
                    <el-option label="GPT-4" value="gpt-4" />
                    <el-option label="Claude 3" value="claude-3" />
                  </el-select>
                </div> -->
                <el-button
                  type="primary"
                  @click="handleSearch"
                  class="search-btn"
                >
                  <el-icon><Position /></el-icon>
                  <span>发送</span>
                </el-button>
              </div>
            </div>
          </div>
        </el-tab-pane>
        <el-tab-pane label="简单搜索" name="simple">
          <div class="chat-interface">
            <div class="chat-input-wrapper">
              <el-input
                v-model="searchQuery"
                placeholder="请输入您的问题..."
                class="chat-input"
                @keyup.enter="handleSearch"
                type="textarea"
                :rows="3"
              >
              </el-input>
              <div class="controls-container">
                <!-- <div class="model-selection">
                  <el-select v-model="selectedModel" class="model-select">
                    <el-option label="DeepSeek-V3" value="deepseek-v3" />
                    <el-option label="GPT-4" value="gpt-4" />
                    <el-option label="Claude 3" value="claude-3" />
                  </el-select>
                </div> -->
                <el-button
                  type="primary"
                  @click="handleSearch"
                  class="search-btn"
                >
                  <el-icon><Position /></el-icon>
                  <span>发送</span>
                </el-button>
              </div>
            </div>
          </div>
        </el-tab-pane>
        <el-tab-pane label="AI问答" name="aichat">
          <div class="chat-interface">
            <div class="chat-input-wrapper">
              <el-input
                v-model="searchQuery"
                placeholder="与我畅所欲言，让我帮助你解决问题"
                class="chat-input"
                @keyup.enter="handleSearch"
                type="textarea"
                :rows="3"
              >
              </el-input>
              <div class="controls-container">
                <div class="model-selection">
                  <el-select v-model="selectedModel" class="model-select">
                    <el-option label="DeepSeek-V3" value="deepseek-v3" />
                    <el-option label="GPT-4" value="gpt-4" />
                    <el-option label="Claude 3" value="claude-3" />
                  </el-select>
                </div>
                <el-upload
                  class="doc-uploader"
                  action="#"
                  :show-file-list="false"
                  :on-success="handleDocSuccess"
                >
                  <el-icon><Paperclip /></el-icon>
                </el-upload>
                <el-button
                  type="primary"
                  @click="handleSearch"
                  class="search-btn"
                >
                  <el-icon><Position /></el-icon>
                  <span>发送</span>
                </el-button>
              </div>
            </div>
          </div>
        </el-tab-pane>
      </el-tabs>
    </div>

    <div class="main-content">
      <div class="content-left">
        <transition name="slide-right" mode="out-in" :delay="200">
          <keep-alive>
            <el-card
              v-if="mainContentVisible"
              shadow="hover"
              class="article-card"
            >
              <component :is="ArticlesList" />
            </el-card>
          </keep-alive>
        </transition>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from "vue";
import ArticlesList from "../../components/mainpage/ArticlesList.vue";
import { Position, Paperclip } from "@element-plus/icons-vue";

const mainContentVisible = ref(true);
const isMobile = ref(false);
const visibleItems = ref(5);
const activeTab = ref("academic"); // 'simple', 'academic'
const isDeepSearch = ref(false); // 是否开启深度搜索

const handleDocSuccess = (res: any, file: any) => {
  console.log("上传成功:", res, file);
};

const handleResize = () => {
  isMobile.value = window.innerWidth < 768;
  visibleItems.value = isMobile.value ? 3 : 5;
};

const preloadResources = () => {
  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(() => {
      const criticalImages = ["/assets/logo.png"];
      criticalImages.forEach((src) => {
        const img = new Image();
        img.src = src;
      });
    });
  }
};

onMounted(() => {
  handleResize();
  window.addEventListener("resize", handleResize, { passive: true });

  preloadResources();

  mainContentVisible.value = true;

  if (typeof window !== "undefined" && window.performance) {
    const perfEntries = performance.getEntriesByType("navigation");
    if (perfEntries.length > 0) {
      const navEntry = perfEntries[0] as PerformanceNavigationTiming;
      console.log("页面加载性能指标:");
      console.log(
        "DOM 内容加载完成:",
        navEntry.domContentLoadedEventEnd - navEntry.startTime,
        "ms"
      );
      console.log(
        "页面完全加载:",
        navEntry.loadEventEnd - navEntry.startTime,
        "ms"
      );
    }
  }
});

onBeforeUnmount(() => {
  window.removeEventListener("resize", handleResize);
});

const searchQuery = ref("");
const selectedModel = ref("deepseek-v3"); // 默认选择DeepSeek-V3模型

// 处理搜索
const handleSearch = (tag?: string) => {
  if (tag) {
    searchQuery.value = tag;
  }

  if (!searchQuery.value.trim()) return;

  console.log("搜索信息:", {
    query: searchQuery.value,
    type: activeTab.value,
    model: selectedModel.value,
  });
};
</script>

<style scoped>
.mainpage-container {
  padding: 0;
  animation: pageLoad 0.6s ease-out;
  width: 100%;
  max-width: none;
  box-sizing: border-box;
  margin: 0;
  background-color: #f5f7fa;
}

.doc-uploader {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 25px;
  height: 25px;
  border-radius: 50%;
  background-color: #e4e7ed;
  cursor: pointer;
}

.search-card {
  margin-bottom: 0;
  background-color: #f5f7fa;
  border: none;
  box-shadow: none;
  padding: 0;
}

.search-container {
  padding: 30px 20px;
  text-align: center;
  background-color: #f5f7fa;
  width: 50%;
  margin: 0 auto;
}

.search-header {
  margin-bottom: 20px;
}

.search-title {
  margin: 0 0 8px 0;
  font-size: 24px;
  font-weight: bold;
  color: #333;
  text-align: center;
}

.search-header p {
  margin: 0;
  color: #666;
  font-size: 16px;
  max-width: 800px;
  margin: 0 auto;
}

.search-input-wrapper {
  margin-bottom: 0;
}

.search-input {
  width: 100%;
  max-width: none;
  margin: 0 auto;
}

/* 搜索类型切换样式 */
.search-type-switch {
  display: flex;
  align-items: center;
}

.search-type-switch .el-radio-group {
  display: flex;
}

.search-type-switch .el-radio-button__inner {
  padding: 0 12px;
  height: 32px;
  line-height: 30px;
  font-size: 13px;
}

/* 控制容器样式 - 将模型选择器和发送按钮放在同一行并靠右 */
.controls-container {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin-top: 10px;
  gap: 10px;
}

/* 模型选择样式 */
.model-selection {
  display: flex;
  align-items: center;
  padding: 0;
  background-color: transparent;
  border-right: none;
}

.model-label {
  font-size: 14px;
  color: #606266;
  margin-right: 8px;
  white-space: nowrap;
}

.model-select {
  width: 130px;
  --el-select-input-height: 32px;
}

/* 输入组基础样式 - 创建统一的AI聊天框外观 */
.chat-input :deep(.el-input-group) {
  border: 1px solid #dcdfe6;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
}

.chat-input :deep(.el-input-group:hover) {
  border-color: #409eff;
  box-shadow: 0 2px 12px rgba(64, 158, 255, 0.15);
}

/* 调整prepend插槽样式 - 模型选择区域 */
:deep(.el-input-group__prepend) {
  background-color: #fafafa;
  border-right: 1px solid #dcdfe6;
  border-radius: 0;
  padding: 8px 12px;
  display: flex;
  align-items: center;
  min-width: 180px;
  height: auto;
}

/* 调整append插槽样式 - 发送按钮区域 */
:deep(.el-input-group__append) {
  background-color: #fff;
  border-left: 1px solid #dcdfe6;
  border-radius: 0;
  padding: 0;
  height: auto;
}

/* 确保textarea高度适当 */
.chat-input :deep(.el-textarea__inner) {
  min-height: 90px;
  resize: none;
  border: none;
  border-radius: 0;
  box-shadow: none;
}

.chat-input :deep(.el-textarea__inner:focus) {
  box-shadow: none;
  border-color: transparent;
}

/* 响应式调整 */
@media (max-width: 768px) {
  :deep(.el-input-group__prepend) {
    min-width: 150px;
    padding: 6px 8px;
  }

  .model-selection {
    padding: 0;
  }

  .model-label {
    font-size: 12px;
    margin-right: 4px;
  }

  .model-select {
    width: 90px;
  }
}

/* 按钮样式 */
.favorite-btn {
  margin-right: 5px;
  color: #909399;
  padding: 0 8px;
}

.favorite-btn.favorite-active {
  color: #e6a23c;
}

:deep(.el-button) {
  padding: 0 8px;
}

/* 发送按钮样式优化 */
:deep(.el-input-group__append .el-button) {
  margin-right: 0;
  height: auto;
  padding: 12px 16px;
  border-radius: 0;
  background-color: transparent;
  color: #409eff;
  border: none;
  transition: all 0.3s ease;
}

:deep(.el-input-group__append .el-button:hover) {
  background-color: #ecf5ff;
  color: #66b1ff;
}

:deep(.el-input-group__append .el-button.is-primary) {
  background-color: #409eff;
  color: #fff;
}

:deep(.el-input-group__append .el-button.is-primary:hover) {
  background-color: #66b1ff;
}

/* 模型选择器样式优化 */
.model-select :deep(.el-select__wrapper) {
  box-shadow: none;
  border-color: #e4e7ed;
}

.model-select :deep(.el-select__wrapper:hover) {
  border-color: #c0c4cc;
}

.model-select :deep(.el-select__wrapper.is-focus) {
  border-color: #409eff;
  box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.2);
}

/* 调整整个输入组的样式 */
:deep(.el-input-group) {
  border-radius: 4px;
  overflow: hidden;
}

.mainpage-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 24px;
}

.stat-card-item {
  transition: all 0.3s ease;
}

.stat-card-item:hover {
  transform: translateY(-4px);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.zoom-enter-active,
.zoom-leave-active {
  transition: transform 0.4s ease, opacity 0.4s ease;
}

.zoom-enter-from,
.zoom-leave-to {
  transform: scale(0.95);
  opacity: 0;
}

.slide-up-enter-active,
.slide-up-leave-active {
  transition: transform 0.5s ease, opacity 0.5s ease;
}

.slide-up-enter-from {
  transform: translateY(20px);
  opacity: 0;
}

.slide-up-leave-to {
  transform: translateY(-20px);
  opacity: 0;
}

.slide-right-enter-active,
.slide-right-leave-active {
  transition: transform 0.5s ease, opacity 0.5s ease;
}

.slide-right-enter-from {
  transform: translateX(-30px);
  opacity: 0;
}

.slide-right-leave-to {
  transform: translateX(30px);
  opacity: 0;
}

.slide-left-enter-active,
.slide-left-leave-active {
  transition: transform 0.5s ease, opacity 0.5s ease;
}

.slide-left-enter-from {
  transform: translateX(30px);
  opacity: 0;
}

.slide-left-leave-to {
  transform: translateX(-30px);
  opacity: 0;
}

@keyframes pageLoad {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.main-content {
  display: flex;
  width: 100%;
  transition: all 0.3s ease;
}

.content-left {
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  max-width: none;
}

.trend-card,
.trend-section {
  height: 300px;
  transition: height 0.3s ease;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.period-select {
  width: 120px;
}

.article-card {
  flex: 1;
  transition: all 0.3s ease;
  background-color: transparent;
  border: none;
  box-shadow: none;
}

.article-card:hover {
  box-shadow: none;
}

.content-right {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

@media (max-width: 1200px) {
  .mainpage-cards {
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 16px;
  }

  .trend-card,
  .trend-section {
    height: 280px;
  }
}

@media (max-width: 992px) {
  .mainpage-container {
    padding: 16px;
    width: 70%;
  }

  .content-right {
    order: -1;
  }

  .search-input {
    width: 90%;
  }

  .mainpage-cards {
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }

  .trend-card,
  .trend-section {
    height: 300px;
  }
}

@media (max-width: 768px) {
  .mainpage-container {
    padding: 0;
    width: 90%;
  }

  .page-title {
    margin-bottom: 16px;
  }

  .search-card {
    margin-bottom: 0;
  }

  .search-container {
    padding: 20px 12px;
  }

  .search-header {
    margin-bottom: 16px;
  }

  .search-input {
    width: 100%;
  }

  .mainpage-cards {
    grid-template-columns: 1fr;
    gap: 12px;
    margin-bottom: 16px;
  }

  .main-content {
    gap: 16px;
  }

  .trend-card,
  .trend-section {
    height: 250px;
  }
}

@media (max-width: 480px) {
  .mainpage-container {
    padding: 8px 6px;
    width: 100%;
  }

  .search-tags {
    justify-content: flex-start;
    overflow-x: auto;
    padding-bottom: 8px;
    gap: 6px;
  }

  .search-tags::-webkit-scrollbar {
    height: 4px;
  }

  .search-tags::-webkit-scrollbar-track {
    background: #f1f1f1;
  }

  .search-tags::-webkit-scrollbar-thumb {
    background: #888;
    border-radius: 2px;
  }

  .search-tags::-webkit-scrollbar-thumb:hover {
    background: #555;
  }

  .trend-card,
  .trend-section {
    height: 220px;
  }
}

.el-card {
  transition: all 0.3s ease;
}

.el-card:hover {
  transform: none;
  box-shadow: none;
}

@keyframes pulse {
  0% {
    opacity: 1;
  }
  50% {
    opacity: 0.6;
  }
  100% {
    opacity: 1;
  }
}

.loading {
  animation: pulse 1.5s ease-in-out infinite;
}

.text-center {
  text-align: center;
}

.mb-0 {
  margin-bottom: 0;
}

.mb-2 {
  margin-bottom: 8px;
}

.mb-4 {
  margin-bottom: 16px;
}

.mt-0 {
  margin-top: 0;
}

.mt-2 {
  margin-top: 8px;
}

.mt-4 {
  margin-top: 16px;
}

.topic-stats .trend.down {
  color: #f56c6c;
}

@media (max-width: 1200px) {
  .main-content {
    grid-template-columns: 1fr;
  }

  .search-input {
    width: 100%;
  }
}

@media (max-width: 768px) {
  .mainpage-cards {
    grid-template-columns: repeat(2, 1fr);
  }

  .quick-access-grid {
    grid-template-columns: repeat(4, 1fr);
  }

  .quick-access-icon {
    width: 40px;
    height: 40px;
    font-size: 20px;
  }

  .quick-access-label {
    font-size: 11px;
  }
}

@media (max-width: 480px) {
  .mainpage-cards {
    grid-template-columns: 1fr;
  }

  .quick-access-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
