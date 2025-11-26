<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, watch, nextTick } from "vue";
import { storeToRefs } from "pinia";
import { ElMessage } from "element-plus";
import TurndownService from "turndown";
import Editor from "@tinymce/tinymce-vue";
import tinymce from "tinymce/tinymce";
import "tinymce/icons/default";
import "tinymce/themes/silver";
import "tinymce/models/dom";
import "tinymce/plugins/image";
import "tinymce/plugins/link"; //超链接
import "tinymce/plugins/autolink"; //自动链接
import "tinymce/plugins/autoresize"; //编辑器自适应
import "tinymce/plugins/code"; //编辑html源码(开发、测试环境可用)
import "tinymce/plugins/codesample"; //代码示例高亮
import "tinymce/plugins/pagebreak"; //分页符
import "tinymce/plugins/insertdatetime"; //插入时间
import "tinymce/plugins/table"; //表格
import "tinymce/plugins/lists"; //列表
import "tinymce/plugins/advlist"; //高级列表
import "tinymce/plugins/wordcount"; //字数统计
import "tinymce/plugins/charmap"; //特殊字符
import "tinymce/plugins/help"; //帮助
import "tinymce/plugins/quickbars"; //快速工具栏(选中文本或在行尾敲回车分段)
import "tinymce/plugins/searchreplace"; //查找替换
import "tinymce/plugins/help/js/i18n/keynav/en.js"; //帮助英文包
import "tinymce/plugins/help/js/i18n/keynav/zh_CN.js"; //帮助汉化包
import i18n from "@/locales";
import { isMac, onPrint } from "@/utils";
import { useCopilotStore } from "@/stores";
import { chatService } from "@/services";
import { customIcons } from "./plugins/icon";
import { TocId } from "./plugins";
import aiCard from "./components/ai-card.vue";
import editorSidebar from "./components/editor-sidebar.vue";
import reference from "./components/reference.vue";
import { useMagicKeys } from "@vueuse/core";
import { computed } from "vue";
import { md5 } from "js-md5";
import { asBlob } from "html-docx-js-typescript";
import { saveAs } from "file-saver";

const turndownService = new TurndownService();
const copilotStore = useCopilotStore();

tinymce.PluginManager.add("tocid", TocId);

onMounted(() => {
  tinymce.init({}); // 初始化富文本
});

onBeforeUnmount(() => {
  cardRef.value?.handleStop();
  autoSave();
});

// const API_KEY = "d87fulyrsrkzoilsm9hoyykrlczcjqywsgn9sjiej4u655ng";

const dialogVisible = ref(false);
const editorRef = ref();
const cardRef = ref();
const sidebarRef = ref();
const editorInit = ref(false);

const TOOLBAR_HEIGHT = 47;
const TITLE_HEIGHT = 64;
const CARD_MARGIN = 8;
const CARD_MAX_HEIGHT = 235;
const posInfo = ref<{
  left: "0px";
  top?: string;
  bottom?: string;
}>({
  left: "0px",
});

const MAX_LENGTH = 9500;
const isSelection = ref(false);

const generateToc = (editor: any) => {
  const headerList = editor.dom.select("h1, h2, h3, h4, h5");
  headerHtml.value = editor.dom
    .select("h1, h2, h3, h4, h5")
    .map((header: any) => {
      const { id, tagName, innerText } = header;
      return `<li id="${id}" type="${tagName}" title="${innerText}">${innerText}</li>`;
    })
    .join("");
  if (!headerList?.length) {
    sidebarRef.value.activeName = "assisting";
  }
};

