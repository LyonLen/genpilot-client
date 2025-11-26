/**
 * 文献库模块服务
 * 处理所有文献库相关的API请求
 */

import axios from "axios";
import type { AxiosInstance } from "axios";
import { buildApiUrl } from "../config/apiConfig";

// API响应接口
export interface ApiResponse<T = any> {
  ret: number; // 返回码，0表示成功
  data?: T; // 响应数据
  msg?: string; // 错误消息
  [key: string]: any; // 其他可能的字段
}

/**
 * 文献库服务类
 * 提供文献库相关的所有API方法
 */
export class LibraryService {
  private axiosInstance: AxiosInstance;

  constructor() {
    // 创建axios实例，配置默认的JSON请求头
    this.axiosInstance = axios.create({
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    });
  }

  /**
   * 通用请求方法
   */
  private async request<T = any>(
    endpoint: string,
    method: "GET" | "POST" | "PUT" | "DELETE" = "POST",
    data?: any
  ): Promise<ApiResponse<T>> {
    try {
      const url = buildApiUrl(endpoint);
      const response = await this.axiosInstance.request<ApiResponse<T>>({
        url,
        method,
        data: method !== "GET" ? data : undefined,
        params: method === "GET" ? data : undefined,
      });
      return response.data;
    } catch (error: any) {
      console.error(`API请求失败 [${endpoint}]:`, error);
      throw new Error(
        `API请求失败: ${error.message || "未知错误"}`
      );
    }
  }

  // ==================== 订阅相关 ====================

  /**
   * 获取订阅表
   */
  async docdb_subscription_get_table(params: { type: string }): Promise<ApiResponse> {
    return this.request("/docdb/subscription/get_table", "POST", params);
  }

  /**
   * 订阅管理
   */
  async docdb_subscription_manage(params: {
    journal?: string[];
    mesh?: string[];
    type?: string;
    if_min?: number;
    if_max?: number;
  }): Promise<ApiResponse> {
    return this.request("/docdb/subscription/manage", "POST", params);
  }

  /**
   * Mesh搜索
   */
  async docdb_mesh_search(params: { query: string }): Promise<ApiResponse> {
    return this.request("/docdb/mesh/search", "POST", params);
  }

  /**
   * 期刊搜索
   */
  async docdb_journal_search(params: { query: string }): Promise<ApiResponse> {
    return this.request("/docdb/journal/search", "POST", params);
  }

  // ==================== 文献详情相关 ====================

  /**
   * 获取摘要详情
   */
  async getSummarDetails(params: {
    docdb_id: string;
    option: any;
  }): Promise<ApiResponse> {
    return this.request("/docdb/get_summar_details", "POST", params);
  }

  /**
   * 获取文档详情
   */
  async docdb_get_doc_detail(params: {
    doc_hash: string;
  }): Promise<ApiResponse> {
    return this.request("/docdb/get_doc_detail", "POST", params);
  }

  /**
   * 获取筛选选项
   */
  async getFilterOptions(params: {
    docdb_id: string;
  }): Promise<ApiResponse> {
    return this.request("/docdb/get_filter_options", "POST", params);
  }

  /**
   * 文章选项
   */
  async article_options(params: {
    docdb_id: string;
    options: number;
  }): Promise<ApiResponse> {
    return this.request("/docdb/article_options", "POST", params);
  }

  // ==================== 收藏相关 ====================

  /**
   * 添加收藏
   */
  async add_favorite(params: {
    docdb_id_list: string[];
    doc_data: any[];
  }): Promise<ApiResponse> {
    return this.request("/docdb/add_favorite", "POST", params);
  }

  /**
   * 取消收藏
   */
  async cancel_favorite(params: {
    docdb_id_list: string[];
    doc_hash: string;
  }): Promise<ApiResponse> {
    return this.request("/docdb/cancel_favorite", "POST", params);
  }

  /**
   * 批量取消收藏
   */
  async docdb_cancel_favorite_batch(params: {
    docdb_id: string;
    doc_hash: string[];
  }): Promise<ApiResponse> {
    return this.request("/docdb/cancel_favorite_batch", "POST", params);
  }

