<template>
  <el-dialog v-model="dialogVisible"
             v-if="dialogVisible"
             :width="type === 'Cited'?1200:800"
             top="20vh"
             destroy-on-close
             append-to-body
             @close="dialogVisible = false"
             :title="type === 'Cited'?$t('library.host.quoted'):$t('library.host.quote')"
  >
    <template v-if="type === 'quote' || type === 'quoteBatch'">
      <div  class="el-empty nodata"
            v-if="!loading && !htmlContent"><!--v-if="!loading && quData.length === 0"-->
        <div class="el-empty__image" style="width:180px;">
          <img :src="noDataImg" alt="" style="width:180px;">
        </div>
        <div class="el-empty__description">
          <p>{{$t('copilot.noData')}}</p>
        </div>
      </div>
      <div class="quote_text" v-loading="loading" v-else ref="scrollRef" @scroll="onScroll">
        <div v-html="htmlContent" ref="innerRef"></div>
      </div>
    </template>
    <template v-else>
        <div class="top_action">
          <span>{{$t('library.host.total')}} {{pageParams.total}} {{$t('library.host.num')}}</span>
          <div class="right_switch">
            <div>
              {{$t('library.host.expandTip')}}：
              <el-switch v-model="isAllExpand" @change="changeSwitchHandle"/>
            </div>
          </div>
        </div>
        <el-empty
            class="nodata"
            v-if="!loading && tableData.length === 0"
            :description="$t('copilot.noData')"
            :image-size="180"
            :image="noDataImg"
        />
        <template v-else>
          <div class="list_box"
               v-infinite-scroll="handleLoad"   v-if="isMounted" v-loading="loading"
               :infinite-scroll-disabled="loadDisabled"
               :infinite-scroll-distance="40">
            <div class="item_box" v-for="(item,index) in tableData" :key="index">
              <div class="item_box_1">
                {{item.title}}
              </div>
              <div class="item_box_4" v-show="item.abstract">
                <div :class="['no_wrap_span',{'overTwoLine':!item.expand && item.abstract.length > 520},item.expand?'nowarp_expand':'']">
                  {{item.abstract}}
                </div>
                <span class="speed_span" @click="item.expand = !item.expand">
                  {{$t(item.expand?'copilot.collapse':'copilot.expand')}}
              </span>
              </div>
              <div class="item_box_5 title_action">
                <div class="item_box_2" >
                  <el-space wrap :spacer="spacer">
                    <span v-if="item.epub_date">{{item.epub_date}}</span>
                    <span v-if="item.journal_full_name">{{item.journal_full_name}}</span>
                    <span>IF {{item.IF}} {{item.jcr_quartile}}</span>
                    <!--              <span v-if="item.doi">{{item.doi}}</span>-->
                  </el-space>
                </div>
              </div>
              <el-divider/>
            </div>
            <div class="table_footer">
              <p v-if="noMore" class="footer-text">{{$t("library.host.Nomore")}}</p>
              <p v-show="loading && !noMore" class="footer-text">
                {{$t("library.loading")}}
              </p>
            </div>
          </div>
        </template>
<!--      </template>-->
    </template>
    <template #footer v-if="type === 'quote'|| type === 'quoteBatch'">
      <span v-show="type === 'quoteBatch'">
        <el-icon><WarningFilled /></el-icon>
        {{$t("library.subscribed.nosupportGenerate")}}
      </span>
      <el-space>
        <el-button @click="dialogVisible = false">{{
            $t("copilot.cancel")
          }}</el-button>
        <el-button type="primary"
            :disabled="!aiComplete || !htmlContent"
            @click="copyPath(quData)"
        >{{ $t("copilot.copy") }}</el-button>
        <el-button type="primary"
            :disabled="!aiComplete || !htmlContent"
            :loading="downloadLoading"
            @click="downloadNbib"
        >{{ $t("library.host.downloadNbib") }}</el-button>
        <apply-article ref="applyArticleRef"
                       :has-slot="true"
                       :visible="applyArticleVisible"
                       @update:visible="(data:any)=>{
                         applyArticleVisible = data;
                       }"
                       @update:loading="applyLoading = $event"
        >
          <template v-slot:content_btn>
            <el-button type="primary"
                       :disabled="!aiComplete || !htmlContent"
                       :loading="applyLoading"
                       @click="applyArticleVisible = true"
            >
              {{$t('library.subscribed.relateArite')}}
            </el-button>
          </template>
        </apply-article>
      </el-space>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import {computed, onMounted, ref,h,onBeforeUnmount} from "vue";
