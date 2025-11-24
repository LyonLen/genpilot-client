import { defineStore } from 'pinia';
import { ElMessage } from 'element-plus';

// 定义会话类型
export interface Session {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  messageCount: number;
}

// 默认会话数据
const defaultSessions: Session[] = [
  {
    id: 'default-1',
    title: '项目规划讨论',
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    messageCount: 0
  },
  {
    id: 'default-2', 
    title: 'Vue3性能优化',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    messageCount: 0
  },
  {
    id: 'default-3',
    title: 'TypeScript类型定义',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    messageCount: 0
  }
];

export const useSessionStore = defineStore('session', {
  state: () => ({
    loading: false,
    sessions: [] as Session[],
    activeSessionId: '' as string,
  }),

  getters: {
    // 获取当前活跃会话
    activeSession(): Session | undefined {
      return this.sessions.find(session => session.id === this.activeSessionId);
    },
    
    // 获取会话总数
    sessionCount(): number {
      return this.sessions.length;
    }
  },

  actions: {
    // 初始化会话数据
    async initializeSessions() {
      this.loading = true;
      try {
        // TODO: 未来将通过API获取会话数据
        // 暂时使用默认数据
        this.sessions = [...defaultSessions];
        
        // 设置第一个会话为活跃会话
        const firstSession = this.sessions[0];
        if (firstSession) {
          this.activeSessionId = firstSession.id;
        }
      } catch (error) {
        console.error('获取会话列表失败:', error);
        ElMessage.error('获取会话数据失败');
        // 发生错误时使用默认数据作为回退
        this.sessions = [...defaultSessions];
        const firstSession = this.sessions[0];
        if (firstSession) {
            this.activeSessionId = firstSession.id;
        }
      } finally {
        this.loading = false;
      }
    },

    // 添加新会话
    async addNewSession() {
      try {
        this.loading = true;
        // TODO: 未来将通过API创建新会话
        const newSession: Session = {
          id: `session-${Date.now()}`,
          title: `新会话 ${this.sessions.length + 1}`,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          messageCount: 0
        };
        
        this.sessions.unshift(newSession);
        this.activeSessionId = newSession.id;
        
        ElMessage.success('会话创建成功');
        return newSession;
      } catch (error) {
        console.error('创建会话失败:', error);
        ElMessage.error('创建会话失败');
        throw error;
      } finally {
        this.loading = false;
      }
    },

    // 选择会话
    selectSession(id: string) {
      if (this.sessions.some(session => session.id === id)) {
        this.activeSessionId = id;
        ElMessage.success('会话切换成功');
        return true;
      }
      return false;
    },

    // 删除会话
    async deleteSession(id: string) {
      try {
        this.loading = true;
        // TODO: 未来将通过API删除会话
        const index = this.sessions.findIndex(session => session.id === id);
        
        if (index !== -1) {
          this.sessions.splice(index, 1);
          
          // 如果删除的是当前活跃会话，则激活第一个会话
          if (this.activeSessionId === id) {
            const firstSession = this.sessions[0];
            if (firstSession) {
              this.activeSessionId = firstSession.id;
            } else {
              this.activeSessionId = '';
            }
          }
          
          ElMessage.success('会话删除成功');
          return true;
        }
        return false;
      } catch (error) {
        console.error('删除会话失败:', error);
        ElMessage.error('删除会话失败');
        return false;
      } finally {
        this.loading = false;
      }
    },

    // 格式化会话时间
    formatTime(timestamp: number): string {
      const date = new Date(timestamp);
      return date.toLocaleString('zh-CN', {
        month: 'numeric',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    }
  }
});