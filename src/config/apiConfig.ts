// API配置文件
// 集中管理所有API相关的配置，方便统一修改和维护

// API基础地址
export const API_BASE_URL = 'http://127.0.0.1:8099';

// 可以根据不同环境设置不同的API地址
export const getApiBaseUrl = (): string => {
  // 这里可以根据环境变量或其他条件返回不同的API地址
  // 例如：
  // if (import.meta.env.PROD) {
  //   return 'https://api.genpilot.com';
  // }
  return API_BASE_URL;
};

// API端点路径
export const API_ENDPOINTS = {
  // 用户相关API
  USER: {
    LOGIN: '/login',
    LOGOUT: '/logout',
    GET_USER_INFO: '/user/info',
  },
  // 聊天相关API
  CHAT: {
    SEND_MESSAGE: '/chat/send',
    GET_HISTORY: '/chat/history',
    GET_SESSIONS: '/chat/sessions',
  },
  // 其他模块的API端点可以在这里继续添加
};

// 创建完整的API URL
export const buildApiUrl = (endpoint: string): string => {
  return `${getApiBaseUrl()}${endpoint}`;
};
