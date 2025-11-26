import { defineStore } from "pinia";
import { ElMessage } from "element-plus";
import type { Writing, Session } from "@/types";
import { chatService } from "@/services";
import i18n from "@/locales";
import { useMediaQuery } from '@vueuse/core';

interface CopilotState {
  visible: boolean;
  hasLogin: boolean;
  showSidebar: boolean;
  showDrawer: boolean;
  showArticleSidebar: boolean;
  sendLoading: boolean;
  user_info?: {
    user_id: number;
    access_times?: number;
    access_privilege_bits?: number;
  };
  session_list: Session[];
  currentSession: Session;
  showPlugins: string[];
  current_module: number;
  tool_config: any;
  writings: Writing[];
  currentWriting: Writing | null;
  valueHtml: string;
  htmlMd5: string;
  isNewArticle: boolean;
  downloadLoading: boolean;
  addReferenceLoading: boolean;
  menuRegister: boolean;
  editBot: any | null;
  addedToolIds: number[];
  saveLoading: boolean;
  attachUploading: boolean;
  currentSessionFiles: any[];
  ddUploadFile: any;
  selectionList: any[];
  agentAuth: string[];
  selectedFile: any;
  analysisLoading: boolean;
  flow_cline_system_prompt: string;
  planShow: boolean;
  flowIdx: number;
}

export const useCopilotStore = defineStore("copilot", {
  state: (): CopilotState => ({
    visible: true,
    hasLogin: false,
    showSidebar: true,
    showDrawer: false,
    showArticleSidebar: true,
    sendLoading: false,
    session_list: [],
    currentSession: {
      session_id: 0,
      title: i18n.global.t("copilot.newChat")
    },
    user_info: {
      user_id: Number(localStorage?.getItem("genpt:user_id")) || 0,
    },
    showPlugins: [],
    current_module: 1,
    tool_config: {},
    writings: [],
    currentWriting: null,
    valueHtml: "",
    htmlMd5: "",
    isNewArticle: true,
    downloadLoading: false,
    addReferenceLoading: false,
    menuRegister: false,
    editBot: null,
    addedToolIds: [],
    saveLoading: false,
    attachUploading: false,
    currentSessionFiles: [],
    ddUploadFile: null,
    selectionList: [],
    agentAuth: [],
    selectedFile: null,
    analysisLoading: false,
    flow_cline_system_prompt: '',
    planShow: false,
    flowIdx: -1,
  }),
  getters: {
    isMobile: () => {
      return useMediaQuery('(max-width: 768px)').value || (window as any).isWebview
    }
  },
  actions: {
    async getWritings(): Promise<any> {
      if (!this.user_info?.user_id) return;
      try {
        const res = await chatService.operateWritingInfo({
          user_id: this.user_info?.user_id || 0,
          writing_id: 0,
          operate: 2, // 假设operate=2表示获取列表
        });
        if (res.ret === 0) {
          this.writings = (res.writings || []).sort((a: Writing, b: Writing) => {
            return b.edited_time - a.edited_time;
          });
        } else {
          ElMessage.error(res.msg);
        }
      } catch (error) {
        return Promise.reject(error);
      }
    },
    async addNewArticle() {
      this.isNewArticle = true;
      this.currentWriting = null;
      this.valueHtml = "";
      this.htmlMd5 = "";
    },
  },
});

