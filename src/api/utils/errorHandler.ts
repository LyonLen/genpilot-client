/**
 * API错误处理工具
 */

// 定义API错误类型
export class ApiError extends Error {
  statusCode: number;
  data?: any;

  constructor(message: string, statusCode: number, data?: any) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.data = data;
    // 确保正确设置原型链
    Object.setPrototypeOf(this, ApiError.prototype);
  }
}

/**
 * 处理API错误
 * @param error 原始错误对象
 * @returns 标准化的错误信息
 */
export function handleApiError(error: any): string {
  if (error instanceof ApiError) {
    return error.message;
  }
  
  // 处理axios错误
  if (error.response) {
    // 服务器返回错误状态码
    const status = error.response.status;
    const data = error.response.data;
    
    switch (status) {
      case 400:
        return data.message || '请求参数错误';
      case 401:
        return '认证失败，请重新登录';
      case 403:
        return '没有权限执行此操作';
      case 404:
        return data.message || '请求的资源不存在';
      case 500:
        return '服务器内部错误，请稍后重试';
      default:
        return data.message || `请求失败 (${status})`;
    }
  } else if (error.request) {
    // 请求已发送但没有收到响应
    return '网络错误，请检查您的网络连接';
  } else {
    // 请求配置出错
    return error.message || '请求配置错误';
  }
}

/**
 * 显示API错误消息（可根据项目需求集成到UI组件）
 * @param error 错误对象
 */
export function showApiError(error: any): void {
  const errorMessage = handleApiError(error);
  // 这里可以集成到项目的消息组件，如Element Plus的ElMessage
  console.error(errorMessage);
  
  // 示例：如果使用Element Plus
  // import { ElMessage } from 'element-plus';
  // ElMessage.error(errorMessage);
}