<template>
  <div class="summary_box" v-if="dialogVisible">
    <el-page-header
        :icon="ArrowLeft"
        :title="$t('library.my.list')"
        @back="dialogVisible = false">
      <template #content>
        <span class="title_tip" v-show="!use_library">{{$t('library.subscribed.summaryTips')}}</span>
      </template>
      <template #extra>
        <el-space>
          <el-button @click="()=>{
                isShowHistory = true;
                getSummaryList(2);
              }" v-if="!isShowHistory && props.use_library"
             :disabled="noData || !aiComplete"
          >{{$t('library.subscribed.summaryHistory')}}</el-button>
          <el-divider direction="horizontal" style="width: 1px;height: 32px;background: #EBEDF0;margin: 0 8px;" v-show="!isShowHistory && props.use_library"/>
<!--          <el-button @click="dialogVisible = false">{{
              $t("copilot.cancel")
            }}</el-button>-->
<!--          <el-button @click="getSummaryList()" v-show="!isShowHistory"
          >{{ $t('library.subscribed.reGenerate') }}</el-button
          >-->
          <el-button :disabled="noData || !aiComplete"
                     @click="copyPath(summaryData)"
          >{{ $t("copilot.copy") }}</el-button
          >
          <el-button :disabled="noData || !aiComplete"
                     @click="exportToWord"
          >{{ $t("copilot.export") }}</el-button
          >
          <apply-article ref="applyArticleRef" v-show="!isMobile"
                         v-bind="applyArticleProps"
                         :has-slot="true"
                         :doc-hashs="summaryData.map(item=>item.pmid)"
                         :visible="applyArticleVisible"
                         @update:visible="(data:any)=>{
                         applyArticleVisible = data;
                         applyLoading = data;
                       }"
          >
            <template v-slot:content_btn>
              <el-button type="primary"
                         :disabled="noData || !aiComplete"
                         :loading="applyLoading"
                         @click="applyArticleVisible = true"
              >
                {{$t('library.subscribed.relateArite')}}
              </el-button>
            </template>
          </apply-article>
        </el-space>
      </template>
    </el-page-header>

    <div class="main_content" @click="clickoutSideFun">
      <div :class="[
          'left_list',
          showSidebar && 'left_list_expand'
      ]" v-if="isShowHistory">
        <el-empty
            style="margin-top: 25vh"
            class="nodata"
            v-if="!loading && historyList.length === 0"
            :description="$t('copilot.noData')"
            :image-size="180"
            :image="noDataImg"
        />
        <div v-else v-show="showSidebar" class="list_box">
          <div class="list_top">
            <span>{{$t('library.subscribed.summaryHistory')}}</span>
          </div>
          <div class="list_main">
            <div v-for="(item,index) in historyList" :key="index"
                 :class="['list_item',curReviewInfo && (curReviewInfo?.review_id === item?.review_id) && 'list_item_active']"
                 @click="curReviewInfo = item"
            >
              <div>
                <span class="text">{{item?.data?.title}}</span>
                <span class="text_time">{{timestampToDateTime(item.data?.time)}}</span>
              </div>
              <span class="infinite-list-item_action">
              <svg-icon
                  icon="copilot-delete"
                  :size="16"
                  @click.stop="deleteRow(item)"
              ></svg-icon>
            </span>
            </div>
          </div>
        </div>
        <svg-icon
            icon="copilot-menu-unfold"
            :class="[
              { 'icon-collapse': showSidebar },
              { 'icon-fold rotate-180': !showSidebar },
              {'icon_span': true}
            ]"
            style="z-index: 23;"
            @click="showSidebar = !showSidebar"
            :size="16"
        ></svg-icon>
      </div>
      <div ref="speedRef" class="quote_text" v-loading="loading" @scroll="onScroll">
        <el-empty
            style="margin-top: 25vh"
            class="nodata"
            v-if="!loading && noData"
            :description="$t('copilot.noData')"
            :image-size="180"
            :image="noDataImg"
        />
        <div v-else>
          <div class="quote_text_title">
            {{curReviewInfo && curReviewInfo?.data?.title}}
          </div>
          <div v-html="htmlContent" class="content_main" ref="innerRef"></div>
        </div>
      </div>
    </div>
    <div class="re-answer" v-if="!aiComplete && !loading">
      <el-button @click="handleStopFun">
        <svg-icon icon="copilot-stop"></svg-icon>{{ $t("copilot.stopAnswer") }}
      </el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import {computed, onMounted, ref,h,watch,onUnmounted, inject} from "vue";
