/**
 * 服务模块统一导出
 * 集中管理所有业务模块的Service
 */

// 导出基础服务
export { 
  BaseProtobufService, 
  baseProtobufService,
  ProtobufService,
  protobufService,
  protoRequest
} from "./baseService";
export type { ProtoRequestConfig, ProtoResponse } from "./baseService";

// 导出用户服务
export { UserService, userService } from "./userService";

// 导出聊天服务
export { ChatService, chatService, CopilotService } from "./chatService";

// 导出文献库服务
export { LibraryService, libraryService, libraryServices } from "./libraryService";
export type { ApiResponse } from "./libraryService";

