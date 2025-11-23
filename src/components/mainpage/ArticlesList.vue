<template>
  <div class="articles-list-container">

    <div class="list-header">
      <div class="list-tabs">
      <el-tabs v-model="activeTab" class="article-tabs" @tab-click="onTabClick">
          <el-tab-pane label="推荐" name="recommended">
            <template #label>
              <span class="tab-label">推荐</span>
            </template>
          </el-tab-pane>
          <el-tab-pane label="订阅" name="subscribed">
            <template #label>
              <span class="tab-label">订阅</span>
            </template>
          </el-tab-pane>
        </el-tabs>
      </div>
    </div>

    <el-empty v-if="articleList.length === 0 && !loading" description="暂无研究进展" :image-size="100" />
    <div v-else class="article-list">
      <el-card v-for="item in displayList" :key="item.id" class="article-item" :shadow="'hover'">
        <div class="el-card__body">
          <!-- 右上角操作按钮 -->
          <div class="article-actions">
            <el-tooltip content="收藏">
              <el-button type="text" size="small" @click.stop="toggleFavorite(item.id)">
                <el-icon :color="item.isFavorite ? '#f56c6c' : '#909399'">
                <Star :filled="item.isFavorite" />
              </el-icon>
              </el-button>
            </el-tooltip>
            <el-tooltip content="分享">
              <el-button type="text" size="small">
                <el-icon :color="'#909399'">
                  <share />
                </el-icon>
              </el-button>
            </el-tooltip>
            <el-tooltip v-if="item.is_oa" content="PDF阅读">
              <el-button type="text" size="small" @click.stop="openPdfReading(item.id)">
                <el-icon :color="'#909399'">
                  <Document />
                </el-icon>
              </el-button>
            </el-tooltip>
          </div>
          
          <div class="article-item-content">
            <div v-if="item.imageUrl" class="article-image-left">
              <div v-if="typeof item.imageUrl === 'string'" class="article-image-container">
                <img :src="item.imageUrl" :alt="item.title" class="article-image" />
              </div>
              <div v-else class="article-image-placeholder" :title="item.title">
                <div class="image-content">
                  <el-icon class="image-icon"><Picture /></el-icon>
                  <span class="image-text">{{ item.journal || 'Article' }}</span>
                </div>
              </div>
            </div>
            
            <div class="article-content-right">
              <h4 class="article-title" :title="item.title">{{ item.title }}</h4>
            
            <div class="article-authors">
              <span v-for="(author, idx) in item.authors" :key="idx" class="author">
                {{ author }}{{ idx < item.authors.length - 1 ? ',' : '' }}
              </span>
            </div>
            
            <div class="article-journal">
              <el-icon><document /></el-icon>
              <span :class="getJournalClass((item.journal || item.publisher || ''))">{{ item.journal || item.publisher }}</span>
              <span class="date"> | {{ formatDate(item.publishDate) }}</span>
              <template v-if="item.doi"> | DOI: {{ item.doi.split('/').pop() }}</template>
              | IF: 12.3
            </div>
            
            <div class="article-keywords">
              <span class="keywords-label">关键词: </span>
              <span v-for="(keyword, idx) in item.keywords || []" :key="idx" class="keyword">
                {{ keyword }}{{ idx < (item.keywords?.length || 0) - 1 ? ' ' : '' }}
              </span>
            </div>
            
            <div class="article-abstract" :class="{ expanded: expandedItems[String(item.id)] }">
              <span class="abstract-label">摘要: </span>
              <span class="article-abstract-content" :title="item.abstract">
                {{ expandedItems[String(item.id)] ? item.abstract : truncateText(item.abstract || '', 150) }}
              </span>
              <el-button 
                v-if="item.abstract && item.abstract.length > 100" 
                type="text" 
                size="small" 
                @click.stop="toggleAbstractExpand(item.id)"
                class="expand-btn"
              >
                {{ expandedItems[String(item.id)] ? '收起' : '展开' }}
              </el-button>
            </div>
            </div>
          </div>
        </div>
      </el-card>
    </div>
    <el-pagination
      v-if="articleList.length > pageSize"
      v-model:current-page="currentPage"
      :page-size="pageSize"
      layout="prev, pager, next"
      :total="articleList.length"
      @current-change="handlePageChange"
      class="pagination"
      small
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted, watch, computed } from 'vue';
import { Document, Star, Share, Picture } from '@element-plus/icons-vue';
import { useArticleStore, type ArticleItem } from '../../stores/articleStore';

