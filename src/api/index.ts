/**
 * API服务层索引文件
 * 统一导出所有API服务和类型定义
 */

// 导出API服务
export { default as sessionService } from './services/sessionService';

// 导出单独的API方法
export * from './services/sessionService';

// 导出类型定义
export * from './types';

// 导出工具类
export { default as apiClient } from './utils/base';
export * from './utils/errorHandler';

/**
 * API服务层版本
 */
export const API_VERSION = '1.0.0';