<script setup lang="ts">
import { computed, nextTick, ref } from "vue";
import { vOnClickOutside } from "@vueuse/components";
import {
  type OnClickOutsideOptions,
  useMagicKeys,
  whenever,
  onKeyStroke,
} from "@vueuse/core";
import { ElMessage } from "element-plus";
import { storeToRefs } from "pinia";
import TurndownService from "turndown";
import { pendingXHRMap } from "@/api/interceptors/cancel";
import i18n from "@/locales";
import { useCopilotStore } from "@/stores";
import {
  Typewriter,
  SSE,
  checkIsJSON,
  clearLoginInfo,
  mdNoBtn,
  onCopyDom,
} from "@/utils";
import { chatService } from "@/services";
import tinymce from "tinymce/tinymce";

const props = defineProps<{
  sidebarLoading: boolean;
  posInfo: {
    left: "0px";
    top?: string;
    bottom?: string;
  };
  ignoreRefs: any[];
  isSelection: boolean;
  sidebarTool: string;
  sidebarType: string;
}>();

const emit = defineEmits([
  "update:sidebarLoading",
  "update:sidebarTool",
  "update:sidebarType",
  "onCloseSidebarResult",
  "openSiderbarResult",
  "closeDialog",
  "referenceScrollTop",
]);

const turndownService = new TurndownService();

const copilotStore = useCopilotStore();
const { currentWriting, addReferenceLoading, sendLoading } = storeToRefs(copilotStore);

const isZhCn = computed(() => i18n.global.locale.value === "zhCn");

const aiCardShake = ref(false);
// const sendLoading = ref(false);
const textareaDisabled = ref(false);

const inputType = ref("");

const inputTypeMap:any = {
  discover: "find_article",
  brainstorm: "brainstorming",
  generate: "generate_article",
  header: "title_generate",
  introduction: "introduction_generate",
};

const scrollRef = ref();
const innerRef = ref();
const scrollDown = () => {
  scrollRef.value?.setScrollTop(innerRef.value!.clientHeight);
};

const tool = ref("");

const textarea = ref("");


const answerList = ref<
  {
    htmlInfo: string;
    mdAnswer: string;
  }[]
>([
  {
    htmlInfo: "",
    mdAnswer: "",
  },
]);

const currentAnswerIndex = ref(0);

const htmlInfo = computed(
  () => answerList.value?.[currentAnswerIndex.value]?.htmlInfo || ""
);

const mdAnswer = computed(
  () => answerList.value?.[currentAnswerIndex.value]?.mdAnswer || ""
);

const dropdownRef1 = ref();
const dropdownRef2 = ref();
const dropdownRef3 = ref();
const dropdownRef4 = ref();
const dropdownRef5 = ref();
const selectRef = ref();
// 点击ai弹框外部关闭ai弹框
const onClickOutsideHandler: [(evt: any) => void, OnClickOutsideOptions] = [
  (ev: any) => {
    closeModal();
  },
  {
    ignore: [
      dropdownRef1,
      dropdownRef2,
      dropdownRef3,
      dropdownRef4,
      dropdownRef5,
      selectRef,
    ].concat(props.ignoreRefs),
  },
];

const closeModal = async (type?: string) => {
  if (htmlInfo.value === "" && !(sendLoading.value || props.sidebarLoading)) {
    emit("closeDialog");
    nextTick(() => {
      tinymce.activeEditor?.focus();
    });
  } else {
    // 存在回答时点击外部动画效果
    aiCardShake.value = true;
    setTimeout(() => {
      aiCardShake.value = false;
    }, 1000);
  }
};

const source = ref();
const typewriter = ref();
// 第一次调起弹窗流式接口的请求参数
const sseLastParams = ref();

const handleStop = () => {
  if (source.value) {
    if (source.value.readyState !== source.value.CLOSED) {
      source.value.close();
    }
    source.value = false;
    sendLoading.value = false;
    emit("update:sidebarLoading", false);
    if (
      ["", "generate_article", "introduction_generate"].includes(tool.value) &&
      htmlInfo.value === ""
    ) {
      textareaDisabled.value = false;
    }
    typewriter.value?.done();
    setTimeout(() => scrollDown());
  } else {
    // 非流式取消请求
    const noStreamPostCancel = pendingXHRMap.get(
      JSON.stringify({
        duplicatedKey: "postchat_svr/writing_with_ai_no_stream",
      })
    );
    noStreamPostCancel && noStreamPostCancel();
    emit("onCloseSidebarResult");
  }
};

const textareaRef = ref();
const placeholderI18n = computed(() => {
  if (
    ["header", "introduction", "brainstorm", "discover", "generate"].includes(
      inputType.value
    )
  ) {
    return `aiPlaceholder.${inputType.value}`;
  } else {
    return "aiPlaceholder.default";
  }
});