import {libraryServices} from "@/services";
import {ElDivider, ElMessage, ElMessageBox, ScrollbarInstance} from "element-plus";
import {getAssetsSrc,timestampToDateTime} from "@/utils";
import {sortList} from "@/views/literature/static-data/sort-list";
import i18n from "@/locales";
import {useCopilotStore, useLibraryStore} from "@/stores";
import {storeToRefs} from "pinia";
import {omit, isEmpty, cloneDeep} from "lodash";
import ApplyArticle from "@/views/literature/components/apply-article.vue";
import {Writing} from "@/types";
import {md5} from "js-md5";
import {useArticle} from "@/views/article/components/hooks/useArticle";
import {useRouter} from "vue-router";
import {creatSSE, handleData, handleStop} from "@/views/literature/config/generate-summary";
import * as htmlDocx from 'html-docx-js-typescript';
import noDataImg from "@/assets/img/copilot/nodata.svg";
import { ArrowLeft } from '@element-plus/icons-vue'
import LibraryDetails from "@/views/literature/components/library-details.vue";

// processContent 函数：合并HTML内容
const processContent = (existingHtml: string, newHtml: string): string => {
  return existingHtml + newHtml;
};

const spacer = h(ElDivider, { direction: 'vertical' })
const props = defineProps<{
  type:string,
  visible:boolean,
  curRow:any,
  searchOption?:any,
  selectList?:any[],
  use_library?:boolean,
  showHistory?: boolean
}>()
const loading = ref(false);
const applyLoading = ref(false);
const applyArticleVisible = ref(false);
const summaryData = ref<any[]>([]);
const isShowHistory = ref(props.showHistory)
const showSidebar = ref(true)

