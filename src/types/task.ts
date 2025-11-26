// Nullable 类型定义
type Nullable<T> = T | null;

export interface TaskType {
  resultDirId: string
  taskDetail: Nullable<any>
  analyseParam: Nullable<any>
  rawContent: Nullable<any>
  analyseFinishTime: Nullable<string>
  analyseStartTime: string
  createUsername: string
  createTime: string
  createBy: string
  currentUserId: string
  originTaskId: Nullable<string>
  projectType: number
  resultFileInfoUrl: Nullable<string>
  resultFileUrls: Nullable<string>
  hasFetchResultFile: Nullable<boolean>
  analysisDuration: Nullable<number>
  sn: Nullable<string>
  sampleId: string
  sid: string
  statReportUrl: Nullable<string>
  reportUrl: Nullable<string>
  status: string
  taskFinishTime: Nullable<string>
  taskId: string
  wfId: string
  wfName: string
  wfTag: string
  wfVersion: string
  zone: string
  wfType: number
  memo: Nullable<string>
  operations: string[]
  updateTime: string
  finishTime: Nullable<string>
  step: Nullable<string>
  expense: string
  subscribeExpense: string
  billingType: number
  copiedTaskId: Nullable<string>
  toolId: Nullable<string>
  dyeType?: string
  coll: Nullable<number>
  taskTuckId: Nullable<string>
  resultFiles: Nullable<any>
  projectEnabled: Nullable<boolean>
  projectTask: {
    projectId: string
  }
  wfWorkflowConfigDetail: {
    operations: string[]
  }
}