// Props定义
const props = defineProps<{
  title?: string;
  data?: ArticleItem[];
  pageSize?: number;
}>();

// 获取文章store
const articleStore = useArticleStore();

// 从store中解构方法
const { 
  handleTabChange,
  handlePageChange,
  toggleFavorite,
  toggleAbstractExpand,
  getJournalClass,
  formatDate,
  truncateText,
  openPdfReading
} = articleStore;

// 使用store的响应式数据，不进行解构以保持响应性
const loading = computed(() => articleStore.loading);
const activeTab = computed(() => articleStore.activeTab);
const currentPage = computed(() => articleStore.currentPage);
const pageSize = computed(() => articleStore.pageSize);
const expandedItems = computed(() => articleStore.expandedItems);
const articleList = computed(() => articleStore.articleList);
const displayList = computed(() => articleStore.displayList);

// 处理标签点击事件
const onTabClick = (tab: any) => {
  handleTabChange(tab.paneName);
  // 标签切换后重置为第一页
  articleStore.currentPage = 1;
};

// 监听props变化
watch(() => props.data, (newData) => {
  // 无论newData是什么值都调用initializeArticles
  // store内部会处理空数组或undefined的情况
  articleStore.initializeArticles(newData);
}, { deep: true });

// 组件挂载时初始化数据
onMounted(() => {
  // 初始化文章数据
  articleStore.initializeArticles(props.data);
});
</script>

<style scoped>
.articles-list-container {
  background-color: #ffffff;
  border-radius: 8px;
  padding: 16px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.04);
  width: 100%;
  max-width: none;
}

.list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

/* 标签页样式 */
.list-tabs {
  flex: 1;
}

.article-tabs {
  --el-tabs-active-color: #409eff;
}

.article-tabs .el-tabs__header {
  margin-bottom: 0;
}

.article-tabs .el-tabs__nav {
  border-bottom: none;
}

.article-tabs .el-tabs__nav-wrap::after {
  background-color: transparent;
}

.article-tabs .el-tabs__active-bar {
  background-color: #409eff;
  height: 3px;
}

.tab-label {
  font-size: 16px;
  font-weight: 600;
  padding: 0 8px;
}

.list-header h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: #303133;
}

.article-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 16px;
}

.article-item {
  transition: all 0.3s ease;
  border: 1px solid #ebeef5;
  margin-bottom: 16px;
  position: relative;
}

.article-item:hover {
  box-shadow: 0 4px 12px 0 rgba(0, 0, 0, 0.08);
  transform: translateY(-2px);
}

.el-card__body {
  padding: 16px;
  position: relative;
}

.article-actions {
  position: absolute;
  top: 16px;
  right: 16px;
  display: flex;
  gap: 4px;
  z-index: 10;
}

.article-item-content {
  display: flex;
  gap: 16px;
}

/* 左侧图片区域 - 固定宽高比 */
.article-image-left {
  width: 160px;
  height: 160px;
  flex-shrink: 0;
  border-radius: 8px;
  overflow: hidden;
}

/* 右侧内容区域 */
.article-content-right {
  width: 80%;
  flex: 1;
}

.article-image {
  margin: 12px 0;
  border-radius: 8px;
  overflow: hidden;
}