const libraryStore = useLibraryStore();
const {batchParams,curDataDb} = storeToRefs(libraryStore);
const htmlContent = ref('');
const aiComplete = ref(false);
const curReviewInfo = ref<any>({});
const historyList = ref<any>([]);
const option = ref(1);
//引用列表
const getSummaryList = async (op?: number,review_id?:string) => {
  speedRef.value.scrollTop = 0;
  try {
    handleStop();
    loading.value = true;
    let params:any = omit({...batchParams.value,...props.searchOption,...batchParams.value.searchOptions},
        ['cancel_list',"select_list",'page','page_num','page_size','pmids','searchOptions']);
    params.use_library = props.use_library;
    //use_library === false属于搜索生成综述
    if(props.use_library === false){
      params.use_library = false;
      params.doc_hash_list = props.selectList?.map((item:any)=>item.doc_hash);
      params.select_all = false;
      params.docdb_id = "";
      params.option = 1;
    }else {
      //文献库操作
      const {select_all,select_list,docdb_id} = batchParams.value;
      //"如果select_all为true，则doc_hash_list传反选的doc_hash列表"
      !select_all && (params.doc_hash_list = select_list.map((item:any)=>item.doc_hash));
      // params.docdb_name = curDataDb.value?.title;
      // params.use_library = true;
      //props.showHistory属于历史
      if(!isShowHistory.value){
        params.option = 1;
      }else {
        params.docdb_id = curDataDb.value?.md5 || docdb_id;
        params.option = op || 2;
        // params.option !== 2 && (params.review_id = curReviewInfo.value?.review_id);
        params.option !== 2 && (params.review_id =
            op === 3?review_id:
            curReviewInfo.value?.review_id);
      }
    }
    /*"用于综述操作",
         "option = 1 时: 生成综述",
         "     如果select_all为true，则doc_hash_list传反选的doc_hash列表",
         "     use_library为false时，docdb_id/query/is_pdf/has_abstract不传",
         "option = 2 时: 查看历史综述列表",
         "option = 3 时：删除历史综述中的某个综述, 只有=3时 review_id 有效",
         "option = 4 时：查询某个历史综述的详情"*/
    if(params.option === 1){
      params.title = `${i18n.global.t("library.subscribed.summaryTips")}-${Math.random().toString(36).substring(2, 15)}`;
      //请求摘要
      creatSSE('/chat_svr/docdb_article_review',
          params,
          (htmlValue:any)=>{
            htmlContent.value = filterHtml(htmlValue?.htmlInfo);
            htmlValue.url_doc_hash_map && (url_doc_hash_map.value = htmlValue.url_doc_hash_map);
            if(htmlValue.complete){
              aiComplete.value = true;
            }
            loading.value = false;
          },
          scrollDown,
      )
    }else {
      const res = await libraryServices.docdb_article_review(params);
      if(res.ret === 0) {
        switch (params.option) {
          case 2:
            historyList.value = res.data.res;
            (!curReviewInfo.value || isEmpty(curReviewInfo.value)) && (curReviewInfo.value = historyList.value[0]);
            break;
          case 3:
            ElMessage.success(i18n.global.t("library.subscribed.deleteSuccess"));
            getSummaryList(2);
            break;
          case 4:
            handleData(res.data.content, (htmlValue:any)=>{
              htmlContent.value = filterHtml(htmlValue?.htmlInfo);
              // scrollDown();
              aiComplete.value = true;
              loading.value = false;
            });
            url_doc_hash_map.value = JSON.parse(
                (res.data?.content && res.data?.content[0]) || '{}')?.url_doc_hash_map;
            // htmlContent.value = res.data.res.htmlInfo;
            aiComplete.value = true;
            break;
        }
        loading.value = false;
      }else {
        ElMessage.error(res.msg);
      }
    }
  }catch (e) {
    loading.value = false;
  }
}

const filterHtml = (htmlContent: string) => {
  //查找a标签 url为null的，为null,None的就改成span
  // 匹配所有a标签
  const regex = /<a[^>]*href=["']([^"']*)["'][^>]*>(.*?)<\/a>/gi;
  // 替换为span标签
  return  htmlContent.replace(regex, (match, href, content) => {
    console.log("a标签原链接：",match)
    // 定义无效的href值列表
    const invalidHrefs = ['null', 'None', '"None"', 'undefined', 'NaN'];
    // 如果href在无效列表中，替换为span
    if (invalidHrefs.includes(href) || !href) {
      return `<span>${content}</span>`;
    }
    // 否则保持原样
    return match;
  });
}
//监听curReviewInfo变化触发getSummaryList(4)
watch(curReviewInfo, (newVal) => {
  if (newVal && newVal.review_id) {
    getSummaryList(4);
  }
}, { immediate: true });
const noData = computed(()=>{
  return (htmlContent.value === '<p>Not Found</p>\n'
      || !htmlContent.value
      || htmlContent.value === '<p class="typing">Not Found</p>\n'
  ) && !loading.value;
})
const speedRef = ref<any>();
const innerRef = ref();
const scrollDown = () => {
  // if (autoScrollDownDisabled.value) return;
  // isProgrammaticScroll.value = true;
  // if(speedRef.value)
  //   speedRef.value.scrollTop = speedRef.value?.scrollHeight;

  if (autoScrollDownDisabled.value) return;
  isProgrammaticScroll.value = true;
  if(speedRef.value)
    speedRef.value.scrollTop = innerRef.value?.scrollHeight;
};
const isMounted = ref(false);
onMounted(()=>{
  isMounted.value = true;

  getSummaryList();
  speedRef.value?.addEventListener("click", handleLinkClick);
})
onUnmounted(() => {
  // 清除事件监听器
  innerRef.value?.removeEventListener("click", handleLinkClick);
  (window as any).onCopyClick = null;
});