const openAiDialog = (editor: any) => {
  const selectionContent = editor.selection.getContent({ format: "text" });
  if (selectionContent === "") {
    if (editor.getContent({ format: "text" }).length > MAX_LENGTH) {
      ElMessage.warning(i18n.global.t("copilot.articleTooLong"));
      return;
    }
  } else {
    if (selectionContent.length > MAX_LENGTH) {
      ElMessage.warning(i18n.global.t("copilot.selectedTooLong"));
      return;
    }
  }
  dialogVisible.value = true;
  nextTick(() => cardRef.value?.textareaRef.focus());
  isSelection.value = selectionContent !== "";
  const selectionEle = editor.selection.getRng();

  // 获取选中文本的位置信息
  const rect = selectionEle.getBoundingClientRect();
  const editorHeight = editorRef.value?.getBoundingClientRect().height;
  let endTop: number = rect.top + rect.height + TOOLBAR_HEIGHT + TITLE_HEIGHT;
  let top = parseFloat(endTop + CARD_MARGIN);
  if (rect.top <= TOOLBAR_HEIGHT && rect.height > editorHeight) {
    posInfo.value = {
      left: "0px",
      top: TOOLBAR_HEIGHT + TITLE_HEIGHT + 8 + "px",
    };
  } else if (endTop < editorHeight - CARD_MAX_HEIGHT) {
    posInfo.value = {
      left: "0px",
      top:
        (top < TOOLBAR_HEIGHT + TITLE_HEIGHT
          ? TOOLBAR_HEIGHT + TITLE_HEIGHT + 8
          : top) + "px",
    };
  } else {
    let bottom = parseFloat(
      editorHeight - rect.top - TOOLBAR_HEIGHT - TITLE_HEIGHT + CARD_MARGIN
    );
    const referenceHeightNum = Number(referenceHeight.value.slice(0, -2));
    // 如果bottom小于等于参考文献高度或者大于编辑器高度减去弹层最大高度，则bottom等于参考文献高度
    if (
      bottom <= referenceHeightNum ||
      bottom > editorHeight - CARD_MAX_HEIGHT
    ) {
      bottom = referenceHeightNum;
    }
    posInfo.value = {
      left: "0px",
      bottom: bottom + "px",
    };
  }
};

const {
  writings,
  currentWriting,
  valueHtml,
  htmlMd5,
  saveLoading,
  addReferenceLoading,
} = storeToRefs(copilotStore);

// 用户操作编辑器次数
const actionTimes = ref(0);
const currentFileSize = ref(valueHtml.value.length);
const isSizeOverLimit = ref(false);

watch(
  () => currentFileSize.value,
  (val) => {
    isSizeOverLimit.value = val > 20 * 1024 * 1024;
    if (val > 20 * 1024 * 1024) {
      ElMessage.warning(i18n.global.t("copilot.articleLimit"));
    }
  }
);

const autoSave = async () => {
  valueHtml.value = tinymce.activeEditor?.getContent() || "";
  currentFileSize.value = valueHtml.value.length;
  // 保存限制20mb临界值
  if (currentFileSize.value > 20 * 1024 * 1024) {
    ElMessage.error(i18n.global.t("copilot.saveLimit"));
    return;
  }
  const newMd5 = md5(valueHtml.value);
  // 判断md5与上次保存结果是否一致,不一致则自动保存
  actionTimes.value = 0;
  if (currentWriting.value?.writing_id && htmlMd5.value !== newMd5) {
    try {
      saveLoading.value = true;
      await copilotStore.saveWriting(
        currentWriting.value?.writing_id as number,
        0
      );
      htmlMd5.value = newMd5;
    } catch (error) {
      htmlMd5.value = "";
    } finally {
      saveLoading.value = false;
    }
  }
};

const images_upload_handler = (blobInfo: any, success: any, failuer: any) => {
  const base64str =
    "data:" + blobInfo.blob().type + ";base64," + blobInfo.base64();

  return Promise.resolve(base64str);
};

// 开发测试环境展示源代码按钮
const showCode = ["test", "dev"].includes(import.meta.env.VITE_APP_ENV);
let toolbar: string =
  "copilot code undo redo cut copy pastetext | forecolor backcolor bold italic underline strikethrough link anchor | blocks fontfamily fontsize | lineheight bullist numlist | alignleft aligncenter alignright alignjustify outdent indent | blockquote subscript superscript removeformat | table image media codesample charmap hr pagebreak insertdatetime";
if (!showCode) {
  toolbar = toolbar
    .split(" ")
    .filter((i) => i !== "code")
    .join(" ");
}