const handleKeyCode = (e: any) => {
  if (e.keyCode === 13) {
    if (e.ctrlKey || e.metaKey) {
      // ctrl/meta+enter实现光标位置换行
      const inputEl = textareaRef.value.ref;
      const startPos = inputEl.selectionStart;
      const endPos = inputEl.selectionEnd;
      const oldValue = textarea.value;
      const newValue = "\n";
      textarea.value =
        oldValue.substring(0, startPos) +
        newValue +
        oldValue.substring(endPos, oldValue.length);
      // 将光标设置回换行后的位置
      nextTick(() => {
        inputEl.setSelectionRange(endPos + 1, endPos + 1);
        inputEl.focus();
      });
    } else {
      e.returnValue = false;
      handleAsk();
    }
  }
};

const lenMin = (text: string) => {
  let flag = true;
  if (flag && text.length >= 2000) {
    ElMessage.warning(i18n.global.t("copilot.maxLength"));
    flag = false;
  } else {
    return;
  }
};

const handleAsk = async () => {
  if (textarea.value.replace(/[\n\t\r]/g, "") === "") {
    ElMessage.warning(i18n.global.t("copilot.pleaseInput"));
    return;
  } else if (sendLoading.value || props.sidebarLoading) {
    ElMessage.warning(i18n.global.t("copilot.waiting"));
    return;
  }
  textareaDisabled.value = true;
  // 头脑风暴、发现文献打开侧边栏
  if (["brainstorm", "discover", "header"].includes(inputType.value)) {
    emit("openSiderbarResult", "noStream", inputType.value);
  } else {
    handleStream();
  }
};

const outputLang = ref("Auto");

const handleStream = (type?: string, adjustTool?: string) => {
  let quote_text = "";
  let content = "";
  const selectionContent = tinymce.activeEditor?.selection.getContent();
  if (type === "keepWriting") {
    quote_text = mdAnswer.value;
    content = "";
  } else if (type === "again" || type === "adjust") {
    if (type === "adjust") {
      quote_text = mdAnswer.value;
      content = "";
    }
    currentAnswerIndex.value = answerList.value.length;
    answerList.value.push({ htmlInfo: "", mdAnswer: "" });
  } else {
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

    quote_text = turndownService.turndown(filterImgHtml);
    content = ["", "generate_article", "introduction_generate"].includes(
      tool.value
    )
      ? textarea.value
      : "";
  }

  let tools = ["native_ask"];
  if (adjustTool) {
    tools = [adjustTool];
  } else if (type === "keepWriting") {
    tools = ["keep_writing"];
  } else if (tool.value) {
    tools = [tool.value];
  }
  let params: {
    user_id: number;
    writing_id: number;
    human_message?: {
      role: string;
      content: string;
    };
    quote_text?: string;
    tools: string[];
  } =
    type === "again"
      ? sseLastParams.value
      : {
          user_id: copilotStore.user_info?.user_id,
          writing_id: currentWriting.value?.writing_id,
          human_message: {
            role: "human",
            content,
          },
          quote_text,
          tools,
          writing_language: outputLang.value,
        };
  let answer = type === "keepWriting" ? mdAnswer.value : "";
  sendLoading.value = true;
  if (["generate_article", "introduction_generate"].includes(tool.value)) {
    emit("update:sidebarLoading", true);
    emit("update:sidebarTool", tool.value);
    emit("update:sidebarType", inputType.value);
  }
  if (type !== "again" && type !== "adjust") {
    sseLastParams.value = params;
  }

  source.value = new SSE(
    import.meta.env.VITE_URL_GENPILOT_BACKEND + "/chat_svr/writing_with_ai",
    {
      headers: {
        "Content-Type": "application/json",
        "Accept-Language": isZhCn.value ? "zh" : "en",
        "X-Access-Token": localStorage.getItem("cld:token") || "",
        "copilot-user-id": copilotStore.user_info?.user_id || 0,
      },
      payload: JSON.stringify(params),
    }
  );
  typewriter.value = new Typewriter((str: string) => {
    answer += str || "";
    updateAnswer(answer);
    scrollDown();
  });
  source.value.addEventListener("message", async function (e: any) {
    console.log("流式", e);
    if (e && e.data && checkIsJSON(e.data)) {
      let payload = JSON.parse(e.data);
      console.log("payload", payload);
      const isStop = payload?.stream_status?.startsWith("stop");
      typewriter.value.add(payload.ai_message?.content ?? "");
      if (isStop) {
        if (
          ["generate_article", "introduction_generate"].includes(tool.value)
        ) {
          emit(
            "openSiderbarResult",
            "stream",
            "referencePapers",
            payload.ai_message?.documents || []
          );
          docHashList.value = payload.ai_message?.references_doc_hash || [];
        }
        // 报错提示，超过200000用warning
        if (payload.ret !== 0) {
          if (payload.msg) {
            ElMessage({
              message: payload.msg,
              duration: 5000,
              type: payload.ret > 200000 ? "warning" : "error",
            });
          }
          if (payload.ai_message === null) {
            handleError();
            return;
          }
        }
        sendLoading.value = false;
        emit("update:sidebarLoading", false);
        typewriter.value.done();
        setTimeout(() => scrollDown());
      }
    } else {
      const response = e.source.xhr.response;
      console.log("response", response);
      if (response && checkIsJSON(response)) {
        const responseJSON = JSON.parse(response);
        console.log("responseJSON", responseJSON);
        if (responseJSON.code == 401) {
          clearLoginInfo();
          return;
        } else if (responseJSON.ret > 200000) {
          handleError();
          ElMessage.warning(responseJSON.msg);
          return;
        } else if (responseJSON.ret !== 0) {
          handleError();
          ElMessage.error(responseJSON.msg);
          return;
        }
      }
      handleError();
    }
  });
  source.value.addEventListener("readystatechange", function (e: any) {
    if (e.readyState === 1) {
      typewriter.value.start();
    }
  });
  source.value.stream();
};