const emit = defineEmits(["update:visible"]);
const dialogVisible = computed({
  get(){
    return props.visible;
  },
  set(value){
    emit("update:visible",value)
  }
})
const handleLinkClick = (event: any) => {
  if (event.target.tagName === "A") {
    const url = event.target.href;
    const doc_hash = url_doc_hash_map.value[url];
    if (doc_hash) {
      openLibraryDetails({
        doc_hash
      })
      event.preventDefault();
    }
  }
};

//打开文献详情
const {setCurLibraryInfo, setReadMap} = useLibraryStore();
const drawerVisible = ref(false);
const curLibraryInfo = ref();
const curActive_doc = ref({doc_hash:''});
const libraryApi:any = inject<{
  updateDrawerVisible:(data:any)=>void
}>("libraryFun");
const openLibraryDetails = async (row:any) => {
  curActive_doc.value = row;
  await getLibraryInfo(row.doc_hash as string);
  setCurLibraryInfo(curLibraryInfo.value);
  setReadMap(curLibraryInfo.value, 'replace');
  drawerVisible.value = true;
  libraryApi.updateDrawerVisible({ visible: true, data: curLibraryInfo.value });
}

const getLibraryInfo = async (doc_hash: string) =>{
  const res = await libraryServices.docdb_get_doc_detail({
    doc_hash: doc_hash as string
  })
  if(res.ret === 0){
    curLibraryInfo.value = res.data;
  }else {
    ElMessage.error(res.msg);
  }
}
const updateDrawerVisible = (val: any) => {
  curActive_doc.value = {doc_hash:''};
  const {visible,data} = val;
  if(data)
    curLibraryInfo.value = cloneDeep(data);
  drawerVisible.value = visible as boolean;
}
const clickoutSideFun = (event:any) => {
  const dropdowns = document.querySelectorAll('.reference-item');
  const isClickingDropdown = Array.from(dropdowns).some(dropdown =>
      dropdown.contains(event?.target)
  );
  if (!isClickingDropdown) {
    // 执行关闭逻辑
    drawerVisible.value = false;
  }

}
const copyPath = (data: any) => {
  // 创建输入框元素
  let oInput = document.createElement("textarea");
  // 将想要复制的值
  oInput.value = speedRef.value.innerText;
  // oInput.value = summaryData.value.map((item:any)=>removeHtmlTags(item.citation)).join("\n\n");
  // 页面底部追加输入框
  document.body.appendChild(oInput);
  // 选中输入框
  oInput.select();
  // 执行浏览器复制命令
  document.execCommand("Copy");
  // 弹出复制成功信息
  ElMessage.success(i18n.global.t("library.host.copySuccess"));
  // 复制后移除输入框
  oInput.remove();
};

function removeHtmlTags(str:string) {
  return str.replace(/<[^>]*>/g, '');  // 匹配所有 HTML 标签并去除
}

//应用文章
const curAnswer = ref();
const copilotStore = useCopilotStore();
const {
  writings,
  currentWriting,
  valueHtml,
  htmlMd5,
  saveLoading,
  isMobile
} = storeToRefs(copilotStore);
const { getCurrentWriting } = useArticle();
const currentFileSize = ref(0);
const router = useRouter();
const answerToArticleFun = async (data: any) => {
  await getCurrentWriting(data as Writing);
  await copilotStore.downloadFullArticle(currentWriting.value as Writing);
  valueHtml.value = processContent(valueHtml.value, htmlContent.value) //+ curAnswer.value.answer[curAnswer.value.currentAnswer].htmlInfo;
  autoSave();
}
const autoSave = async () => {
  currentFileSize.value = valueHtml.value.length;
  // 保存限制20mb临界值
  if (currentFileSize.value > 20 * 1024 * 1024) {
    ElMessage.error(i18n.global.t("copilot.saveLimit"));
    return;
  }
  const newMd5 = md5(valueHtml.value);
  if (currentWriting.value?.writing_id && htmlMd5.value !== newMd5) {
    try {
      saveLoading.value = true;
      await copilotStore.saveWriting(
          currentWriting.value?.writing_id as number,
          0
      );
      htmlMd5.value = newMd5;
      router.push({
        name:"ArticleWriting",
      })
    } catch (error) {
      htmlMd5.value = "";
    } finally {
      saveLoading.value = false;
    }
  }
};

