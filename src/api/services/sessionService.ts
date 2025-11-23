/**
 * 会话相关API服务
 */
import apiClient from '../utils/base';
import type { Session, CreateSessionRequest, UpdateSessionRequest, ApiResponse } from '../types';

// Mock数据
const mockSessions: Session[] = [
  {
    id: '1',
    title: '22项目规划讨论',
    createdAt: '2024-11-21T05:15:00Z',
    updatedAt: '2024-11-21T05:15:00Z',
    lastMessage: '我们需要制定详细的项目计划...',
    messageCount: 12
  },
  {
    id: '2',
    title: '22Vue3性能优化',
    createdAt: '2024-11-21T08:45:00Z',
    updatedAt: '2024-11-21T08:45:00Z',
    lastMessage: '如何优化Vue3应用的性能？',
    messageCount: 8
  },
  {
    id: '3',
    title: '22TypeScript类型定义',
    createdAt: '2024-11-21T06:45:00Z',
    updatedAt: '2024-11-21T06:45:00Z',
    lastMessage: '学习TypeScript的高级类型...',
    messageCount: 15
  }
];

// 是否使用mock数据（可根据环境变量控制）
const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true' || !import.meta.env.VITE_API_BASE_URL;

/**
 * 获取会话列表
 * @returns 会话列表
 */
export async function getSessions(): Promise<Session[]> {
  if (USE_MOCK) {
    // 使用mock数据
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([...mockSessions]);
      }, 300);
    });
  }
  
  try {
    const response = await apiClient.get<ApiResponse<Session[]>>('/sessions');
    return response.data.data || [];
  } catch (error) {
    console.error('获取会话列表失败:', error);
    throw error;
  }
}

/**
 * 获取单个会话详情
 * @param sessionId 会话ID
 * @returns 会话详情
 */
export async function getSessionById(sessionId: string): Promise<Session> {
  if (USE_MOCK) {
    // 使用mock数据
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const session = mockSessions.find(s => s.id === sessionId);
        if (session) {
          resolve({ ...session });
        } else {
          reject(new Error('会话不存在'));
        }
      }, 200);
    });
  }
  
  try {
    const response = await apiClient.get<ApiResponse<Session>>(`/sessions/${sessionId}`);
    return response.data.data as Session;
  } catch (error) {
    console.error(`获取会话详情失败 [${sessionId}]:`, error);
    throw error;
  }
}

/**
 * 创建新会话
 * @param data 创建会话的数据
 * @returns 创建的会话
 */
export async function createSession(data: CreateSessionRequest): Promise<Session> {
  const newSession: Session = {
    id: Date.now().toString(),
    title: data.title,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    lastMessage: data.initialMessage,
    messageCount: data.initialMessage ? 1 : 0
  };
  
  if (USE_MOCK) {
    // 使用mock数据
    return new Promise((resolve) => {
      setTimeout(() => {
        mockSessions.unshift(newSession);
        resolve({ ...newSession });
      }, 300);
    });
  }
  
  try {
    const response = await apiClient.post<ApiResponse<Session>>('/sessions', data);
    return response.data.data as Session;
  } catch (error) {
    console.error('创建会话失败:', error);
    throw error;
  }
}

/**
 * 更新会话
 * @param sessionId 会话ID
 * @param data 更新的数据
 * @returns 更新后的会话
 */
export async function updateSession(sessionId: string, data: UpdateSessionRequest): Promise<Session> {
  if (USE_MOCK) {
    // 使用mock数据
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const index = mockSessions.findIndex(s => s.id === sessionId);
          if (index !== -1) {
            const session = mockSessions[index]!; // 使用非空断言
            const updatedSession: Session = {
              ...session,
              ...data,
              updatedAt: new Date().toISOString(),
              id: session.id,
              title: data.title || session.title,
              createdAt: session.createdAt,
              messageCount: session.messageCount // 保持原有messageCount
            };
            mockSessions[index] = updatedSession;
            resolve(updatedSession);
          } else {
          reject(new Error('会话不存在'));
        }
      }, 300);
    });
  }
  
  try {
    const response = await apiClient.put<ApiResponse<Session>>(`/sessions/${sessionId}`, data);
    return response.data.data as Session;
  } catch (error) {
    console.error(`更新会话失败 [${sessionId}]:`, error);
    throw error;
  }
}

/**
 * 删除会话
 * @param sessionId 会话ID
 * @returns 是否删除成功
 */
export async function deleteSession(sessionId: string): Promise<boolean> {
  if (USE_MOCK) {
    // 使用mock数据
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const index = mockSessions.findIndex(s => s.id === sessionId);
        if (index !== -1) {
          mockSessions.splice(index, 1);
          resolve(true);
        } else {
          reject(new Error('会话不存在'));
        }
      }, 300);
    });
  }
  
  try {
    await apiClient.delete(`/sessions/${sessionId}`);
    return true;
  } catch (error) {
    console.error(`删除会话失败 [${sessionId}]:`, error);
    throw error;
  }
}

/**
 * 导出会话服务对象
 */
const sessionService = {
  getSessions,
  getSessionById,
  createSession,
  updateSession,
  deleteSession
};

export default sessionService;