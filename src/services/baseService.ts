/**
 * Protobuf基础服务类
 * 封装所有与后台的protobuf通信的核心逻辑
 * 各个业务模块的Service应该继承或使用此类
 */

import axios from "axios";
import type { AxiosInstance } from "axios";
import * as protoTypes from "../types/proto/static/bundle";
import { buildApiUrl } from "../config/apiConfig";

// 请求配置接口
export interface ProtoRequestConfig {
  endpoint: string; // API端点路径
  cmd: number; // 命令码
  reqMessage: any; // 请求消息对象
  userId?: number; // 用户ID（可选，某些请求可能需要）
  clientTransId?: number; // 客户端事务ID（可选）
}

// 响应结果接口
export interface ProtoResponse<T = any> {
  ret: number; // 返回码
  cmd: number; // 命令码
  data?: T; // 解码后的响应数据
  rawRspBytes?: Uint8Array; // 原始响应字节
}

/**
 * Protobuf基础服务类
 * 提供统一的protobuf通信核心能力
 * 各个业务模块的Service应该继承此类或使用此类的实例
 */
export class BaseProtobufService {
  protected axiosInstance: AxiosInstance;
  protected defaultUserId: number = 10001; // 默认用户ID

  constructor() {
    // 创建axios实例，配置默认的protobuf请求头
    this.axiosInstance = axios.create({
      headers: {
        "Content-Type": "application/x-protobuf",
        Accept: "application/x-protobuf",
      },
      responseType: "arraybuffer", // 响应类型为ArrayBuffer
    });
  }

  /**
   * 设置默认用户ID
   */
  setDefaultUserId(userId: number): void {
    this.defaultUserId = userId;
  }

  /**
   * 获取默认用户ID
   */
  getDefaultUserId(): number {
    return this.defaultUserId;
  }

  /**
   * 编码请求消息
   * @param reqMessage 请求消息对象
   * @param MessageClass 消息类（如 protoTypes.LoginReq）
   * @returns 编码后的Uint8Array
   */
  protected encodeRequest<T>(
    reqMessage: any,
    MessageClass: {
      new (properties?: any): T;
      encode: (message: T | any, writer?: any) => { finish: () => Uint8Array };
    }
  ): Uint8Array {
    const message = new MessageClass(reqMessage);
    const encoded = MessageClass.encode(message);
    return encoded.finish();
  }

  /**
   * 解码响应消息
   * @param rspBytes 响应字节数组
   * @param MessageClass 消息类（如 protoTypes.LoginRsp）
   * @returns 解码后的消息对象
   */
  protected decodeResponse<T>(
    rspBytes: Uint8Array,
    MessageClass: { decode: (reader: Uint8Array) => T }
  ): T {
    return MessageClass.decode(rspBytes);
  }

  /**
   * 构建MsgReq消息
   */
  protected buildMsgReq(
    cmd: number,
    reqBytes: Uint8Array,
    userId?: number,
    clientTransId?: number
  ): Uint8Array {
    const msgReq = new protoTypes.MsgReq();
    msgReq.userId = userId || this.defaultUserId;
    msgReq.cmd = cmd;
    msgReq.reqBytes = reqBytes;
    if (clientTransId !== undefined) {
      msgReq.clientTransId = clientTransId;
    }

    const encoded = protoTypes.MsgReq.encode(msgReq).finish();
    return encoded;
  }

  /**
   * 解析MsgRsp响应
   */
  protected parseMsgRsp(responseData: ArrayBuffer): protoTypes.IMsgRsp {
    const msgRsp = protoTypes.MsgRsp.decode(
      new Uint8Array(responseData)
    );
    return msgRsp;
  }

  /**
   * 通用protobuf请求方法
   * @param config 请求配置
   * @param ReqMessageClass 请求消息类
   * @param RspMessageClass 响应消息类
   * @returns Promise<ProtoResponse<T>>
   */
  async sendRequest<TReq, TRsp>(
    config: ProtoRequestConfig,
    ReqMessageClass: {
      new (properties?: any): TReq;
      encode: (message: TReq | any, writer?: any) => { finish: () => Uint8Array };
    },
    RspMessageClass: { decode: (reader: Uint8Array) => TRsp }
  ): Promise<ProtoResponse<TRsp>> {
    try {
      // 1. 编码请求消息
      const reqBytes = this.encodeRequest(
        config.reqMessage,
        ReqMessageClass
      );

      // 2. 构建MsgReq
      const msgReqBytes = this.buildMsgReq(
        config.cmd,
        reqBytes,
        config.userId,
        config.clientTransId
      );

      // 3. 发送请求
      const url = buildApiUrl(config.endpoint);
      const response = await this.axiosInstance.post<ArrayBuffer>(
        url,
        msgReqBytes
      );

      // 4. 解析MsgRsp
      const msgRsp = this.parseMsgRsp(response.data);

      // 5. 解码具体的响应消息
      let decodedData: TRsp | undefined;
      if (msgRsp.rspBytes && msgRsp.rspBytes.length > 0) {
        decodedData = this.decodeResponse(
          msgRsp.rspBytes,
          RspMessageClass
        );
      }

      return {
        ret: msgRsp.ret || 0,
        cmd: msgRsp.cmd || 0,
        data: decodedData,
        rawRspBytes: msgRsp.rspBytes ?? undefined,
      };
    } catch (error: any) {
      console.error("Protobuf请求失败:", error);
      throw new Error(
        `Protobuf请求失败: ${error.message || "未知错误"}`
      );
    }
  }
}

// 导出单例实例（供需要直接使用基础服务的场景）
export const baseProtobufService = new BaseProtobufService();

// 导出便捷方法
export const protoRequest = <TReq, TRsp>(
  config: ProtoRequestConfig,
  ReqMessageClass: {
    new (properties?: any): TReq;
    encode: (message: TReq | any, writer?: any) => { finish: () => Uint8Array };
  },
  RspMessageClass: { decode: (reader: Uint8Array) => TRsp }
): Promise<ProtoResponse<TRsp>> => {
  return baseProtobufService.sendRequest(config, ReqMessageClass, RspMessageClass);
};

// 向后兼容：导出 ProtobufService 作为 BaseProtobufService 的别名
export const ProtobufService = BaseProtobufService;
export const protobufService = baseProtobufService;

