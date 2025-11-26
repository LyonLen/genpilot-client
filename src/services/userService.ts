/**
 * 用户模块服务
 * 处理所有用户相关的protobuf请求
 */

import { BaseProtobufService, type ProtoResponse } from "./baseService";
import * as protoTypes from "../types/proto/static/bundle";
import { API_ENDPOINTS } from "../config/apiConfig";

/**
 * 用户服务类
 * 继承自BaseProtobufService，提供用户相关的业务方法
 */
export class UserService extends BaseProtobufService {
  /**
   * 用户登录
   * @param userId 用户ID
   * @returns Promise<ProtoResponse<protoTypes.ILoginRsp>>
   */
  async login(userId: number): Promise<ProtoResponse<protoTypes.ILoginRsp>> {
    return this.sendRequest<protoTypes.ILoginReq, protoTypes.ILoginRsp>(
      {
        endpoint: API_ENDPOINTS.USER.LOGIN,
        cmd: protoTypes.LoginReq.EnumCMD.CMD,
        reqMessage: { userId },
        userId,
      },
      protoTypes.LoginReq as any,
      protoTypes.LoginRsp
    );
  }

  /**
   * 用户登出
   * @param userId 用户ID
   * @returns Promise<ProtoResponse>
   */
  async logout(_userId: number): Promise<ProtoResponse> {
    // TODO: 如果有登出的proto定义，可以在这里实现
    // 目前只是示例
    throw new Error("登出功能待实现");
  }

  /**
   * 获取用户信息
   * @param userId 用户ID
   * @returns Promise<ProtoResponse<protoTypes.IUserDBInfo>>
   */
  async getUserInfo(_userId: number): Promise<ProtoResponse<protoTypes.IUserDBInfo>> {
    // TODO: 根据实际的proto定义实现
    throw new Error("获取用户信息功能待实现");
  }
}

// 导出单例实例
export const userService = new UserService();