  // ==================== 数据库相关 ====================

  /**
   * 复制数据库
   */
  async docdb_copy_db(params: {
    option: number;
    copy_docdb_id: string;
  }): Promise<ApiResponse> {
    return this.request("/docdb/copy_db", "POST", params);
  }

  /**
   * 标题搜索
   */
  async docdb_title_search(params: {
    query: string;
    is_official: number;
  }): Promise<ApiResponse> {
    return this.request("/docdb/title_search", "POST", params);
  }

  // ==================== 上传相关 ====================

  /**
   * 上传文件到详情
   */
  async uploadFileToDetails(params: {
    docdb_id: string;
    md5_list: string[];
  }): Promise<ApiResponse> {
    return this.request("/docdb/upload_file_to_details", "POST", params);
  }

  /**
   * 获取上传状态
   */
  async getUploadStatus(params: {
    docdb_id: string;
  }): Promise<ApiResponse> {
    return this.request("/docdb/get_upload_status", "POST", params);
  }

  /**
   * 取消上传文件
   */
  async docdb_upload_file_cancel(params: any): Promise<ApiResponse> {
    return this.request("/docdb/upload_file_cancel", "POST", params);
  }

  /**
   * 上传文档数据库文件
   */
  async uploadDocdbFile(formData: FormData): Promise<ApiResponse> {
    try {
      const url = buildApiUrl("/docdb/upload_file");
      const response = await this.axiosInstance.post<ApiResponse>(url, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return response.data;
    } catch (error: any) {
      console.error("上传文件失败:", error);
      throw new Error(`上传文件失败: ${error.message || "未知错误"}`);
    }
  }

  /**
   * 读取文件到数据库
   */
  async readFileToDataBase(params: {
    md5: string;
    [key: string]: any;
  }): Promise<ApiResponse> {
    return this.request("/docdb/read_file_to_database", "POST", params);
  }

  // ==================== 推荐相关 ====================

  /**
   * 获取推荐
   */
  async getRecommend(params: {
    option: {
      page_num: number;
      page_size: number;
      [key: string]: any;
    };
  }): Promise<ApiResponse> {
    return this.request("/docdb/get_recommend", "POST", params);
  }

  /**
   * 文档数据库推荐
   */
  async docdb_recommend(params: {
    docdb_id: string | string[];
  }): Promise<ApiResponse> {
    return this.request("/docdb/recommend", "POST", params);
  }

  // ==================== 速读相关 ====================

  /**
   * 获取速读
   */
  async docdb_get_speed_reading(params: {
    doc_hash: string;
    language: string;
  }): Promise<ApiResponse> {
    return this.request("/docdb/get_speed_reading", "POST", params);
  }

  // ==================== 引用相关 ====================

  /**
   * 查询被引用
   */
  async query_cited(params: {
    page: number;
    page_size: number;
    doc_hash?: string;
    [key: string]: any;
  }): Promise<ApiResponse> {
    return this.request("/docdb/query_cited", "POST", params);
  }

  /**
   * 下载参考文献
   */
  async downloadReference(params: {
    pmids: string[];
  }): Promise<ApiResponse> {
    return this.request("/docdb/download_reference", "POST", params);
  }

  /**
   * 创建参考文献批次
   */
  async docdb_create_reference_batch(params: {
    pmids?: string[];
    [key: string]: any;
  }): Promise<ApiResponse> {
    return this.request("/docdb/create_reference_batch", "POST", params);
  }

  // ==================== 文章相关 ====================

  /**
   * 文章评审
   */
  async docdb_article_review(params: {
    option: number;
    [key: string]: any;
  }): Promise<ApiResponse> {
    return this.request("/docdb/article_review", "POST", params);
  }
}

// 导出单例实例
export const libraryService = new LibraryService();

// 向后兼容：导出 libraryServices 作为 libraryService 的别名
export const libraryServices = libraryService;