const handleError = () => {
  sendLoading.value = false;
  emit("update:sidebarLoading", false);
};

// 更新消息回答
const updateAnswer = (answer: string) => {
  let renderHtml = mdNoBtn.render(answer);
  if (answerList.value[currentAnswerIndex.value]) {
    answerList.value[currentAnswerIndex.value].mdAnswer = answer;
    if (renderHtml) {
      answerList.value[currentAnswerIndex.value].htmlInfo = renderHtml;
    }
  }
};

const clearModal = () => {
  answerList.value = [
    {
      htmlInfo: "",
      mdAnswer: "",
    },
  ];
  currentAnswerIndex.value = 0;
  textarea.value = "";
  textareaDisabled.value = false;
  inputType.value = "";
  tool.value = "";
  nextTick(() => textareaRef.value?.focus());
};

const showFooterAction = computed(
  () => !(sendLoading.value || props.sidebarLoading) && htmlInfo.value
);

const onPopoverClick = (text: string, currentTool: string) => {
  textarea.value = text;
  tool.value = currentTool;
  inputType.value = "";
  handleAsk();
};

const changeInputType = (type: string) => {
  inputType.value = type;
  tool.value = inputTypeMap[type];
  nextTick(() => textareaRef.value?.resizeTextarea());
  setTimeout(() => {
    textareaRef.value?.focus();
  }, 300);
};

const onAdjustClick = (tool: string) => {
  sendLoading.value = true;
  handleStream("adjust", tool);
};

const handleAskAgain = () => {
  sendLoading.value = true;
  handleStream("again");
};

const keepWriting = () => {
  handleStream("keepWriting");
};

const onDiscardAnswer = () => {
  answerList.value = [
    {
      htmlInfo: "",
      mdAnswer: "",
    },
  ];
  currentAnswerIndex.value = 0;
  textareaDisabled.value = false;
  nextTick(() => {
    textareaRef.value?.focus();
  });
};

const onDiscard = () => {
  answerList.value = [
    {
      htmlInfo: "",
      mdAnswer: "",
    },
  ];
  textareaDisabled.value = false;
  closeModal();
};

const onCopyAnswer = () => {
  const dom = innerRef.value;
  onCopyDom(dom);
  answerList.value = [
    {
      htmlInfo: "",
      mdAnswer: "",
    },
  ];
  currentAnswerIndex.value = 0;
  closeModal();
};

const docHashList = ref<string[]>([]);
const onInsert = async () => {
  const htmlString = htmlInfo.value;
  if (!htmlString) return;
  if (props.isSelection) {
    // 插入 HTML 内容到选中的文本位置, 需要先删除选中内容，再插入，直接替换回车时tinymce报错
    tinymce.activeEditor?.selection.setContent("", { format: "text" });
    tinymce.activeEditor?.insertContent(htmlString);
  } else {
    // 插入 HTML 内容到当前光标位置
    tinymce.activeEditor?.insertContent(htmlString);
  }
  emit("closeDialog");
  // 生成内容插入参考文献
  if (
    ["generate_article", "introduction_generate"].includes(tool.value) &&
    docHashList.value?.length
  ) {
    try {
      addReferenceLoading.value = true;
      const res = await chatService.writingReferenceOperate({
        writing_id: currentWriting.value?.writing_id as number,
        operate: 2,
        doc_hash: docHashList.value,
      });
      if (res.ret === 0) {
        if (!currentWriting.value?.references?.length) {
          currentWriting.value!.references = res.data_reference_info;
        } else {
          currentWriting.value.references =
            currentWriting.value?.references?.concat(res.data_reference_info);
        }
        nextTick(() => emit("referenceScrollTop"));
      } else {
        ElMessage.error(res.msg);
      }
    } finally {
      addReferenceLoading.value = false;
    }
  }
  closeModal();
};

