export interface renderInputItem {
  [key: string]: any
  type: string
  required: boolean
  optional: boolean
  def: string
  itemType: string
  deepType: string
  targetKey: string
  customInputArr?: any[]
  param_des?: string
  recom_value?: string
}

export interface workflowSnList {
  sn: string
  path: string
  logicPath: string
}