import {libraryServices} from "@/services";
import {ElDivider, ElMessage} from "element-plus";
import {getAssetsSrc} from "@/utils";
import {sortList} from "@/views/literature/static-data/sort-list";
import i18n from "@/locales";
import {useLibraryStore} from "@/stores";
import {storeToRefs} from "pinia";
import {omit} from "lodash";
import ApplyArticle from "@/views/literature/components/apply-article.vue";
import noDataImg from "@/assets/img/copilot/nodata.svg";
import {creatSSE, handleStop} from "@/views/literature/config/generate-summary";
import JSZip from "jszip";

const spacer = h(ElDivider, { direction: 'vertical' })
const props = defineProps<{
  type:string,
  visible:boolean,
  curRow:any,
  tableData?:any[],
  searchOption?:any
}>()
const loading = ref(false);
const applyLoading = ref(false);
const applyArticleVisible = ref(false);
const tableData = ref<any[]>([]);
const quData = ref<any[]>([]);
const pageParams = ref({
  page_size:10,
  page:1,
  total:0
})
const getTableData = async (page?:number) =>{
  if(page || page === 0)pageParams.value.page = page;
  loading.value = true;
  try {
    if(props.type === 'Cited'){
      getQueryCited();
    }else {
      getQuery_reference(props.type)
    }
  }catch (e:any){
    loading.value = false;
  }
}

//引用列表
const getQueryCited = async () => {
  const res = await libraryServices.query_cited({
    page: pageParams.value.page,
    page_size: pageParams.value.page_size,
    pmid:props.curRow.pmid || '',
    sort_type:filterValue.value
  })
  loading.value = false;
  if(res.ret === 0) {
    pageParams.value.total = res.total_count * 1;
    if (pageParams.value.page === 1) {
      tableData.value = res.data;
    } else {
      tableData.value = tableData.value.concat(res.data);
    }
    //如果isAllExpand为true,设置全部展开
    tableData.value.map((item:any)=>{
      item.expand = isAllExpand.value;
    })
  }else {
    ElMessage.error(res.msg);
  }
}

const libraryStore = useLibraryStore();
const {batchParams} = storeToRefs(libraryStore);
const htmlContent = ref("");
const scrollRef = ref();
const innerRef = ref();
const aiComplete = ref(false);
//引用列表
const  getQuery_reference = async (type?:string) => {
  const isSingle = type === 'quote';
  const params = isSingle?{
    select_all: false,
    doc_hash_list: props.curRow.doc_hash && [props.curRow.doc_hash],
    docdb_id: batchParams.value.docdb_id as string,
    ...omit((props.searchOption || {}),['page','page_num','page_size'])
  }:omit({...batchParams.value,...props.searchOption},['cancel_list',"select_list",'page','page_num','page_size','pmids']);
  //改成文件流
  //请求摘要
  creatSSE('/chat_svr/docdb_create_reference_batch',
      params,
      (htmlValue:any)=>{
        loading.value = false;
        htmlContent.value = htmlValue.htmlInfo
        if(htmlValue.complete){
          aiComplete.value = true;
          quData.value = htmlValue.streamList || []
        }
      },
      scrollDown,
  )
}
const autoScrollDownDisabled = ref(false);
// 判断是否代码控制滚动
const isProgrammaticScroll = ref(true);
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
    const wrapEl = scrollRef.value;
    if (!wrapEl || !innerRef.value) return;
    const isAtBottom =
        wrapEl.scrollTop + wrapEl.clientHeight >= wrapEl.scrollHeight ; // 20px的容差
    autoScrollDownDisabled.value = !isAtBottom;
  }
};
const scrollDown = () => {
  if (autoScrollDownDisabled.value) return;
  isProgrammaticScroll.value = true;
  if(scrollRef.value)
  scrollRef.value.scrollTop = scrollRef.value.scrollHeight;
};