const sendDisabled = computed(() => {
  return textarea.value === "" || sendLoading.value || props.sidebarLoading;
});

onKeyStroke(
  "Escape",
  () => {
    if (sendLoading.value || props.sidebarLoading) {
      handleStop();
    } else if (htmlInfo.value) {
      onDiscard();
    } else {
      closeModal();
    }
  },
  { target: document }
);

// ALT+I 快速插入
const { alt_i } = useMagicKeys({ passive: false });

whenever(alt_i, () => onInsert());

defineExpose({
  changeInputType,
  closeModal,
  clearModal,
  handleStop,
  outputLang,
  inputType,
  textareaRef,
  textarea,
  tool,
  textareaDisabled,
});
</script>
<template>
  <el-card
    :class="[
      'ai-card',
      { 'shake-horizontal': aiCardShake },
      { 'ai-rotate': sendLoading || sidebarLoading },
    ]"
    :style="posInfo"
    v-on-click-outside="onClickOutsideHandler"
  >
    <div :class="['input-panel', { disabled: textareaDisabled }]">
      <div class="textarea-left">
        <svg-icon :size="16" class="icon-ai" icon="copilot-ai-pen"></svg-icon>
        <span v-if="inputType" class="input-type">
          {{ $t("copilot." + inputType) }} &nbsp;|
        </span>
      </div>
      <div class="textarea-disabled" v-if="textareaDisabled">
        <div class="text-overflow-hide" :title="textarea">
          {{ textarea }}
        </div>
        <div class="action" v-if="sendLoading || sidebarLoading">
          <div class="dot">
            <span id="dot"></span>
          </div>
          <el-button link @click="handleStop"
            ><svg-icon :size="16" icon="copilot-stop" />{{
              $t("copilot.stop")
            }}</el-button
          >
        </div>
      </div>
      <div class="textarea-content" v-else>
        <el-input
          ref="textareaRef"
          type="textarea"
          resize="none"
          :autosize="{ minRows: 1, maxRows: 8 }"
          @keydown="handleKeyCode($event)"
          @input="lenMin"
          v-model="textarea"
          maxlength="2000"
          :placeholder="$t(`copilot.${placeholderI18n}`)"
        >
        </el-input>
      </div>
    </div>
    <el-scrollbar max-height="15vh" ref="scrollRef">
      <div ref="innerRef">
        <div class="html-info" v-if="htmlInfo" v-html="htmlInfo"></div>
        <div class="circle-close" @click="clearModal" v-if="!sendLoading">
          <svg-icon icon="copilot-close"></svg-icon>
        </div>
      </div>
    </el-scrollbar>
    <div class="card-footer">
      <div class="answer-pagination select-none" v-if="showFooterAction">
        <el-button
          link
          @click="currentAnswerIndex--"
          :disabled="currentAnswerIndex === 0"
          ><svg-icon :size="16" class="rotate-180 !mr-0" icon="copilot-chevron-right"></svg-icon></el-button>
        <span>{{ currentAnswerIndex + 1 }}/{{ answerList.length }}</span>
        <el-button
          link
          @click="currentAnswerIndex++"
          :disabled="currentAnswerIndex === answerList.length - 1"
          ><svg-icon class="!mr-0" :size="16" icon="copilot-chevron-right"></svg-icon></el-button>
      </div>
      <div class="dropdown" v-else>
        <el-dropdown
          trigger="click"
          :popper-options="{
            modifiers: [
              { name: 'offset', options: { offset: [isZhCn ? 17 : 24, 20] } },
            ],
          }"
          :hide-on-click="false"
          max-height="40vh"
          popper-class="input-dropdown"
          :disabled="
            textareaDisabled || tinymce.activeEditor?.getContent() === ''
          "
        >
          <span class="el-dropdown-link">
            {{ $t("copilot.contentEdit") }}
          </span>
          <template #dropdown>
            <el-dropdown-menu ref="dropdownRef1">
              <!-- <template v-if="valueHtml !== '<p><br></p>'"> -->
              <template v-if="!isSelection">
                <el-dropdown-item disabled>
                  {{ $t("copilot.fromPape") }}
                </el-dropdown-item>
                <el-dropdown-item
                  @click="
                    onPopoverClick(
                      $t('copilot.continueWriting'),
                      'keep_writing'
                    )
                  "
                >
                  <svg-icon :size="16" icon="copilot-edit-line"></svg-icon
                  >{{ $t("copilot.continueWriting") }}
                </el-dropdown-item>

                <el-dropdown-item
                  @click="onPopoverClick($t('copilot.summarize'), 'summarize')"
                >
                  <svg-icon :size="16" icon="copilot-summary"></svg-icon
                  >{{ $t("copilot.summarize") }}
                </el-dropdown-item>
                <el-dropdown-item
                  @click="onPopoverClick($t('copilot.translate'), 'translate')"
                >
                  <svg-icon :size="16" icon="copilot-translation"></svg-icon
                  >{{ $t("copilot.translate") }}
                </el-dropdown-item>
              </template>
              <el-dropdown-item disabled>
                {{
                  $t(isSelection ? "copilot.fromSelection" : "copilot.editPage")
                }}
              </el-dropdown-item>
              <el-dropdown-item
                @click="onPopoverClick($t('copilot.improveWriting'), 'improve')"
                ><svg-icon :size="16" icon="copilot-edit"></svg-icon
                >{{ $t("copilot.improveWriting") }}
              </el-dropdown-item>
              <el-dropdown-item
                @click="onPopoverClick($t('copilot.fixText'), 'modify')"
                ><svg-icon :size="16" icon="copilot-letter"></svg-icon
                >{{ $t("copilot.fixText") }}</el-dropdown-item
              >
              <el-dropdown-item>
                <el-dropdown placement="right-start" trigger="click">
                  <div class="content">
                    <div class="content-left">
                      <svg-icon :size="16" icon="copilot-swap"></svg-icon
                      >{{ $t("copilot.changeTone") }}
                    </div>
                    <el-icon class="arrow-right"><ArrowRight /> </el-icon>
                  </div>
                  <template #dropdown>
                    <el-dropdown-menu
                      :append-to-body="false"
                      ref="dropdownRef2"
                    >
                      <el-dropdown-item
                        @click="
                          onPopoverClick(
                            $t('copilot.changeTone') + $t('copilot.shorter'),
                            'length_concise'
                          )
                        "
                        >{{ $t("copilot.shorter") }}</el-dropdown-item
                      >

                      <el-dropdown-item
                        @click="
                          onPopoverClick(
                            $t('copilot.changeTone') + $t('copilot.longer'),
                            'length_rich'
                          )
                        "
                        >{{ $t("copilot.longer") }}</el-dropdown-item
                      >
                      <el-dropdown-item
                        @click="
                          onPopoverClick(
                            $t('copilot.changeTone') +
                              $t('copilot.professional'),
                            'style_professional'
                          )
                        "
                        >{{ $t("copilot.professional") }}</el-dropdown-item
                      >
                      <el-dropdown-item
                        @click="
                          onPopoverClick(
                            $t('copilot.changeTone') + $t('copilot.scientific'),
                            'style_academic'
                          )
                        "
                        >{{ $t("copilot.scientific") }}</el-dropdown-item
                      >
                    </el-dropdown-menu>
                  </template>
                </el-dropdown>
              </el-dropdown-item>
              <!-- 选中文字 -->
              <template v-if="isSelection">
                <el-dropdown-item disabled>
                  {{ $t("copilot.editSelection") }}
                </el-dropdown-item>
                <el-dropdown-item
                  @click="
                    onPopoverClick(
                      $t('copilot.continueWriting'),
                      'keep_writing'
                    )
                  "
                  ><svg-icon :size="16" icon="copilot-edit-line"></svg-icon
                  >{{ $t("copilot.continueWriting") }}</el-dropdown-item
                >
                <el-dropdown-item
                  @click="onPopoverClick($t('copilot.summarize'), 'summarize')"
                  ><svg-icon :size="16" icon="copilot-summary"></svg-icon
                  >{{ $t("copilot.summarize") }}</el-dropdown-item
                >
                <el-dropdown-item
                  @click="onPopoverClick($t('copilot.translate'), 'translate')"
                >
                  <svg-icon :size="16" icon="copilot-translation"></svg-icon
                  >{{ $t("copilot.translate") }}
                </el-dropdown-item>
              </template>
              <!-- </template> -->
            </el-dropdown-menu>
          </template>
        </el-dropdown>
        <el-dropdown
          trigger="click"
          :popper-options="{
            modifiers: [
              { name: 'offset', options: { offset: [isZhCn ? 22 : 48, 20] } },
            ],
          }"
          max-height="40vh"
          popper-class="input-dropdown"
          :disabled="textareaDisabled"
        >
          <span class="el-dropdown-link">{{ $t("copilot.assisting") }}</span>
          <template #dropdown>
            <el-dropdown-menu ref="dropdownRef3">
              <el-dropdown-item @click="changeInputType('brainstorm')"
                ><svg-icon :size="16" icon="copilot-precise"></svg-icon
                >{{ $t("copilot.brainstorm") }}</el-dropdown-item
              >
              <!-- <el-dropdown-item @click="changeInputType('discover')"
                ><svg-icon :size="16" icon="copilot-doc-find"></svg-icon
                >{{ $t("copilot.discover") }}</el-dropdown-item
              > -->
              <el-dropdown-item @click="changeInputType('generate')"
                ><svg-icon :size="16" icon="copilot-circle-success"></svg-icon
                >{{ $t("copilot.generate") }}</el-dropdown-item
              >
              <el-dropdown-item @click="changeInputType('header')"
                ><svg-icon :size="16" icon="copilot-header"></svg-icon
                >{{ $t("copilot.header") }}</el-dropdown-item
              >
              <el-dropdown-item @click="changeInputType('introduction')"
                ><svg-icon :size="16" icon="copilot-frontier"></svg-icon
                >{{ $t("copilot.introduction") }}</el-dropdown-item
              >
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
      <el-scrollbar>
        <div class="card-footer-action">
          <template v-if="showFooterAction">
            <el-dropdown
              v-if="!['generate', 'introduction'].includes(inputType)"
              trigger="click"
              max-height="40vh"
              popper-class="input-dropdown"
              :popper-options="{
                modifiers: [
                  {
                    name: 'offset',
                    options: { offset: [isZhCn ? 25 : 60, 17] },
                  },
                ],
              }"
              :hide-on-click="false"
            >
              <el-button link>
                <svg-icon icon="copilot-hourglass" :size="16"></svg-icon>
                {{ $t("copilot.adjust") }}
              </el-button>
              <template #dropdown>
                <el-dropdown-menu ref="dropdownRef4">
                  <el-dropdown-item @click="onAdjustClick('improve')"
                    ><svg-icon :size="16" icon="copilot-edit"></svg-icon
                    >{{ $t("copilot.improveWriting") }}
                  </el-dropdown-item>
                  <el-dropdown-item @click="onAdjustClick('modify')"
                    ><svg-icon :size="16" icon="copilot-letter"></svg-icon
                    >{{ $t("copilot.fixText") }}</el-dropdown-item
                  >
                  <el-dropdown-item>
                    <el-dropdown placement="right-start" trigger="click">
                      <div class="content">
                        <div class="content-left">
                          <svg-icon :size="16" icon="copilot-swap"></svg-icon
                          >{{ $t("copilot.changeTone") }}
                        </div>
                        <el-icon class="arrow-right"><ArrowRight /> </el-icon>
                      </div>
                      <template #dropdown>
                        <el-dropdown-menu
                          :append-to-body="false"
                          ref="dropdownRef5"
                        >
                          <el-dropdown-item
                            @click="onAdjustClick('length_concise')"
                            >{{ $t("copilot.shorter") }}</el-dropdown-item
                          >

                          <el-dropdown-item
                            @click="onAdjustClick('length_rich')"
                            >{{ $t("copilot.longer") }}</el-dropdown-item
                          >
                          <el-dropdown-item
                            @click="onAdjustClick('style_professional')"
                            >{{ $t("copilot.professional") }}</el-dropdown-item
                          >
                          <el-dropdown-item
                            @click="onAdjustClick('style_academic')"
                            >{{ $t("copilot.scientific") }}</el-dropdown-item
                          >
                        </el-dropdown-menu>
                      </template>
                    </el-dropdown>
                  </el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
            <el-button link @click="handleAskAgain"
              ><svg-icon :size="16" icon="copilot-refresh" />{{
                $t("copilot.tryAgain")
              }}</el-button
            >
            <el-button v-if="tool !== 'translate'" link @click="keepWriting"
              ><svg-icon :size="16" icon="copilot-edit-line" />{{
                $t("copilot.continueWriting")
              }}</el-button
            >
            <el-button link @click="onDiscardAnswer"
              ><svg-icon :size="16" icon="copilot-delete" />{{
                $t("copilot.discard")
              }}</el-button
            >
            <el-button @click="onCopyAnswer">
              {{ $t("copilot.copy") }}</el-button
            >
            <el-button type="primary" @click="onInsert"
              ><svg-icon :size="16" icon="copilot-check"></svg-icon
              >{{
                $t(isSelection ? "copilot.replace" : "copilot.done")
              }}</el-button
            >
          </template>
          <template v-else>
            <div class="output-lang">
              <span class="label">{{ $t("copilot.outputLang") }}</span>
              <el-select v-model="outputLang" :disabled="textareaDisabled">
                <div ref="selectRef">
                  <el-option
                    :label="$t('copilot.auto')"
                    value="Auto"
                  ></el-option>
                  <el-option
                    :label="$t('copilot.English')"
                    value="English"
                  ></el-option>
                  <el-option
                    :label="$t('copilot.Chinese')"
                    value="Chinese"
                  ></el-option>
                </div>
              </el-select>
            </div>
            <el-button
              v-if="['header', 'introduction'].includes(inputType)"
              @click="textarea = $t('copilot.aiPlaceholder.' + inputType)"
              >{{ $t("copilot.fillExample") }}</el-button
            >
            <el-button
              type="primary"
              :disabled="sendDisabled"
              @click="() => handleAsk()"
              ><svg-icon icon="copilot-card-plane"></svg-icon
              >{{ $t("copilot.send") }}</el-button
            >
          </template>
        </div>
      </el-scrollbar>
    </div>
  </el-card>
