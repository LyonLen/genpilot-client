import { defineStore } from "pinia";
import { ElMessage } from "element-plus";
import mockArticleData from "./MockArticleData";

// 定义研究进展项类型
export interface ArticleItem {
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

export const useArticleStore = defineStore("article", {
  state: () => ({
    loading: false,
    currentPage: 1,
    pageSize: 5,
    // 展开状态的项目ID集合
    expandedItems: {} as Record<string, boolean>,
    // 激活的标签页
    activeTab: "recommended",
    // 推荐文章列表
    recommendedArticles: [] as ArticleItem[],
    // 订阅文章列表
    subscribedArticles: [] as ArticleItem[],
  }),

  getters: {
    // 当前显示的文章列表（根据激活的标签页）
    articleList(): ArticleItem[] {
      return this.activeTab === "recommended"
        ? this.recommendedArticles
        : this.subscribedArticles;
    },

    // 显示的列表（分页）
    displayList(): ArticleItem[] {
      const articles = this.articleList;
      // 然后进行分页处理
      const startIndex = (this.currentPage - 1) * this.pageSize;
      const endIndex = startIndex + this.pageSize;

      return articles.slice(startIndex, endIndex);
    },
  },

  actions: {
    // 初始化文章数据
    initializeArticles(data?: ArticleItem[]) {
      this.recommendedArticles = data || [];
      this.currentPage = 1;
      // 保留订阅数据初始化的调用，以便未来集成真实API
      if (this.subscribedArticles.length === 0) {
        this.initializeSubscribedArticles();
      }

      // TODO 先用假数据，以后要改为从API获取
      this.recommendedArticles = mockArticleData.slice(0, 6);
      this.subscribedArticles = mockArticleData.slice(2, 6);
    },

    // 初始化订阅文章数据
    initializeSubscribedArticles() {
      // 空实现，未来将通过API获取订阅文章数据
      this.subscribedArticles = [];
    },

    // 处理标签切换
    handleTabChange(tabName?: string) {
      if (tabName) {
        this.activeTab = tabName;
        ElMessage.success(
          `已切换到${tabName === "recommended" ? "推荐" : "订阅"}文章`
        );
      }
      // 切换标签时重置分页
      this.currentPage = 1;

      // 保留逻辑结构，未来可用于触发数据加载
      if (
        this.activeTab === "subscribed" &&
        this.subscribedArticles.length === 0
      ) {
        // 未来将通过API获取数据
        this.initializeSubscribedArticles();
      }
    },

    // 处理分页变化
    handlePageChange(page: number) {
      this.currentPage = page;
    },

    // 切换收藏状态
    toggleFavorite(id: string | number) {
      const index = this.articleList.findIndex((item) => item.id === id);
      if (index !== -1 && this.articleList[index]) {
        const item = this.articleList[index];
        item.isFavorite = !item.isFavorite;
        ElMessage.success(`${item.isFavorite ? "已收藏" : "已取消收藏"}`);
      }
    },

    // 切换摘要展开状态
    toggleAbstractExpand(id: string | number) {
      const key = String(id);
      this.expandedItems[key] = !(this.expandedItems[key] || false);
    },

    // 打开PDF阅读
    openPdfReading(id: string | number) {
      // 实际应用中这里会跳转到PDF阅读页面或打开PDF阅读器
      ElMessage.info("打开PDF阅读器，论文ID: " + id);
    },

    // 格式化日期
    formatDate(dateString: string): string {
      const date = new Date(dateString);
      return new Intl.DateTimeFormat("zh-CN", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }).format(date);
    },

    // 截断文本
    truncateText(
      text: string | null | undefined,
      maxLength: number = 150
    ): string {
      if (!text || text.length <= maxLength) {
        return text || "";
      }
      return text.substring(0, maxLength) + "...";
    },

    // 获取杂志对应的CSS类名
    getJournalClass(journalName: string): string {
      if (!journalName) return "";

      const journalLower = journalName.toLowerCase();
      if (journalLower.includes("nature")) return "journal-nature";
      if (journalLower.includes("science")) return "journal-science";
      if (journalLower.includes("cell")) return "journal-cell";
      if (journalLower.includes("arxiv")) return "journal-arxiv";

      return "";
    },
  },
});
