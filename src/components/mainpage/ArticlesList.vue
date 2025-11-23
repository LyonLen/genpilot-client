<template>
  <div class="articles-list-container">
    <div class="list-header">
      <h3>{{ title }}</h3>
      <el-button type="text" size="small" @click="loadMore" :loading="loading">
        查看更多
        <el-icon><arrow-right /></el-icon>
      </el-button>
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
import { ref, computed, watch } from 'vue';
import { ElMessage } from 'element-plus';
import { Document, ArrowRight, Star, Share, Picture } from '@element-plus/icons-vue';

// 定义研究进展项类型
interface ArticleItem {
  id: string | number;
  title: string;
  authors: string[];
  abstract: string;
  publishDate: string;
  journal?: string;
  publisher?: string;
  type: string;
  citations: number;
  isFavorite: boolean;
  doi?: string;
  keywords?: string[];
  imageUrl?: boolean | string;
  is_oa?: boolean;
}

// Props定义
const props = defineProps<{
  title?: string;
  data?: ArticleItem[];
  pageSize?: number;
}>();

// 响应式数据
const title = ref(props.title || '最近研究进展');
const loading = ref(false);
const currentPage = ref(1);
const pageSize = ref(props.pageSize || 5);
// 展开状态的项目ID集合
const expandedItems = ref<Record<string, boolean>>({});

// 模拟研究进展数据
const mockArticleData: ArticleItem[] = [
  {
    id: 1,
    title: 'Flexible perovskite/silicon tandem solar cells with 33.6% efficiency',
    authors: ['Shibo Wang', 'Weitong Li', 'Hao Yu', 'Stefan De Wolf', 'Xinhao Kong', 'Jiacheng Zhang'],
    abstract: 'Flexible solar cells have a transformative potential for niche applications, yet fundamental challenges remain in their development. Here, we demonstrate flexible perovskite/silicon tandem solar cells with a dual buffer layer that significantly improves mechanical stability and power conversion efficiency.',
    publishDate: '2024-11-10',
    journal: 'Nature',
    type: '期刊论文',
    citations: 45,
    isFavorite: false,
    doi: '10.1038/s41586-024-08256-4',
    keywords: ['perovskite/silicon tandem solar cells', '33.6% efficiency', 'flexible'],
    imageUrl: "https://img55.ddimg.cn/251840369465335.jpg",
    is_oa: true
  },
  {
    id: 2,
    title: 'Advances in large language models for scientific article',
    authors: ['Zhen Liu', 'Ming Chen', 'Wei Zhang', 'Jing Li'],
    abstract: 'This paper reviews recent advances in large language models (LLMs) and their applications in scientific article. We discuss how LLMs are transforming literature reviews, experiment design, data analysis, and hypothesis generation across various scientific disciplines.',
    publishDate: '2024-11-08',
    journal: 'Science',
    type: '综述',
    citations: 127,
    isFavorite: true,
    doi: '10.1126/science.abc1234',
    keywords: ['large language models', 'scientific article', 'AI applications'],
    imageUrl: true,
    is_oa: false
  },
  {
    id: 3,
    title: 'Quantum computing approaches to climate modeling',
    authors: ['Alex Johnson', 'Emma Thompson', 'David Lee', 'Sarah Martinez'],
    abstract: 'Climate modeling requires enormous computational resources to simulate complex atmospheric and oceanic processes. This study explores how quantum computing algorithms could potentially accelerate climate simulations and improve prediction accuracy for extreme weather events.',
    publishDate: '2024-11-05',
    publisher: 'arXiv',
    type: '预印本',
    citations: 8,
    isFavorite: false,
    doi: '10.48550/arXiv.2411.03215',
    keywords: ['quantum computing', 'climate modeling', 'computational efficiency'],
    is_oa: true
  },
  {
    id: 4,
    title: 'CRISPR-Cas9 gene editing for treatment of rare genetic disorders',
    authors: ['Michael Brown', 'Jennifer Wu', 'Robert Chen', 'Lisa Garcia'],
    abstract: 'Recent clinical trials demonstrate the potential of CRISPR-Cas9 gene editing for treating rare genetic disorders. This article summarizes the latest breakthroughs, ethical considerations, and future directions for gene therapy using precision genome editing technologies.',
    publishDate: '2024-11-01',
    journal: 'Cell',
    type: '期刊论文',
    citations: 63,
    isFavorite: false,
    doi: '10.1016/j.cell.2024.10.032',
    keywords: ['CRISPR-Cas9', 'gene editing', 'rare genetic disorders'],
    is_oa: true
  },
  {
    id: 5,
    title: 'Sustainable materials for next-generation batteries',
    authors: ['Olivia Kim', 'Thomas Wright', 'Nadia Patel', 'Carlos Rodriguez'],
    abstract: 'The development of sustainable battery technologies is critical for the transition to renewable energy. This article introduces novel eco-friendly materials that offer improved energy density, longer cycle life, and reduced environmental impact compared to conventional battery technologies.',
    publishDate: '2024-10-28',
    journal: 'Advanced Materials',
    type: '期刊论文',
    citations: 24,
    isFavorite: true,
    doi: '10.1002/adma.202403492',
    keywords: ['sustainable materials', 'battery technology', 'energy density']
  },
  {
    id: 6,
    title: 'Artificial intelligence in drug discovery: Current challenges and future prospects',
    authors: ['James Wilson', 'Sophia Zhang', 'Ahmed Hassan', 'Emily Clark'],
    abstract: 'Artificial intelligence is revolutionizing the drug discovery process by accelerating target identification, lead optimization, and clinical trial design. This perspective discusses current limitations and future opportunities for AI-driven pharmaceutical article.',
    publishDate: '2024-10-25',
    journal: 'Nature Reviews Drug Discovery',
    type: '综述',
    citations: 89,
    isFavorite: false,
    doi: '10.1038/s41573-024-00671-z',
    keywords: ['artificial intelligence', 'drug discovery', 'pharmaceutical article']
  }
];

