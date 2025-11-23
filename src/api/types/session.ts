/**
 * 会话相关类型定义
 */

// 会话基本信息
export interface Session {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  lastMessage?: string;
  messageCount: number;
}

// 创建会话请求参数
export interface CreateSessionRequest {
  title: string;
  initialMessage?: string;
}

// 更新会话请求参数
export interface UpdateSessionRequest {
  title?: string;
}

// 会话列表响应
export interface SessionListResponse {
  sessions: Session[];
  total: number;
}

// 通用API响应格式
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}