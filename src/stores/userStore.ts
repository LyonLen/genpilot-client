import { defineStore } from "pinia";
import { ElMessage } from "element-plus";
import { userService } from "../services";
import * as protoTypes from "../types/proto/static/bundle";

// 默认用户数据（游客模式）
const defaultGuestUser: protoTypes.IUserDBInfo = {
  userId: 10001,
  baseInfo: {
    username: "游客用户",
    email: "guest@example.com",
    role: 0,
  },
};

export const useUserStore = defineStore("user", {
  state: () => ({
    loading: false,
    isAuthenticated: false,
    currentUser: null as protoTypes.IUserDBInfo | null,
    isInitialized: false,
  }),

  getters: {
    // 获取当前用户（如果未登录则返回游客用户）
    user(): protoTypes.IUserDBInfo {
      return this.currentUser || defaultGuestUser;
    },

    // 检查是否为游客
    isGuest(): boolean {
      return !this.currentUser || this.currentUser.baseInfo?.role === 1;
    },

    // 获取用户偏好设置
    preferences() {
      return {
        darkMode: false,
        language: "zh-CN",
        notifications: true,
      };
    },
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
          ElMessage.success(`欢迎回来，${savedUser.baseInfo?.username}`);
        } else {
          // 使用游客模式
          this.currentUser = null;
          this.isAuthenticated = false;
          console.log("使用游客模式");
        }
      } catch (error) {
        console.error("初始化用户数据失败:", error);
        ElMessage.error("加载用户数据失败");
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
    getUserFromStorage(): protoTypes.IUserDBInfo | null {
      try {
        const storedUser = localStorage.getItem("currentUser");
        if (storedUser) {
          return JSON.parse(storedUser);
        } else {
          // 使用 userService 发送登录请求（示例）
          // 注意：这里只是示例，实际使用时应该根据业务逻辑决定是否自动登录
          userService
            .login(10001)
            .then((response) => {
              if (response.ret === 0) {
                console.log("登录成功，响应:", response.data);
                // 这里可以根据响应数据更新用户信息
              } else {
                console.error("登录失败，返回码:", response.ret);
              }
            })
            .catch((error) => {
              console.error("登录请求失败:", error);
            });
        }
      } catch (error) {
        console.error("从本地存储读取用户数据失败:", error);
      }
      return null;
    },

    // 保存用户信息到本地存储
    saveUserToStorage(user: protoTypes.IUserDBInfo) {
      try {
        localStorage.setItem("currentUser", JSON.stringify(user));
      } catch (error) {
        console.error("保存用户数据到本地存储失败:", error);
      }
    },

    // 登录
    async login(email: string, password: string) {
      this.loading = true;
      try {
        // 使用 userService 发送登录请求
        // 注意：这里假设 userId 可以从 email/password 获取，实际应该根据后端API设计调整
        const userId = 10001; // TODO: 根据实际业务逻辑获取userId
        
        const response = await userService.login(userId);
        
        if (response.ret === 0) {
          // 登录成功，根据响应数据创建用户信息
          // 注意：这里需要根据实际的 LoginRsp 响应结构调整
          const mockUser: protoTypes.IUserDBInfo = {
            userId: userId,
            baseInfo: {
              username: "测试用户",
              email: email,
              role: 0,
            },
          };

          this.currentUser = mockUser;
          this.isAuthenticated = true;
          this.saveUserToStorage(mockUser);

          ElMessage.success("登录成功");
          return true;
        } else {
          ElMessage.error(`登录失败，返回码: ${response.ret}`);
          return false;
        }
      } catch (error) {
        console.error("登录失败:", error);
        ElMessage.error("登录失败，请检查邮箱和密码");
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
        localStorage.removeItem("currentUser");
        ElMessage.success("已成功登出");
      } catch (error) {
        console.error("登出失败:", error);
        ElMessage.error("登出失败");
      }
    },

    // 更新用户信息
    async updateUserInfo(updates: Partial<protoTypes.IUserDBInfo>) {
      if (!this.currentUser) {
        ElMessage.warning("请先登录");
        return false;
      }

      this.loading = true;
      try {
        // TODO: 未来将通过API更新用户信息
        const updatedUser = { ...this.currentUser, ...updates };
        this.currentUser = updatedUser;
        this.saveUserToStorage(updatedUser);

        ElMessage.success("用户信息更新成功");
        return true;
      } catch (error) {
        console.error("更新用户信息失败:", error);
        ElMessage.error("更新用户信息失败");
        return false;
      } finally {
        this.loading = false;
      }
    },
  },
});