const init = {
  // skeletonScreen: true,
  block_formats:
    "Paragraph=p;Heading 1=h1;Heading 2=h2;Heading 3=h3;Heading 4=h4;Heading 5=h5;Preformatted=pre",
  // 设置本地语言，在本地的路径
  language_url:
    i18n.global.locale.value === "zhCn" ? "tinymce/langs/zh_CN.js" : null,
  // 设置本地语言
  language: i18n.global.locale.value === "zhCn" ? "zh_CN" : null,
  skin_url: "tinymce/skins/ui/oxide",
  content_css: "tinymce/skins/content/tinymce-5/content.css",
  content_style: `.mce-content-body { margin: 0 16px; }
  .mce-content-body[data-mce-placeholder]:not(.mce-visualblocks)::before { color: #BEC4CD }
  /* 预留滚动条区域，并保持左右对称  */
  html {
    scrollbar-gutter: stable both-edges;
  }
  /* 定义滚动条宽高，宽高分别对应横竖滚动条的尺寸  */
  ::-webkit-scrollbar {
    width: 6px;
    height: 6px;
  }

  /* 滑块 */
  ::-webkit-scrollbar-thumb {
    background: transparent;
    border-radius: 4px;
    cursor: pointer;
  }

  *:hover > ::-webkit-scrollbar-thumb {
    background: #EBEDF0;
   }

    @supports not (selector(::-webkit-scrollbar)) {
      * {
          scrollbar-width: thin;
          scrollbar-color: transparent transparent;
      }


      *:hover {
        scrollbar-color: #EBEDF0 transparent;
      }
    }

    *::selection {
      background: #0FA09133;
    }
    a {
      position: relative;
    }

    a:after {
      all: initial;
      content: "${i18n.global.t(
        isMac() ? "copilot.linkTipMac" : "copilot.linkTip"
      )}";
      content: "${i18n.global.t(
        isMac() ? "copilot.linkTipMac" : "copilot.linkTip"
      )}";
      position: absolute;
      top: calc(100% + 4px);
      left: calc(100% + 4px);
      color: #fff;
	    margin: 0 auto;
      white-space: nowrap;
	    opacity: 0;
      background: #232332;
      border: 1px solid #232332;
      border-radius: 4px;
      padding: 5px 11px;
      z-index: 2000;
      font-size: 12px;
      line-height: 20px;
      transform: translateY(-150%);
      transition: .1s;
    }

    a:hover:after {
      opacity: 1;
      transform: translateY(-100%);
    }
  }`,
  paste_preprocess: function (editor: any, args: { content: string }) {
    // 修改粘贴的内容, 将mcetoc_开头+随机数 替换为mcetoc_开头+另一组随机数, 避免重复id
    args.content = args.content.replace(/mcetoc_[\w]{9}/g, () => {
      return "mcetoc_" + Math.random().toString(36).substr(2, 9);
    });
  },
  placeholder: i18n.global.t(isMac() ? "copilot.commandAi" : "copilot.ctrlAi"),
  plugins: [
    "autolink",
    "lists",
    "link",
    "image",
    "code",
    "codesample",
    "table",
    "charmap",
    "pagebreak",
    "insertdatetime",
    "advlist",
    "lists",
    "wordcount",
    "help",
    "quickbars",
    "searchreplace",
    "-tocid",
  ],
  // 禁用替换文本模式，该选项开启会导致输入 # xxx 变成一级标题
  text_patterns: false,
  toolbar,
  setup: (editor: any) => {
    editor.on("change Redo Undo BlocksTextUpdate", () => {
      setTimeout(() => {
        currentFileSize.value = editor.getContent().length;
        const headerList = editor.dom.select("h1, h2, h3, h4, h5");
        headerHtml.value = editor.dom
          .select("h1, h2, h3, h4, h5")
          .map((header: any) => {
            const { id, tagName, innerText } = header;
            return `<li id="${id}" type="${tagName}" title="${innerText}">${innerText}</li>`;
          })
          .join("");
        if (!headerList?.length) {
          sidebarRef.value.activeName = "assisting";
        }
      });
    });
    editor.on("click", () => {
      if (dialogVisible.value) {
        cardRef.value.closeModal();
      }
      referenceRef.value?.clickoutSideFun();
    });
    // 失焦缓存选择区域
    editor.on("blur", () => {
      autoSave();
    });
    editor.on("keydown", async (e: KeyboardEvent) => {
      const isCtrl = e.ctrlKey || e.metaKey;
      // ctrl+/ 触发唤醒copilot弹窗
      if (!dialogVisible.value && e.key === "/" && isCtrl) {
        e.preventDefault();
        openAiDialog(editor);
      } else if ((e.key === "s" || e.key === "S") && isCtrl) {
        e.preventDefault();
        await autoSave();
        ElMessage.success(i18n.global.t("copilot.autoSaveSuccess"));
      }
    });
    editor.on("input Redo Undo", () => {
      if (actionTimes.value === 80) {
        autoSave();
      } else {
        actionTimes.value += 1;
      }
    });
    //注册copilot Icon
    editor.ui.registry.addIcon("copilot", customIcons["copilot"]);
    //注册copilot 按钮到工具栏
    editor.ui.registry.addButton("copilot", {
      text: "Genpilot",
      tooltip: i18n.global.t(isMac() ? "copilot.commandAi" : "copilot.ctrlAi"),
      icon: "copilot",
      onAction: () => openAiDialog(editor),
    });
  },
  init_instance_callback: (editor: any) => {
    showSidebar.value = true;
    editorInit.value = true;
    nextTick(() => generateToc(editor));
  },
  images_upload_handler,
  help_tabs: ["shortcuts", "keyboardnav"],
  // images_upload_handler: (blobInfo, succFun, failFun)=>{ ... },
  /* enable title field in the Image dialog*/
  image_title: true,
  /* enable automatic uploads of images represented by blob or data URIs*/
  automatic_uploads: true,
  promotion: false,
  elementpath: false, //禁用编辑器底部状态栏中的元素路径
  menubar: false, // 顶部工具栏
  // statusbar: false, // 底部状态栏
  branding: false, // 去掉编辑器右下角的广告
  resize: false,
  auto_focus: true,
  custom_undo_redo_levels: 30, // 撤销次数限制30次，节省内存
  default_link_target: "_blank", // 链接打开新窗口
  link_target_list: false,
  quickbars_insert_toolbar: false, // Disabling specific quick toolbars
  quickbars_selection_toolbar: "copilot bold italic quicklink h2 h3 blockquote",
  help_accessibility: false,
  // font_size_formats: '12px 14px 16px 18px 20px 22px 24px 28px 32px 36px 48px 56px 72px', //字体大小
  font_family_formats:
    "系统字体=-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Oxygen,Ubuntu,Cantarell,'Open Sans','Helvetica Neue',sans-serif;微软雅黑=Microsoft YaHei,Helvetica Neue,PingFang SC,sans-serif;苹果苹方=PingFang SC,Microsoft YaHei,sans-serif;宋体=simsun,serif;仿宋体=FangSong,serif;黑体=SimHei,sans-serif;Arial=arial,helvetica,sans-serif;Arial Black=arial black,avant garde;Book Antiqua=book antiqua,palatino;",
  contextmenu: "image table",
  table_default_styles: {
    "border-collapse": "separate",
    "border-spacing": "0",
    width: "100%",
  },
  // paste_retain_style_properties: 'color border', // MS Word 和类似 Office 套件产品保留样式
};

