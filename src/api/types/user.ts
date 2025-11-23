/**
 * 用户相关类型定义
 */

// 用户基本信息
export interface User {
  id: string;
  username: string;
  email: string;
  name: string;
  avatar?: string;
  role: string;
  createdAt: string;
  updatedAt: string;
}

// 用户登录请求参数
export interface LoginRequest {
  username: string;
  password: string;
}

// 用户登录响应
export interface LoginResponse {
  user: User;
  token: string;
}

// 用户注册请求参数
export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  name: string;
}

// 更新用户信息请求参数
export interface UpdateUserRequest {
  name?: string;
  email?: string;
  avatar?: string;
}

// 更改密码请求参数
export interface ChangePasswordRequest {
  oldPassword: string;
  newPassword: string;
}