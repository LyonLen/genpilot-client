export type BasicPageType = {
  page?: number;
  limit?: number;
};

export type OptionType = {
  [key: string]: any;
  label: string;
  value: string;
};

export type SelectItemType<T> = {
  name: string; //键名
  type?: string; //类型:select/input
  options?: T[]; //下拉选项 ：{value:"",label:""}
  i18nText: string; //国际化
  remote?: boolean; //远程
  multiple?: boolean; //多选
  disabled?: boolean; //是否可点击
  searchPageFunName?: string; //下拉框请求方法名
  defaultVal?: string | []; //默认值
  isDefaultShow?: boolean; //是否默认显示
  page?: number; //用于异步搜索翻页
  loading?: boolean; //用于异步搜索翻页
  total?: 0;
};

export type TableColumnType = {
  name: string;
  value: string;
  disabled?: boolean;
  defaultChecked?: boolean;
  checked?: boolean;
  show?: boolean;
  width?: number;
  align?: string;
  i18nText?: string;
};