const sidebarLoading = ref(false);
// const refreshKey = ref(0);

const articleTitle = ref(currentWriting.value?.title_name);
watch(
  () => currentWriting.value?.writing_id,
  () => {
    articleTitle.value = currentWriting.value?.title_name;
  }
);

watch(
  () => currentWriting.value?.title_name,
  (val) => {
    if (val !== articleTitle.value) articleTitle.value = val;
  }
);
const showResult = ref(false);

// 保存文章标题
const saveTitle = async () => {
  const oldTitle = currentWriting.value?.title_name;
  if (articleTitle.value === "") {
    articleTitle.value = oldTitle;
  } else if (articleTitle.value !== oldTitle) {
    try {
      const res = await chatService.operateWritingInfo({
        user_id: copilotStore.user_info?.user_id as number,
        writing_id: currentWriting.value?.writing_id as number,
        operate: 0,
        new_title_name: articleTitle.value,
      });
      if (res.ret === 0) {
        currentWriting.value!.title_name = articleTitle.value ?? "";
        const item = writings.value.find(
          (writing) => writing.writing_id === currentWriting.value?.writing_id
        );
        if (item) {
          item.title_name = articleTitle.value ?? "";
        }
      } else {
        ElMessage.error(res.msg);
        articleTitle.value = oldTitle;
      }
    } catch (e) {
      articleTitle.value = oldTitle;
    }
  }
};

const askAi = (e: any) => {
  if (e.key === "/") {
    openAiDialog(tinymce.activeEditor);
  }
};

// 组合按键hooks
const { ctrl_s, meta_s } = useMagicKeys({
  passive: false,
  onEventFired(e) {
    if (
      (e.ctrlKey || e.metaKey) &&
      (e.key === "s" || e.key === "S") &&
      e.type === "keydown" &&
      currentWriting.value
    )
      e.preventDefault();
  },
});