</template>
<style scoped lang="less">
.ai-card {
  transition: none;
  position: absolute;
  margin: 0 12.5%;
  width: 75%;
  height: fit-content;
  border: 2px solid transparent;
  background-clip: padding-box, border-box;
  background-origin: padding-box, border-box;
  background-image: linear-gradient(
      to right,
      rgb(255, 255, 255),
      rgb(255, 255, 255)
    ),
    radial-gradient(
      circle at 0px 5%,
      #fe9ff3 0%,
      #aa9bff 34%,
      #94f3ff 66%,
      #3499ff 100%
    );
  border-radius: 4px;
  :deep(.el-card__body) {
    background: #fbfcfc;
    padding: 0;
  }

  :deep(.el-textarea__inner) {
    box-shadow: none;
    background: #fbfcfc;
    padding: 0;
    line-height: 22px;
    padding: 6px 0;
  }

  .input-panel {
    position: relative;
    padding: 16px;
    display: flex;
    align-items: center;

    &.disabled {
      padding: 16px 0 12px;
      border-bottom: 1px solid #ebedf0;
      margin: 0 16px;
    }

    // &.disabled .icon-ai {
    //   top: 18px;
    // }

    .textarea-left {
      flex-shrink: 0;
      display: flex;
      align-items: center;
      .icon-ai {
        margin-bottom: 3px;
      }
      .input-type {
        color: #bec4cd;
        white-space: nowrap;
        padding-left: 8px;
        font-size: 14px;
        line-height: 22px;
      }
    }

    .textarea-disabled {
      padding-left: 12px;
      line-height: 22px;
      flex: 1;
      width: 0;

      // color: #bec4cd;
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      .dot {
        width: 28px;
        display: flex;
        align-items: center;
      }
      .action {
        width: fit-content;
        display: flex;
        flex-wrap: nowrap;
        margin-right: 16px;
        .el-button {
          padding: 0;
        }
        .svg-icon {
          margin: 0 4px;
        }
      }
      //
    }
    // .icon-ai {
    //   position: absolute;
    //   top: 23px;
    //   z-index: 1;
    // }
    // .icon-send {
    //   position: absolute;
    //   bottom: 16px;
    //   right: 16px;
    // }

    .textarea-content {
      display: flex;
      align-items: center;
      padding-left: 12px;
      flex: 1;
      // padding-right: 12px;

      // .input-type {
      //   color: #bec4cd;
      //   white-space: nowrap;
      //   padding-left: 8px;
      //   font-size: 14px;
      // }
    }
  }

  .html-info {
    margin: 0 16px 16px;
    line-height: 1.5;
  }

  .circle-close {
    color: #fff;
    background: #939cab;
    position: absolute;
    right: 16px;
    bottom: 16px;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    font-size: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }

  .card-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    // justify-content: flex-end;
    background: #f3f5f7;
    height: 48px;
    padding: 0 16px;

    @media (max-width: 700px) {
      outline: red;
      :deep(.el-button.is-link) {
        width: 20px;
      }
    }

    .answer-pagination {
      display: flex;
      align-items: center;
      flex-shrink: 0;
      color: #939cab;
    }

    .dropdown {
      flex-shrink: 0;
      display: flex;
      margin-right: 16px;
    }

    .el-dropdown:not(.is-disabled) {
      cursor: pointer;
      font-weight: 400;
      &:hover,
      [aria-expanded="true"] {
        font-weight: 500;
        color: var(--el-color-primary);
      }
    }

    .el-dropdown + .el-dropdown {
      margin-left: 32px;
    }
    .svg-icon {
      margin-right: 4px;
    }

    &-action {
      display: flex;
      align-items: center;
      height: 48px;
      .output-lang {
        flex-shrink: 0;
        .label {
          color: #939cab;
        }
        .el-select {
          width: 100px;
        }
      }

      .el-button {
        margin-left: 8px;

        &.is-link {
          font-size: 14px;
        }

        &.is-disabled {
          color: #fff;
          background: linear-gradient(135deg, #ebedf0 0%, #bec4cd 100%);
        }
      }
    }
  }
}

