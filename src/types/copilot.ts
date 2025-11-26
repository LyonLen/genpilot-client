export interface Session {
  step_info_dict?: any
  is_empty?: boolean
  flow_info?: any // 最新的flow_info
  step_info?: any // 最新的step_info
  history_flow_infos?: any[]
  session_cache?: any
  ai_flow_status?: any
  streaming_task_id?: any
  session_id: number
  title: string
  create_time?: number
  attach_id?: string
  docdb_id?: string
  type?: number // 会话类型 0 普通会话 1 文献助手 2 智能分析 3 生物学解读
  client_type?: number  // 前端页面逻辑类型 0 首页会话 1 文献助手-文献速读页面 2 文献助手-文献问答页面 3 文献助手-详细阅读页面"
  article_info?: any
  upload_status?: number // upload_status 上传状态 0 旧版本文档 1 刚启动上传 2 处于分析过程 3 正在embeddings中 4 已完成 5 报错了"
  recommend_questions?: string[]
  file_type?: "pdf"
  summary_data?: any // 文献助手-文献速读页面的AI总结数据
  is_collected?: boolean //是否已收藏到文献库
  docList?: any[]
  is_upload?: boolean // 是否用户上传文件的当前会话
  client_messages?: any[] // 历史消息
  step_idx?: number
  last_flow_msg_id?: number // 最后一条正在关联flow的msg_id
}
export interface RegenerateKwargs {
  docs_num?: number,
  del_doc_idx?: number,
  recover_doc_idx?: number[]
}

export interface Writing {
  writing_id: number
  edited_time: number
  title_name: string
  menu_items?: {
    item_id: number
    item_name: string
    isEdit?: boolean
  }[]
  isEdit?: boolean
  dropShow?: boolean
  references?: {
    title: string
    writers: string[],
    release_year: string
    journal_name: string
    journal_volume_number: string
    journal_issue_number: string
    journal_page_number: string
    url: string,
    msg?: string
  }[]
}

export interface Bot {
  belong_module: number
  default_answer?: string
  edited_time?: number
  max_token_limit: number
  milvus_collection_names?: string[]
  need_corner_mark?: boolean
  need_show_docs?: boolean
  placeholder: string
  popper_msg: string
  publish_user_name?: string
  recommend_questions?: string[]
  select_llm?: string
  system_prompt: {
    des_task: string
    desc: string
    role_setting: string
  }
  temperature: number
  tool_id?: number
  publish_tool_id?: number
  tool_name: string
  use_nums?: number
}

export interface BotDemo {
  // name: string
  avatar_id?: number
  tool_name: string
  popper_msg: string
  placeholder: string
  temperature: number
  max_token_limit: number
  select_llm: string
  system_prompt: {
    role_setting: string
    des_task: string
    desc: string
  }
  milvus_collection_names: string[]
  recommend_questions: {
    question1: string
    question2: string
    question3: string
    question4: string
    // question5: string
  }
  need_show_docs: boolean
  need_corner_mark: boolean
  default_answer?: string
}