const sidebarQuestion = ref("");
const showSidebar = ref(false);
const sidebarQuotoText = ref("");
const sidebarTool = ref("");
const sidebarType = ref("");
const headerHtml = ref("");
const sidebarList = ref<any[]>([]);
const sidebarLang = ref("");

const openSiderbarResult = (
  type: "stream" | "noStream",
  inputType: string,
  itemlist?: any[]
  // hashlist?: any[]
) => {
  showSidebar.value = true;
  showResult.value = true;
  sidebarRef.value.activeName = "assisting";
  sidebarType.value = inputType;
  sidebarQuestion.value = cardRef.value.textarea;
  sidebarTool.value = cardRef.value.tool;
  sidebarLang.value = cardRef.value.outputLang;
  if (type === "stream") {
    sidebarList.value = itemlist || [];
    // docHashList.value = hashlist || [];
  } else {
    const selectionContent = tinymce.activeEditor?.selection.getContent();
    let filterImgHtml = "";
    if (selectionContent === "") {
      // 过滤掉html字符串中的img标签
      filterImgHtml =
        tinymce.activeEditor
          ?.getContent()
          ?.replace(/(<img.*?<\/img>)|(<img .*?\/?>)/gi, "") || "";
    } else {
      // 过滤掉html字符串中的img标签
      filterImgHtml =
        selectionContent?.replace(/(<img.*?<\/img>)|(<img .*?\/?>)/gi, "") ||
        "";
    }
    sidebarQuotoText.value = turndownService.turndown(filterImgHtml);
    handleNoStream();
  }
};

const handleNoStream = async () => {
  let params: {
    user_id: number;
    writing_id: number;
    human_message?: {
      role: string;
      content: string;
    };
    quote_text?: string;
    tools: string[];
    writing_language: string;
  } = {
    user_id: copilotStore.user_info?.user_id as number,
    writing_id: currentWriting.value?.writing_id as number,
    human_message: {
      role: "human",
      content: sidebarQuestion.value,
    },
    quote_text: sidebarQuotoText.value,
    tools: [sidebarTool.value],
    writing_language: sidebarLang.value,
  };
  if (sidebarType.value === "header") {
    delete params.quote_text;
  }
  try {
    sidebarLoading.value = true;
    const res = await chatService.writingWithAiNoStream(params);
    if (res.ret === 0) {
      if (sidebarTool.value === "find_article") {
        sidebarList.value = res.messages[0]?.documents || [];
      } else {
        sidebarList.value = res.messages || [];
      }
      nextTick(() => cardRef.value?.closeModal());
    } else {
      sidebarList.value = [];
      ElMessage.error(res.msg);
    }
  } catch (error) {
    cardRef.value.textareaDisabled = false;
  } finally {
    sidebarLoading.value = false;
  }
};

const onCloseSidebarResult = () => {
  showResult.value = false;
  sidebarLoading.value = false;
  sidebarType.value = "";
  sidebarTool.value = "";
  sidebarQuestion.value = "";
  sidebarQuotoText.value = "";
  sidebarList.value = [];
};

const onSidebarInsert = (item: string) => {
  if (!item) return;
  // 标题设计插入标题
  if (sidebarTool.value === "title_generate") {
    articleTitle.value = item;
    saveTitle();
  } else {
    const selectionContent = tinymce.activeEditor?.selection.getContent({
      format: "text",
    });
    if (selectionContent !== "") {
      // 插入 HTML 内容到选中的文本位置, 需要先删除选中内容，再插入，直接替换回车时tinymce报错
      tinymce.activeEditor?.selection.setContent("", { format: "text" });
      // 替换换行符为<br>
      tinymce.activeEditor?.insertContent(item.replace(/\n/g, "<br>"));
    } else {
      // 插入 HTML 内容到当前光标位置, 替换换行符为<br>
      tinymce.activeEditor?.insertContent(item.replace(/\n/g, "<br>"));
    }
  }
};

const onSidebarDelete = (index: number) => {
  setTimeout(() => {
    sidebarList.value.splice(index, 1);
  }, 500);
};