const applyArticleProps = ref({
  selectCallback: answerToArticleFun,
})

const exportToWord = async () => {
  if (!htmlContent.value) return;

  try {
    // 添加异步等待确保Blob生成
    const docBlob = await new Promise((resolve) => {
      setTimeout(() => resolve(htmlDocx.asBlob(htmlContent.value)), 100);
    });
    // 验证Blob有效性
    if (!(docBlob instanceof Blob)) {
      throw new Error('生成的文档格式异常');
    }

    const link = document.createElement('a');
    link.download = 'mindmap.docx';
    link.href = URL.createObjectURL(docBlob);
    link.click();
    // ElMessage.success('Word文档已生成');
  } catch (error:any) {
    ElMessage.error('导出失败：' + error.message);
  }
};

const deleteRow = (row:any) =>{
  ElMessageBox({
    title: i18n.global.t("copilot.tips"),
    message: i18n.global.t("copilot.deleteBotTip"),
    showCancelButton: true,
    confirmButtonText: i18n.global.t("copilot.confirm"),
    cancelButtonText: i18n.global.t("copilot.cancel"),
    customClass: "copilot-msg-box",
  }).then(async (action) => {
    if (action !== "confirm") return;
    option.value = 3;
    getSummaryList(3,row.review_id);
  })
}

const autoScrollDownDisabled = ref(false);
// 判断是否代码控制滚动
const isProgrammaticScroll = ref(true);
const url_doc_hash_map = ref<any>({});

const onScroll = (event: Event) => {
  const scrollTop = (event.target as HTMLElement).scrollTop;
  if (isProgrammaticScroll.value) {
    // 延迟重置，避免事件同步问题
    autoScrollDownDisabled.value = false;
    setTimeout(() => {
      isProgrammaticScroll.value = false;
    }, 0);
  } else {
    // const wrapEl = speedRef.value?.wrapRef;
    const wrapEl = speedRef.value;
    if (!wrapEl || !innerRef.value) return;
    const isAtBottom =
        wrapEl.scrollTop + wrapEl.clientHeight >= wrapEl.scrollHeight - 20; // 20px的容差

    autoScrollDownDisabled.value = !isAtBottom;
  }
};

const handleStopFun = () =>{
  handleStop();
  aiComplete.value = true;
  //移除htmlContent里面class=‘typing’样式
  htmlContent.value = htmlContent.value.replace(/class="typing"/g, '');
}
</script>