.shake-horizontal {
  -webkit-animation: ai-shake 0.8s cubic-bezier(0.455, 0.03, 0.515, 0.955) both;
  animation: ai-shake 0.8s cubic-bezier(0.455, 0.03, 0.515, 0.955) both;
}

.ai-rotate {
  -webkit-animation: 3s linear 0s infinite normal none running ai-rotate;
  animation: 3s linear 0s infinite normal none running ai-rotate;
}

/**
 * ----------------------------------------
 * animation ai-shake
 * ----------------------------------------
 */
@-webkit-keyframes ai-shake {
  10%,
  90% {
    transform: translate3d(-1px, 0 0);
  }

  20%,
  80% {
    transform: translate3d(2px, 0, 0);
  }

  30%,
  50%,
  70% {
    transform: translate3d(-4px, 0, 0);
  }

  40%,
  60% {
    transform: translate3d(4px, 0, 0);
  }
}

@keyframes ai-shake {
  10%,
  90% {
    transform: translate3d(-1px, 0 0);
  }

  20%,
  80% {
    transform: translate3d(2px, 0, 0);
  }

  30%,
  50%,
  70% {
    transform: translate3d(-4px, 0, 0);
  }

  40%,
  60% {
    transform: translate3d(4px, 0, 0);
  }
}