// 侧边栏插入引用文献
const onSidebarQuoto = async (doc_hash: string, title: string, uid: string) => {
  // title md5编码对应doc_hash，匹配中则不调取接口，直接插入
  const title_doc_hash = md5(title);
  const refIndex = referenceRef.value.currentReferences.findIndex(
    (i: any) => i.doc_hash === title_doc_hash
  );
  if (refIndex > -1) {
    referenceRef.value.insertReference(
      referenceRef.value.currentReferences[refIndex]
    );
    return;
  }
  let params: {
    writing_id: number;
    operate: 2;
    doc_hash?: string[];
    uid?: string[];
  } = {
    writing_id: currentWriting.value?.writing_id as number,
    operate: 2,
  };
  if (doc_hash) {
    params = { ...params, doc_hash: [doc_hash] };
  } else {
    params = { ...params, uid: [uid] };
  }
  sidebarLoading.value = true;
  try {
    const res = await chatService.writingReferenceOperate(params);
    if (res.ret === 0) {
      if (!currentWriting.value?.references?.length) {
        currentWriting.value!.references = res.data_reference_info;
      } else {
        currentWriting.value.references =
          currentWriting.value?.references?.concat(res.data_reference_info);
      }
      nextTick(() => {
        referenceRef.value.insertReference(
          referenceRef.value.currentReferences[
            referenceRef.value.currentReferences.length - 1
          ]
        );
        nextTick(() => referenceScrollTop());
      });
    } else {
      ElMessage.error(res.msg);
    }
  } finally {
    sidebarLoading.value = false;
  }
};

const clickAssistingItem = (type: string) => {
  if (!dialogVisible.value) {
    openAiDialog(tinymce.activeEditor);
  } else {
    cardRef.value.clearModal();
  }

  nextTick(() => cardRef.value.changeInputType(type));
};

// 点击侧边栏目录跳转
const scrollToElem = (id: string) => {
  const element = tinymce.activeEditor?.getBody().querySelector(`#${id}`);
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
};

const iconRef = ref();

// 监听侧边栏展开修改编辑区域间距
watch(
  () => showSidebar.value,
  (val) => {
    if (val) {
      tinymce.activeEditor?.dom.styleSheetLoader.unloadRawCss("sidebar-margin");
    } else {
      tinymce.activeEditor?.dom.styleSheetLoader.loadRawCss(
        "sidebar-margin",
        ".mce-content-body {margin:0 12.5%;}"
      );
    }
  }
);

const isPreview = ref(false);
const onPreview = async () => {
  hidePopToolbar();
  isPreview.value = true;
};

const quitPreview = () => {
  isPreview.value = false;
};

const onExport = async (type: string) => {
  const filename = currentWriting.value!.title_name || "document";
  const headerDomStr = `<h1>${articleTitle.value}</h1>`;
  let referenceDomStr = "";
  if (referenceRef.value.currentReferences?.length) {
    referenceDomStr = `<p><span style="font-size: 16px;"><strong>References</strong></span></p><ol>${referenceRef.value.currentReferences
      ?.map(
        (i: { url: any; apa7: any }) =>
          `<li style="text-align: start;"><a href="${i.url}">${i.apa7}</a></li>`
      )
      .join("")}</ol>`;
  }
  const fullHtml = headerDomStr + valueHtml.value + referenceDomStr;
  if (type === "pdf") {
    let copyDom = document.createElement("div");
    copyDom.innerHTML = fullHtml;
    onPrint(copyDom, filename + ".pdf");
  } else if (type === "word" || type === "html") {
    let value = `<!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title>Document</title>
      </head>
      <body>${fullHtml}</body>
      </html>
    `;
    if (type === "html") {
      let data: any = new Blob([value]);
      saveAs(data, filename + ".html");
    } else if (type === "word") {
      let data = await asBlob(value);
      saveAs(data, filename + ".docx");
    }
  }
};

const referenceRef = ref();
const showReference = computed(() => referenceRef.value?.showReference);

const referenceScrollTop = () => referenceRef.value?.scrollTop();
const referenceHeight = ref("78px");
const updateRefHeight = () => {
  referenceHeight.value = referenceRef.value.$el.clientHeight + "px";
};

const hidePopToolbar = () => {
  (document.querySelector("[aria-expanded=true]") as HTMLElement)?.click();
};