// 研究进展列表数据
const articleList = ref<ArticleItem[]>(props.data || mockArticleData);

// 显示的列表（分页）
const displayList = computed(() => {
  const startIndex = (currentPage.value - 1) * pageSize.value;
  const endIndex = startIndex + pageSize.value;
  return articleList.value.slice(startIndex, endIndex);
});

// 格式化日期
const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(date);
};

// 截断文本 - 增加显示长度
const truncateText = (text: string | null | undefined, maxLength: number = 150): string => {
  if (!text || text.length <= maxLength) {
    return text || '';
  }
  return text.substring(0, maxLength) + '...';
};

// 切换收藏状态
const toggleFavorite = (id: string | number) => {
  const index = articleList.value.findIndex(item => item.id === id);
  if (index !== -1 && articleList.value[index]) {
    const item = articleList.value[index];
    item.isFavorite = !item.isFavorite;
    ElMessage.success(`${item.isFavorite ? '已收藏' : '已取消收藏'}`);
  }
};

// 切换摘要展开状态
const toggleAbstractExpand = (id: string | number) => {
  const key = String(id);
  expandedItems.value[key] = !(expandedItems.value[key] || false);
};

// 获取杂志对应的CSS类名
const getJournalClass = (journalName: string) => {
  if (!journalName) return '';
  
  const journalLower = journalName.toLowerCase();
  if (journalLower.includes('nature')) return 'journal-nature';
  if (journalLower.includes('science')) return 'journal-science';
  if (journalLower.includes('cell')) return 'journal-cell';
  if (journalLower.includes('arxiv')) return 'journal-arxiv';
  
  return '';
};

// 加载更多
const loadMore = () => {
  loading.value = true;
  // 模拟API请求延迟
  setTimeout(() => {
    loading.value = false;
    ElMessage.info('已加载最新研究进展');
    // 实际应用中这里会从API获取更多数据
  }, 1000);
};

// 处理分页变化
const handlePageChange = (page: number) => {
  currentPage.value = page;
  // 实际应用中可以在这里触发数据加载
};

// 打开PDF阅读
const openPdfReading = (id: string | number) => {
  // 实际应用中这里会跳转到PDF阅读页面或打开PDF阅读器
  ElMessage.info('打开PDF阅读器，论文ID: ' + id);
};

// 监听props变化
watch(() => props.data, (newData) => {
  if (newData) {
    articleList.value = newData;
    currentPage.value = 1;
  }
}, { deep: true });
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
  gap: 8px;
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

.article-actions {
  display: flex;
  gap: 4px;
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