/**
 * ----------------------------------------
 * animation ai-rotate 
 * ----------------------------------------
 */

@-webkit-keyframes ai-rotate {
  0% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 0deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  5% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 18deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  10% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 36deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  15% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 54deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  20% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 72deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  25% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 90deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  30% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 108deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  35% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 126deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  40% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 144deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  45% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 162deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  50% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 180deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  55% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 198deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  60% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 216deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  65% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 234deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  70% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 252deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  75% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 270deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  80% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 288deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  85% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 306deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  90% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 324deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  95% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 342deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  100% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 360deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  35% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 126deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
}

@keyframes ai-rotate {
  0% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 0deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  5% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 18deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  10% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 36deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  15% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 54deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  20% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 72deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  25% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 90deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  30% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 108deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  35% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 126deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  40% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 144deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  45% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 162deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  50% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 180deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  55% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 198deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  60% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 216deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  65% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 234deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  70% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 252deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  75% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 270deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  80% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 288deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  85% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 306deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  90% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 324deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  95% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 342deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  100% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 360deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
  35% {
    background-image: linear-gradient(
        to right,
        rgb(255, 255, 255),
        rgb(255, 255, 255)
      ),
      conic-gradient(
        from 126deg,
        #3499ff -12deg,
        #94f3ff 44deg,
        #aa9bff 148deg,
        #fe9ff3 192deg,
        #fe9ff3 255deg,
        #aa9bff 316deg,
        #3499ff 348deg,
        #94f3ff 404deg
      );
  }
}
</style>
<style lang="less">
.input-dropdown {
  width: fit-content;
  .el-dropdown-menu {
    padding: 0;
  }
  .el-dropdown-menu__item {
    height: 36px;
    margin: 4px 8px 0;
    padding: 0 8px;
    font-size: 12px;
    &.is-disabled {
      border-bottom: 1px solid #ebedf0;
      padding: 0;
      margin: 5px 16px;
      cursor: default;
    }
    .svg-icon {
      margin-right: 4px;
    }
    .el-dropdown {
      font-size: 12px;
      width: 100%;
      .content {
        display: flex;
        align-items: center;
        justify-content: space-between;
        width: 100%;
        &-left {
          display: flex;
          align-items: center;
        }
      }
    }
  }
}

#dot {
  height: 2px;
  width: 2px;
  display: inline-block;
  border-radius: 2px;
  animation: dotting 2.4s infinite step-start;
}

@keyframes dotting {
  25% {
    box-shadow: 4px 0 0 #333;
  }

  50% {
    box-shadow: 4px 0 0 #333, 14px 0 0 #333;
  }

  75% {
    box-shadow: 4px 0 0 #333, 14px 0 0 #333, 24px 0 0 #333;
  }
}
</style>