<style scoped lang="less">
@import "@/styles/inter-library.less";
@import "@/styles/markdown.less";
:deep(.el-dialog__header){
  height: auto!important;
}
.nowarp_expand{
  overflow: visible!important;
  -webkit-line-clamp: initial!important;
}
.list_box{
  height: 500px;

}
.top_action{
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  color: #939CAB;
  margin-bottom: 8px;
  .right_switch{
    color: #414855;
    display: flex;
    gap: 16px;
    align-items: center;
  }
}
:deep(.el-descriptions__label){
  width: 200px;
  background: transparent!important;
  font-size: 14px!important;
  color: #939CAB!important;
  line-height: 22px!important;
  font-weight: unset!important;
  display: flex;
  text-align: right!important;
}
:deep(.el-descriptions__content){
  font-weight: 400!important;
  font-size: 14px!important;
  color: #414855!important;
  line-height: 22px!important;
}
:deep(.el-descriptions__body .el-descriptions__table.is-bordered .el-descriptions__cell){
  border: 0px!important;
}
.quote_text{
  font-weight: 400;
  font-size: 14px;
  color: #414855;
  line-height: 22px;
  height: calc(100% - 20px);
  //min-height: 100px;
  //max-height: 350px;
  overflow-y: auto;
  &_title{
    font-weight: 500;
    font-size: 20px;
    color: #232332;
    line-height: 20px;
    margin-bottom: 24px;
  }
}
.el-dialog__footer{
  position: relative;
  span{
    position: absolute;
    left: 24px;
    bottom: 22px;
    color: #939CAB;
    display: flex;
    align-items: center;
    gap: 4px;
    width: 360px;
    text-align: left;
    height: 32px;
  }
}
.item_one{
  margin-bottom: 16px;
}
.title_tip{
  font-size: 14px;
  //line-height: 22px;
  color: #939CAB;
  cursor: pointer;
  margin-left: 10px;
}
.content_main{
  min-height: 200px;
}
.infinite-list-item_action{
  display: none;
}
.summary_box{
  padding: 8px 24px;
  height: 100%;
  box-sizing: border-box;
  overflow: hidden;
  .main_content{
    display: flex;
    height: calc(100% - 20px);
    padding-top: 16px;
    .left_list{
      box-shadow: inset -1px 0px 0px 0px #e8e8e8;
      border-radius: 4px 0px 0px 0px;
      width: 50px;
      padding-right: 24px;
      margin-right: 24px;
      position: relative;
      .list_top{
        display: flex;
        justify-content: space-between;
        margin-bottom: 16px;
        font-weight: 500;
        font-size: 14px;
        color: #232332;
      }
      .list_item{
        //white-space: nowrap;
        //overflow: hidden;
        //text-overflow: ellipsis;
        //display: inline-block;
        //line-height: 36px;
        width: 100%;
        cursor: pointer;

        //height: 36px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 8px 16px;
        margin-bottom: 8px;
        .text{
          //超过两行显示。。。
          overflow: hidden;
          text-overflow: ellipsis;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2; /* 控制显示的行数 */
          font-weight: 500;
          font-size: 14px;

          line-height: 22px;
          color: #232332;
        }
        .text_time{
          font-size: 12px;
          color: #939CAB;
          line-height: 18px;
          margin-top: 8px;
          display: inline-block;
        }
        &_active{
          background-color: var(--el-color-primary-light-9);
          color: var(--el-color-primary);
          font-weight: 500;
          .text, .text_time{
            color: #0FA091;
          }
        }
        &:hover{
          background-color: var(--el-color-primary-light-9);
          color: var(--el-color-primary);
          font-weight: 500;
          .infinite-list-item_action{
            display: flex;
            align-items: center;
            gap: 8px;
            justify-content: end;
          }
          .text, .text_time{
            color: #0FA091;
          }
        }
      }
      .icon_span{
        position: absolute;
        top: 0px;
        right: 24px;
      }
    }
    .left_list_expand{
      width: 240px;
    }
    .quote_text{
      width: 0;
      flex: 1;
    }
  }
}
:deep(.el-page-header__left){
  .el-divider{
    display: none;
  }
}
:deep(.apply_acticle_box){
  .dropdown_proper{
    bottom: unset;
    top: 36px;
  }
}
:deep(.el-empty__description){
  display: block!important;
}

.re-answer {
  margin-bottom: 16px;
  text-align: center;
  z-index: 999;
  height: 32px;
  position: fixed;
  bottom: 0px;
  width: 100%;
  text-align: center;
  button {
    cursor: pointer;
    min-width: 100px;
    height: 100%;
    background: rgba(255, 255, 255, 0.9);
    border-radius: 2px;
    border: 1px solid #bec4cd;
  }

  .svg-icon {
    margin-right: 4px;
  }
}
.list_box{
  height: calc(100% - 20px);
  display: flex;
  flex-direction: column;
  .list_main{
    height: 0;
    flex: 1;
    overflow-y: auto;
  }
}
</style>