defineExpose({ autoSave });
</script>
<template>
  <div
    :class="[
      'tinymce-editor',
      { 'show-sidebar': showSidebar, 'show-reference': showReference },
    ]"
    ref="editorRef"
  >
    <template v-if="editorInit">
      <div class="action-bar">
        <el-button @click="quitPreview" v-if="isPreview">{{
          $t("copilot.quitPreview")
        }}</el-button>
        <el-button v-else @click="onPreview">{{
          $t("copilot.preview")
        }}</el-button>
        <el-dropdown
          placement="bottom-start"
          trigger="click"
          style="margin-left: 8px"
          :teleported="false"
          :popper-options="{
            modifiers: [{ name: 'offset', options: { offset: [0, 0] } }],
          }"
        >
          <el-button type="primary" @click="hidePopToolbar"
            ><svg-icon :size="16" icon="copilot-download"></svg-icon
            >{{ $t("copilot.download") }}</el-button
          >
          <template #dropdown>
            <el-dropdown-menu :append-to-body="false" ref="dropdownRef3">
              <el-dropdown-item @click="onExport('html')">
                <div>HTML</div>
              </el-dropdown-item>
              <el-dropdown-item @click="onExport('pdf')">
                <div>PDF</div>
              </el-dropdown-item>
              <el-dropdown-item @click="onExport('word')">
                <div>WORD</div>
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>

      <el-scrollbar v-show="isPreview" class="editor-preview-scrollbar">
        <h1 class="preview-html">{{ articleTitle }}</h1>
        <div
          v-html="tinymce.activeEditor?.getContent()"
          class="preview-html"
        ></div>
        <div
          class="references"
          v-if="referenceRef?.currentReferences?.length"
          v-loading="addReferenceLoading"
        >
          <div class="references-title">
            <span class="references-title-text">{{
              $t("copilot.referencePapers")
            }}</span>
          </div>

          <ol>
            <div
              :title="reference.apa7"
              class="max-line-2 reference-item"
              v-for="(reference, index) in referenceRef?.currentReferences ||
              []"
              :key="index"
            >
              <li>
                <a v-if="reference.url" :href="reference.url">{{
                  reference.apa7
                }}</a>
                <span v-else>{{ reference.apa7 }}</span>
              </li>
            </div>
          </ol>
        </div>
      </el-scrollbar>
      <div v-show="!isPreview">
        <el-input
          v-trim
          v-model="articleTitle"
          class="title-input"
          size="large"
          :placeholder="
            isMac()
              ? $t('copilot.titlePlaceholderMac')
              : $t('copilot.titlePlaceholder')
          "
          @keydown.enter="saveTitle"
          @keydown.ctrl="askAi"
          @blur="saveTitle"
          @click="hidePopToolbar"
        ></el-input>
        <div
          v-show="!showSidebar"
          class="icon-fold size-32 b-#BEC4CD flex items-center justify-center"
          ref="iconRef"
          @click="showSidebar = true"
        >
          <svg-icon
            icon="chat-sidebar"
            class="rotate-180"
            :size="16"
          ></svg-icon>
        </div>
        <!-- <img
          v-show="!showSidebar"
          class="icon-fold"
          src="@/assets/img/copilot/menu-fold-border.svg"
          @click="showSidebar = true"
          ref="iconRef"
        /> -->
        <editor-sidebar
          class="editor-sidebar"
          ref="sidebarRef"
          v-model:show-sidebar="showSidebar"
          :show-result="showResult"
          :sidebar-loading="sidebarLoading"
          :sidebar-type="sidebarType"
          :sidebar-question="sidebarQuestion"
          :header-html="headerHtml"
          :sidebar-list="sidebarList"
          :save-loading="saveLoading"
          :currentFileSize="currentFileSize"
          :isSizeOverLimit="isSizeOverLimit"
          @scrollToElem="scrollToElem"
          @handleNoStream="handleNoStream"
          @onSidebarInsert="onSidebarInsert"
          @onSidebarDelete="onSidebarDelete"
          @onSidebarQuoto="onSidebarQuoto"
          @clickAssistingItem="clickAssistingItem"
          @onCloseSidebarResult="onCloseSidebarResult"
        >
        </editor-sidebar>
      </div>
      <reference
        v-show="!isPreview"
        ref="referenceRef"
        :is-selection="isSelection"
        :showSidebar="showSidebar"
        @updateHeight="updateRefHeight"
        @hidePopToolbar="hidePopToolbar"
      ></reference>
    </template>
    <!--
      ai弹窗出现时添加一个透明遮罩层防止点击到编辑区域
      -->
    <div class="transparent-content" v-if="dialogVisible"></div>
    <!-- :api-key="API_KEY" -->
    <editor :init="init" :initialValue="valueHtml" />
    <ai-card
      v-if="dialogVisible"
      z-1
      ref="cardRef"
      :is-selection="isSelection"
      :ignore-refs="[iconRef, sidebarRef]"
      v-model:sidebar-loading="sidebarLoading"
      v-model:sidebar-tool="sidebarTool"
      v-model:sidebar-type="sidebarType"
      :pos-info="posInfo"
      @closeDialog="dialogVisible = false"
      @openSiderbarResult="openSiderbarResult"
      @onCloseSidebarResult="onCloseSidebarResult"
      @reference-scroll-top="referenceScrollTop"
    ></ai-card>
  </div>