.article-image-container {
  width: 100%;
  height: 100%;
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f0f2f5;
}

.article-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.article-image:hover {
  transform: scale(1.05);
}

.article-image-placeholder {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  transition: transform 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.article-image-placeholder:hover {
  transform: scale(1.02);
}

.image-content {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.image-icon {
  font-size: 48px;
  opacity: 0.8;
}

.image-text {
  font-size: 16px;
  font-weight: 600;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
}

.article-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}

.badge {
  font-size: 12px;
  padding: 2px 8px;
  background-color: #ecf5ff;
  color: #409eff;
  border-radius: 10px;
  font-weight: 500;
}

.date {
  font-size: 12px;
  color: #909399;
}

.article-title {
  margin: 0 0 12px 0;
  font-size: 16px;
  font-weight: 600;
  color: #303133;
  line-height: 1.4;
  transition: color 0.3s;
}

.article-title:hover {
  color: #409eff;
  cursor: pointer;
}

.article-authors {
  margin-bottom: 12px;
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.author {
  font-size: 13px;
  color: #606266;
}

.article-abstract {
  margin: 0 0 12px 0;
  font-size: 14px;
  color: #606266;
  line-height: 1.6;
  overflow: hidden;
  display: flex;
  flex-wrap: wrap;
  width: 100%;
  align-items: flex-start;
}

.abstract-label {
  font-weight: 500;
  margin-right: 4px;
  white-space: nowrap;
}

/* 非展开状态下的布局 */
.article-abstract:not(.expanded) {
  flex-wrap: nowrap;
  align-items: flex-start;
}

.article-abstract:not(.expanded) .article-abstract-content {
  flex: 1;
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3; /* 增加到3行显示更多内容 */
  line-clamp: 3; /* 标准属性用于兼容性 */
  text-overflow: ellipsis;
  min-width: 0; /* 确保文本可以正确截断 */
  max-width: calc(100% - 40px); /* 确保有足够空间显示展开按钮 */
}

/* 展开状态下的布局 */
.article-abstract.expanded .article-abstract-content {
  flex: 1;
  width: 100%;
  display: block;
  -webkit-line-clamp: unset;
  -webkit-box-orient: unset;
  line-clamp: unset; /* 标准属性用于兼容性 */
  text-overflow: unset;
  margin-bottom: 8px;
}

.expand-btn {
  margin-left: 8px;
  color: #409eff;
  font-size: 12px;
  padding: 0;
  height: auto;
  line-height: inherit;
  white-space: nowrap;
  flex-shrink: 0;
}

.expand-btn:hover {
  color: #66b1ff;
}

.article-keywords {
  margin: 0 0 12px 0;
  font-size: 14px;
  color: #606266;
}

.keywords-label {
  font-weight: 500;
  margin-right: 4px;
}

.abstract-label {
  font-weight: 500;
  margin-right: 4px;
}

.keyword {
  color: #409eff;
  background-color: #f5f7fa;
  padding: 2px 8px;
  border-radius: 4px;
  margin-right: 8px;
  margin-bottom: 4px;
  display: inline-block;
}

/* 移除不再使用的样式 */
.article-footer {
  display: none;
}

.article-journal {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    color: #909399;
    flex: 1;
    margin-bottom: 12px;
  }
  
  /* 杂志特色主题颜色 */
  .journal-nature {
    color: #1e4b69;
    font-weight: 500;
  }
  
  .journal-science {
    color: #dd3115;
    font-weight: 500;
  }
  
  .journal-cell {
    color: #15616d;
    font-weight: 500;
  }
  
  .journal-arxiv {
    color: #b31b1b;
    font-weight: 500;
  }



.pagination {
  display: flex;
  justify-content: center;
  margin-top: 16px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .articles-list-container {
    padding: 12px;
  }
  
  .list-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
  
  .article-footer {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
  
  .article-journal {
    font-size: 12px;
  }
}
</style>