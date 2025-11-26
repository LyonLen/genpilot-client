// 侧边栏历史会话宽度
export const HISTORY_WIDTH = 242;
// 弹窗主体宽度
export const WINDOW_MAIN_WIDTH = 560;

// pdf速读、文献库速读英文推荐问题
export const recommendedQuestionMapEn = {
  article_chatdoc_only_doc: [
    "What is the scientific question of this article?",
    "The introduction of the research background of the article.",
    "What is the conclusion of the research in this article?",
    "What is the contribution of this article?",
  ],
  article_chatdoc_docdb: [
    "What is the background of the research field of this literature library?",
    "What are the tools and research methods used in this literature library?",
    "What is the topic of the research field of this literature library?",
    "What are the hot spots and future trends of this literature library research?",
  ],
  base: [
    "Write a single cell clustering workflow in WDL.",
    "Please explain to me what gene editing is and provide a few simple and understandable examples to help me understand."
  ],
  aca_search: [
    "What are the metabolic regulatory mechanisms of T cell exhaustion in the tumor microenvironment?",
    "How does the gut microbiome interact with host genes to influence obesity risk?"
  ]
};

// pdf速读、文献库速读中文推荐问题
export const recommendedQuestionMapZh = {
  article_chatdoc_only_doc: [
    "这篇文章的科学问题是什么？",
    "文章的研究背景介绍",
    "这篇文章的研究结论是什么？",
    "这篇文章有什么贡献？",
  ],
  article_chatdoc_docdb: [
    "该文献库所研究领域的背景是什么？",
    "该文献库所用的工具及研究方法有哪些？",
    "该文献库所研究领域的主题是什么？",
    "该文献库研究的热点和未来趋势是什么？",
  ],
  base: [
    "请帮我写一个WDL语言的代码，实现WGS的过滤、比对、质量值校正和变异检测",
    "请为我解释什么叫做基因编辑？并给出几个通俗易懂的实例帮我了解",
  ],
  aca_search: [
    "肿瘤微环境中T细胞耗竭的代谢调控机制是什么？",
    "肠道微生物组如何与宿主基因互作影响肥胖风险？"
  ]
};

// 图片路径前缀
export const IMG_PREFIX = `${import.meta.env.VITE_URL_GENPILOT_BACKEND
  }/chat_svr/avatar_download/`

// 头像图片路径前缀
export const AVATAR_PREFIX = `${IMG_PREFIX}copilot_avatar_`;


export const graphColorMap: any = {
  Species: "#0FA091",
  Tissue: "#FFBF00",
  Cell: "#FF7323",
  CellComponent: "#F5222D",
  Cell_Component: "#F5222D",
  Protein: "#34A853",
  Gene: "#1890FF",
  Chemical: "#373CAF",
  Mutation: "#FF7DB2",
  Disease: "#FFD527",
  Phenotype: "#C87300",
  Pathway: "#E94739",
  Function: "#5ADE6D",
  Process: "#57CAFE",
  Stage: "#4385F5",
  Other: "#939CAB",
}