</template>
<style scoped lang="less">
.editor-preview-scrollbar {
  margin: 0;
  .preview-html {
    &:first-child {
      margin-top: 24px;
    }
    margin: 0 12.5%;
    overflow-x: hidden;
  }

  .references {
    margin: 0 calc(12.5% - 16px);
    &-title-text {
      padding-left: 16px;
      cursor: pointer;
      font-weight: bold;
      font-size: 16px;
    }
    ol {
      padding-inline-start: 0;
      margin: 8px 0 0;
      .reference-item {
        padding: 4px 16px;
        max-height: 52px;
        line-height: 22px;
        position: relative;

        li {
          margin-left: 16px;
          padding-left: 8px;

          a:not(:hover) {
            color: #232332;
          }
        }
        li::marker {
          color: #bec4cd;
        }
        &:hover {
          .reference-item-action {
            display: flex;
          }
          background: var(--el-color-primary-light-10);
          border-radius: 0px 2px 2px 0px;
        }
      }
    }
  }
}

.tinymce-editor {
  height: 100%;
  width: 100%;
  position: relative;

  &.show-reference {
    :deep(.tox-tinymce) {
      .tox-sidebar-wrap {
        margin-bottom: v-bind(referenceHeight);
      }
    }
  }

  &.show-sidebar {
    :deep(.tox-statusbar) {
      display: flex !important;
    }

    :deep(.tox-sidebar-wrap) {
      margin-right: 240px;
    }
    .title-input,
    :deep(.ai-card) {
      margin: 0 24px;
      width: calc(100% - 48px - 240px);
    }

    .transparent-content {
      right: 240px;
    }
  }
}

.transparent-content {
  position: absolute;
  background: transparent;
  top: 77px;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 1;
}

.action-bar {
  position: absolute;
  top: 8px;
  right: 48px;
  z-index: 999;
  .el-button + .el-button {
    margin-left: 8px;
  }

  .svg-icon {
    margin-right: 4px;
  }
}

.title-input {
  position: absolute;
  top: 47px;
  height: 64px;
  z-index: 1;
  :deep(.el-input__wrapper) {
    box-shadow: inset 0px -1px 0px 0px #ebedf0;
    padding: 0;
    font-size: 16px;
  }
  :deep(.el-input__inner) {
    --el-input-inner-height: 64px;
    font-weight: bold;
    font-size: 28px;
  }
  width: 75%;
  margin: 0 12.5%;
}

.icon-fold {
  position: absolute;
  right: 16px;
  top: 66px;
  height: 32px;
  width: 32px;
  cursor: pointer;
  background: #fff;
  z-index: 1;
}

:deep(.el-button.is-link) {
  color: #939cab;
  &:hover {
    color: var(--el-color-primary);
    opacity: 1;
  }
  &.is-disabled:hover {
    color: #939cab;
  }
}
</style>
<style lang="less">
.tox-tinymce {
  width: 100%;
  height: 100% !important;
  border: none !important;
  border-radius: 0;

  .tox-toolbar__primary {
    max-width: calc(100% - 240px);
  }

  .tox-sidebar-wrap {
    margin-top: 64px;
    margin-bottom: 78px;
  }
}

.tox-tinymce-aux {
  z-index: 9999 !important;
  pointer-events: auto;
}

.tox-editor-container {
  position: relative;
}

.tox-statusbar {
  display: none !important;
  position: absolute !important;
  left: calc(100% - 231px);
  bottom: 6px;
  border-top: 0 !important;
  z-index: 1;
}

.tox-tbtn--bespoke {
  width: 110px !important;
}
</style>
