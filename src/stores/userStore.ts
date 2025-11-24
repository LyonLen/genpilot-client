import { defineStore } from 'pinia';
import { ElMessage } from 'element-plus';
import axios from 'axios';
import { getApiBaseUrl, API_ENDPOINTS, buildApiUrl } from '../config/apiConfig';

// 定义用户类型
export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  role: 'user' | 'guest';
  preferences?: {
    darkMode: boolean;
    language: string;
    notifications: boolean;
  };
}

// 默认用户数据（游客模式）
const defaultGuestUser: User = {
  id: 'guest',
  username: '游客用户',
  email: 'guest@example.com',
  role: 'guest',
  preferences: {
    darkMode: false,
    language: 'zh-CN',
    notifications: true
  }
};

export const useUserStore = defineStore('user', {
  state: () => ({
    loading: false,
    isAuthenticated: false,
    currentUser: null as User | null,
    isInitialized: false
  }),

  getters: {
    // 获取当前用户（如果未登录则返回游客用户）
    user(): User {
      return this.currentUser || defaultGuestUser;
    },
  
    // 检查是否为游客
    isGuest(): boolean {
      return !this.currentUser || this.currentUser.role === 'guest';
    },
    
    // 获取用户偏好设置
    preferences() {
      if (this.user.preferences) {
        return (this.user as unknown as User).preferences;
      }
      return {
        darkMode: false,
        language: 'zh-CN',
        notifications: true
      };
    }
  },

  actions: {
    // 初始化用户数据
    async initializeUser() {
      // 防止重复初始化
      if (this.isInitialized) {
        console.log("user already init ", JSON.stringify(this.user));
        return;
      }
      
      this.loading = true;
      try {
        // TODO: 未来将从API或本地存储获取用户数据
        // 暂时使用模拟逻辑，检查本地存储是否有用户信息
        const savedUser = this.getUserFromStorage();
        
        if (savedUser) {
          this.currentUser = savedUser;
          this.isAuthenticated = true;
          ElMessage.success(`欢迎回来，${savedUser.username}`);
        } else {
          // 使用游客模式
          this.currentUser = null;
          this.isAuthenticated = false;
          console.log('使用游客模式');
        }
      } catch (error) {
        console.error('初始化用户数据失败:', error);
        ElMessage.error('加载用户数据失败');
        // 发生错误时使用游客模式
        this.currentUser = null;
        this.isAuthenticated = false;
      } finally {
        this.loading = false;
        this.isInitialized = true;
      }
      console.log("user init success ", JSON.stringify(this.user));
    },

    // 从本地存储获取用户信息
    getUserFromStorage(): User | null {
      try {
        const storedUser = localStorage.getItem('currentUser');
        if (storedUser) {
          return JSON.parse(storedUser);
        } else {
          const loginUrl = buildApiUrl(API_ENDPOINTS.USER.LOGIN);
          axios.get(loginUrl, {
            params: {
              userid: '10001'
            }
          }).then(res => {
            if (res.data) {
              console.log("get user from server ", JSON.stringify(res.data));
            }
          });
        }
      } catch (error) {
        console.error('从本地存储读取用户数据失败:', error);
      }
      return null;
    },

    // 保存用户信息到本地存储
    saveUserToStorage(user: User) {
      try {
        localStorage.setItem('currentUser', JSON.stringify(user));
      } catch (error) {
        console.error('保存用户数据到本地存储失败:', error);
      }
    },

    // 登录
    async login(email: string, password: string) {
      this.loading = true;
      try {
        // TODO: 未来将通过API进行登录验证
        // 暂时使用模拟数据
        const mockUser: User = {
          id: 'user-1',
          username: '测试用户',
          email: email,
          avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
          role: 'user',
          preferences: {
            darkMode: false,
            language: 'zh-CN',
            notifications: true
          }
        };
        
        this.currentUser = mockUser;
        this.isAuthenticated = true;
        this.saveUserToStorage(mockUser);
        
        ElMessage.success('登录成功');
        return true;
      } catch (error) {
        console.error('登录失败:', error);
        ElMessage.error('登录失败，请检查邮箱和密码');
        return false;
      } finally {
        this.loading = false;
      }
    },

    // 登出
    logout() {
      try {
        this.currentUser = null;
        this.isAuthenticated = false;
        localStorage.removeItem('currentUser');
        ElMessage.success('已成功登出');
      } catch (error) {
        console.error('登出失败:', error);
        ElMessage.error('登出失败');
      }
    },

    // 更新用户信息
    async updateUserInfo(updates: Partial<User>) {
      if (!this.currentUser) {
        ElMessage.warning('请先登录');
        return false;
      }
      
      this.loading = true;
      try {
        // TODO: 未来将通过API更新用户信息
        const updatedUser = { ...this.currentUser, ...updates };
        this.currentUser = updatedUser;
        this.saveUserToStorage(updatedUser);
        
        ElMessage.success('用户信息更新成功');
        return true;
      } catch (error) {
        console.error('更新用户信息失败:', error);
        ElMessage.error('更新用户信息失败');
        return false;
      } finally {
        this.loading = false;
      }
    },

    // 更新用户偏好设置
    updatePreferences(preferences: Partial<User['preferences']>) {
      if (!this.currentUser) {
        return;
      }
      
      const updatedPreferences = {
        ...(this.currentUser as User).preferences,
        ...preferences
      } as User['preferences']; 
      
      this.updateUserInfo({ preferences: updatedPreferences });
    },
  }
});