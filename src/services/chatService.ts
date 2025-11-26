/**
 * 聊天模块服务
 * 处理所有聊天和写作相关的HTTP API请求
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
 * 聊天服务类
 * 提供聊天和写作相关的业务方法
 */
export class ChatService {
  private axiosInstance: AxiosInstance;

  constructor() {
    // 创建axios实例，配置默认的JSON请求头
    this.axiosInstance = axios.create({
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      timeout: 30000,
    });
  }

  /**
   * 通用请求方法
   */
  private async request<T = any>(
    endpoint: string,
    method: "GET" | "POST" | "PUT" | "DELETE" = "POST",
    params?: any
  ): Promise<ApiResponse<T>> {
    const url = buildApiUrl(endpoint);
    const response = await this.axiosInstance.request({
      url,
      method,
      data: method !== "GET" ? params : undefined,
      params: method === "GET" ? params : undefined,
    });
    return response.data;
  }

  /**
   * 检查PDF是否存在
   */
  async checkPdfExists(params: {
    attach_id?: string;
    doi?: string;
  }): Promise<ApiResponse> {
    return this.request("/copilot/check_pdf_exists", "POST", params);
  }

  /**
   * 操作写作信息
   * @param params - 操作参数
   *   - user_id: 用户ID
   *   - writing_id: 写作ID
   *   - operate: 操作类型 0-编辑标题 1-删除
   *   - new_title_name?: 新标题名称（编辑时）
   */
  async operateWritingInfo(params: {
    user_id: number;
    writing_id: number;
    operate: number;
    new_title_name?: string;
  }): Promise<ApiResponse> {
    return this.request("/copilot/operate_writing_info", "POST", params);
  }

  /**
   * 复制写作
   */
  async copyWriting(params: {
    user_id: number;
    writing_id: number;
  }): Promise<ApiResponse> {
    return this.request("/copilot/copy_writing", "POST", params);
  }

  /**
   * 创建写作
   */
  async createWriting(params: {
    user_id: number;
    title_name: string;
    menu_item_names?: string[];
  }): Promise<ApiResponse> {
    return this.request("/copilot/create_writing", "POST", params);
  }

  /**
   * AI写作（非流式）
   */
  async writingWithAiNoStream(params: {
    user_id?: number;
    writing_id?: number;
    human_message?: {
      role: string;
      content: string;
    };
    quote_text?: string;
    tools: string[];
    writing_language?: string;
    style?: string;
    subject?: string;
    required?: string;
    optional?: string;
  }): Promise<ApiResponse> {
    return this.request("/copilot/writing_with_ai_no_stream", "POST", params);
  }

  /**
   * 写作参考文献操作
   */
  async writingReferenceOperate(params: {
    writing_id: number;
    operate: number; // 0-添加 1-删除 2-批量添加
    reference_info?: any;
    delete_idx?: number;
    doc_hash?: string[];
    uid?: string[];
  }): Promise<ApiResponse> {
    return this.request("/copilot/writing_reference_operate", "POST", params);
  }

  /**
   * 发送聊天消息
   * @param userId 用户ID
   * @param message 消息内容
   * @returns Promise<ApiResponse>
   */
  async sendMessage(_userId: number, _message: string): Promise<ApiResponse> {
    // TODO: 根据实际的API定义实现
    throw new Error("发送消息功能待实现");
  }

  /**
   * 获取聊天历史
   * @param userId 用户ID
   * @param sessionId 会话ID
   * @returns Promise<ApiResponse>
   */
  async getChatHistory(_userId: number, _sessionId: string): Promise<ApiResponse> {
    // TODO: 根据实际的API定义实现
    throw new Error("获取聊天历史功能待实现");
  }
}

// 导出单例实例
export const chatService = new ChatService();

// 向后兼容：导出 CopilotService 作为 chatService 的别名
export const CopilotService = chatService;