const handleSizeChange = async (size: number) => {
  pageParams.value.page = 1;
  pageParams.value.page_size = size;
  getTableData()
};
const handleCurrentChange = async (page: number) => {
  pageParams.value.page = page;
  getTableData()
};

const isMounted = ref(false);
onMounted(()=>{
  isMounted.value = true;
  getTableData();
})

//离开页面
onBeforeUnmount(() => {
  handleStop();
})
const emit = defineEmits(["update:visible"]);
const dialogVisible = computed({
  get(){
    return props.visible;
  },
  set(value){
    emit("update:visible",value)
  }
})
//展开全部摘要
const isAllExpand = ref(false);
const changeSwitchHandle = () => {
  tableData.value.map((item:any)=>{
    item.expand = isAllExpand.value;
  })
}
//相关性
const filterOptions = ref<Array<{
  value:any,
  label:any,
}>>(sortList)
const filterValue = ref();
//滚动加载
const noMore = computed(
    () => {
      return tableData.value && tableData.value.length > 0 && tableData.value.length === pageParams.value.total
    }
);
const noData = computed(() => tableData.value && tableData.value.length === 0);
// const requestFailed = ref(false);
const loadDisabled = computed(() => noMore.value || noData.value || loading.value);
const handleLoad = async () => {
  pageParams.value.page  += 1;
  getTableData();
};

const copyPath = (data: any) => {
  // 创建输入框元素
  let oInput = document.createElement("textarea");
  // 将想要复制的值
  oInput.value = quData.value.map((item:any)=>removeHtmlTags(item)).join("\n\n");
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

const downloadLoading = ref(false);
const downloadNbib = async () => {
  downloadLoading.value = true;
  try {
    const originalSelectList = batchParams.value.select_list;
    const filteredSelectList = originalSelectList.filter((item:any) => item.journal !== 'bioRxiv');

    if (filteredSelectList.length < originalSelectList.length) {
      ElMessage.warning(i18n.global.t("library.dowoloadBioRxiv"));
    }

    if (filteredSelectList.length === 0) {
      downloadLoading.value = false;
      return;
    }
    const pmids = filteredSelectList.filter(item => item.pmid).map(item => item.pmid)
    //batchParams.value.pmids;
    if (!pmids || pmids.length === 0) {
      ElMessage.warning('No articles selected for download.');
      downloadLoading.value = false;
      return;
    }

    const res = await libraryServices.downloadReference({ pmids });

    if (pmids.length > 1) {
      const blob = new Blob([res as any], { type: 'application/zip' });
      const link = document.createElement('a');
      link.href = window.URL.createObjectURL(blob);
      link.download = 'References.zip';
      document.body.appendChild(link);
      link.click();
      window.URL.revokeObjectURL(link.href);
      document.body.removeChild(link);
    } else {
      const blob = new Blob([res as any], { type: 'application/octet-stream' });
      const link = document.createElement('a');
      link.href = window.URL.createObjectURL(blob);
      link.download = `${filteredSelectList[0].title}.nbib`;
      document.body.appendChild(link);
      link.click();
      window.URL.revokeObjectURL(link.href);
      document.body.removeChild(link);
    }
    ElMessage.success(i18n.global.t("copilot.success"));
  } catch (error) {
    ElMessage.error('下载失败');
  } finally {
    downloadLoading.value = false;
  }
};
</script>

<style scoped lang="less">
@import "@/styles/inter-library.less";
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
  min-height: 100px;
  max-height: 350px;
  overflow-y: auto;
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
</style>