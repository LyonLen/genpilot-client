/**
 * 研究项目项接口定义
 */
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
}

/**
 * 快速访问项接口定义
 */
export interface QuickAccessItem {
  id: string | number;
  label: string;
  icon: string;
  iconClass: string;
  action: string;
}

/**
 * 热门话题接口定义
 */
export interface HotTopic {
  id: string | number;
  name: string;
  count: number;
  icon: string;
  trend?: 'up' | 'down' | 'stable';
}

/**
 * 趋势图表数据项接口定义
 */
export interface TrendDataPoint {
  period: string;
  count: number;
  keywords?: string[];
}

/**
 * 统计数据项接口定义
 */
export interface StatItem {
  label: string;
  value: number;
  icon: string;
  trend: number;
  trendType: 'up' | 'down';
}

/**
 * 首页统计数据接口定义
 */
export interface MainPageStats {
  totalPapers: number;
  recentDownloads: number;
  activeArticleTopics: number;
  averageCitations: number;
}

/**
 * 趋势数据接口定义
 */
export interface TrendData {
  week: TrendDataPoint[];
  month: TrendDataPoint[];
  quarter: TrendDataPoint[];
}

/**
 * 首页数据响应接口定义
 */
export interface MainPageData {
  stats: MainPageStats;
  trendData: TrendData;
  recentArticle: ArticleItem[];
  quickAccessItems: QuickAccessItem[];
  hotTopics: HotTopic[];
}

/**
 * 首页API响应接口定义
 */
export interface MainPageResponse {
  stats: StatItem[];
  trendData: TrendDataPoint[];
  recentArticle: ArticleItem[];
  hotTopics: HotTopic[];
}