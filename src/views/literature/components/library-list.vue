<template>
  <div :class="['library_box',isMobile && 'library_box_mobile']">
    <div class="top_action">
      <div class="top_action_left">
        <slot name="left_top"/>
      </div>
      <div class="top_action_right" >
        <slot name="right_btn"/>
      </div>
    </div>

    <div class="list_box"
         v-if="isMounted"
         v-infinite-scroll="handleLoad"
         :infinite-scroll-disabled="loadDisabled"
         :infinite-scroll-distance="40"
         v-loading="freeLoading">
      <div v-if="tableData.length === 0 && !loading" class="nodata_box">
        <el-empty
            class="nodata"
            v-if="!loading && tableData.length === 0"
            :image-size="180"
            :image="noDataImg"
        />
        <slot name="empty_desc"></slot>
      </div>
      <div v-else>
        <!--猜你想要 -->
        <div class="ai_guss_want" v-show="most_relevant.length !== 0">
          <div class="mid_info" v-show="most_relevant.length !== 0">
            <slot name="ai_left_arrow"></slot>
          </div>
          <div :class="['item_box',{'active_item_box':activelB?.doc_hash===itemM.doc_hash}]"
               v-for="(itemM,indexM) in most_relevant"
               @click="handleItemClick(itemM)"
               :key="indexM">
            <div class="item_box_content" >
              <div class="left_check_box"
                   v-if="props.isShowCheckboxes"
                   @click="($event)=>{
            //eslint-disable-next-line
            $event?.stopPropagation();
          }"><el-checkbox v-model="itemM.isChecked" label="" @change="selectHandle($event)"/></div>
              <div class="right_main" >
                <div class="item_box_1">
                  <span class="upload_tag" v-if="itemM.is_upload">
                    <svg-icon
                        class="ml-2"
                        icon="copilot-uploadTag"
                        :size="32"
                    ></svg-icon>
                    {{$t('library.my.local')}}
                  </span>
                  <span v-html="highLightText(itemM.title,searchParams?.inputText || '')" class="title_box"></span>
                </div>
                
                <div class="item_box_4" v-show="itemM.authors && itemM.authors.length !== 0">
                  <el-space wrap :size="2">
                    <span v-html="highLightText(itemM.authorsString,searchParams?.inputText || '')"
                          class="all_author"></span>
                    <span style="display: inline-block;background:#fff;" v-show="updateAuthorSpanVisible(indexM)" class="all_author_span">
                      ......
                      <span v-html="highLightText(itemM.authorsString.substring(itemM.authors?.toString().length - 30),searchParams?.inputText || '')"></span>
                    </span>
                  </el-space>
                </div>
                <div class="item_box_5 title_action">
                  <div class="item_box_2" >
                    <el-space wrap :spacer="spacer" style="gap: 0px 8px;">
                      <span v-if="itemM.pub_date && !itemM.is_upload">{{itemM.pub_date}}</span>
                      <span v-if="itemM.journal_full_name">{{itemM.journal_full_name}}</span>
                      <span>IF {{itemM.IF}} {{itemM.jcr_quartile}}</span>
                      <span v-if="itemM.doi">DOI {{itemM.doi}}</span>
                    </el-space>
                  </div>
                  <el-space wrap :size="16" v-if="props.isShowFavorite && !isMobile">
                    <div class="item_box_5_2" @click.prevent="addToSummaryFun($event,itemM)">
                      <template  style="cursor: pointer;" v-if="itemM.is_collected">
                        <svg-icon
                            icon="copilot-yishoucang"
                            :size="16"
                        ></svg-icon>
                        {{$t('library.host.Bookmarked')}}
                      </template>
                      <template v-else>
                    <span @mouseover="itemM.favoriteActive = true;" @mouseleave="itemM.favoriteActive = false">
                       <svg-icon
                           :icon="!itemM.favoriteActive?'copilot-favorite-default':'copilot-favorite-check'"
                           :size="16"
                       ></svg-icon>
                      {{$t('library.host.Favorite')}}
                    </span>
                      </template>
                    </div>
                  </el-space>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="mid_info">
          <slot name="mid_slot"></slot>
        </div>
        <div class="mid_check_box">
          <el-checkbox v-model="isCheckAll"  v-if="props.isShowCheckboxes"
                       label="全选"
                       :indeterminate="isIndeterminate"
                       @change="handleCheckAll"
          >
            <template #default>
              {{$t('library.subscribed.checkAll')}}
              <span class="check_span">
<!--                {{$t('library.subscribed.totalLibrary',{num:isCheckAll?pageParams.total- cancelDataList.length:tableSelectDataList.length})}}-->
                {{$t('library.subscribed.totalLibrary',{num:pageParams.total})}}
              </span>
              <span class="check_span has_check_box">{{$t('library.subscribed.selectedLibrary',{num:isCheckAll?pageParams.total- cancelDataList.length:tableSelectDataList.length})}}</span>
              <slot name="action_btn"></slot>
            </template>
          </el-checkbox>
        </div>
        <div :class="['item_box',{
          'active_item_box':activelB?.doc_hash===item.doc_hash,
          'show_hover': !props.isShowHoverClass
        }]"
             v-for="(item,index) in tableData"
             @click="handleItemClick(item)"
             :key="index">
          <div class="item_box_content" >
            <div class="left_check_box"
                 v-if="props.isShowCheckboxes"
                 @click="($event)=>{
                    //eslint-disable-next-line
                    $event?.stopPropagation();
                  }">
              <el-checkbox v-model="item.isChecked"
                           :disabled="item.disabled"
                           label="" @change="selectHandle($event)"/>
            </div>
            <div class="right_main" >
              <div class="item_box_1">
              <span class="upload_tag" v-if="item.is_upload">
                <svg-icon
                    class="ml-2"
                    icon="copilot-uploadTag"
                    :size="32"
                ></svg-icon>
                {{$t('library.my.local')}}
              </span>
                <span v-html="highLightText(item.title,searchParams?.inputText || '')" class="title_box"></span>
                <span v-if="isLibrary && item.is_top" class="new_span">
                  <svg-icon 
                    icon="library-NEW" 
                    :size="32"
                  />
                </span>
              </div>
              <div class="tags" v-if="!['2-1','1-1','2-2'].includes(docdb_id) && item.tag && item.tag.length !== 0">
                <tags-manager
                  :tags="item.tag || []"
                  :document-id="item.doc_hash"
                  :editable="false"
                  :library-ids="[docdb_id]"
                  :autoSave="false"
                  @refresh="refresh"
                />
              </div>
              <div class="item_box_4" v-show="item.authors && item.authors.length !== 0">
                <el-space wrap :size="2">
                  <span v-html="highLightText(item.authorsString,searchParams?.inputText || '')" class="all_author"></span>
                  <span style="display: inline-block;background:#fff;" v-show="updateAuthorSpanVisible(index)" class="all_author_span">
                    ......
                    <span v-html="highLightText(item.authorsString.substring(item.authors?.toString().length - 30),searchParams?.inputText || '')"></span>
                  </span>
                </el-space>
              </div>
              
              <div class="item_box_5 title_action">
                <div class="item_box_2" >
                  <el-space wrap :spacer="spacer" style="gap: 0px 8px;position: relative;">
                    <span v-if="item.pub_date && !item.is_upload">{{item.pub_date}}</span>
                    <span v-if="item.journal_full_name">{{item.journal_full_name}}</span>
                    <span>IF {{item.IF}} {{item.jcr_quartile}}</span>
                    <span v-if="item.doi">DOI {{item.doi}}</span>
                  </el-space>
                  <span class="pdf-icon-container" v-if="isLibrary">
                    <template v-if="item.pdf_status === 1 || item.pdf_status === 2 || item.is_upload">
                      <el-tooltip
                        effect="dark"
                        content="Free PDF"
                        placement="right"
                      >
                        <span class="icon_span">
                          <svg-icon 
                          icon="library-hsa_pdf" 
                          :size="12"
                          style="margin-left: 4px; vertical-align: middle;"
                        />PDF
                        </span>
                      </el-tooltip>
                    </template>
                    <template v-else-if="item.pmc?.trim()">
                      <el-tooltip
                        effect="dark"
                        content="Free PMC"
                        placement="right"
                      >
                        <span class="icon_span">
                          <svg-icon 
                          icon="library-no_pdf" 
                          :size="12"
                          style="margin-left: 4px; vertical-align: middle;"
                        />PDF</span>
                      </el-tooltip>
                    </template>
                  </span>
                </div>
                <el-space wrap :size="16" v-if="props.isShowFavorite && !isMobile">
                  <div class="item_box_5_2" @click.prevent="addToSummaryFun($event,item)">
                    <template  style="cursor: pointer;" v-if="item.is_collected">
                      <svg-icon
                          icon="copilot-yishoucang"
                          :size="16"
                      ></svg-icon>
                      {{$t('library.host.Bookmarked')}}
                    </template>
                    <template v-else>
                    <span @mouseover="item.favoriteActive = true;" @mouseleave="item.favoriteActive = false">
                       <svg-icon
                           :icon="!item.favoriteActive?'copilot-favorite-default':'copilot-favorite-check'"
                           :size="16"
                       ></svg-icon>
                      {{$t('library.host.Favorite')}}
                    </span>
                    </template>
                  </div>
                </el-space>
              </div>
              
            </div>
          </div>
        </div>
      </div>
      <div class="table_footer">
        <p v-if="noMore" class="footer-text">{{$t("library.host.Nomore")}}</p>
        <p v-show="loading && !noMore" class="footer-text">
          {{$t("library.loading")}}
        </p>
      </div>
    </div>
  </div>
  <collect-doc-dialog :visible="summaryVisible" v-if="summaryVisible"
                      :title="$t('library.Recommended.addTo')"
                      :collect-doc-data="currentHostpot"
                      @update:visible="summaryVisible = $event"
                      @select-callback="selectSuccessCallback"
  />
</template>

<script setup lang="ts">
import {computed, h, inject, nextTick, onMounted, ref, toRefs, watch} from "vue";
import {CheckboxValueType, ElDivider, ElMessage, ElInput} from "element-plus";
import {libraryServices} from "@/services";
import {highLightText} from "@/views/literature/config/highlight";
import {openPdf} from "@/views/literature/config/subscribe-action";
import {getAssetsSrc} from "@/utils";
import {LibraryListProps} from "@/views/literature/props/libraryListProps";
import CollectDocDialog from "@/views/literature/components/collect-doc-dialog.vue";
import TagsManager from "@/views/literature/components/tags-manager.vue";
import {addRecentRead} from "@/views/literature/hooks/add-recent-read";
import {useCopilotStore, useLibraryStore} from "@/stores";
import noDataImg from "@/assets/img/copilot/nodata.svg";
import {isArray} from "lodash";
import {storeToRefs} from "pinia";
const {setReadMap, setCurLibraryInfo,setBatchParams} = useLibraryStore();
const props = withDefaults(defineProps<LibraryListProps>(),{
  isShowFavorite:true,
  docdb_id:"",
  searchOptions: {},
  loading: false
});
const activelB = ref();
console.log('docdb_id', props.docdb_id)
const emit = defineEmits(["selectChange"]);
const libraryStore = useLibraryStore();
const {readMap,curDataDb} = storeToRefs(libraryStore);
//是否是文献库
const isLibrary = computed(() => ['1'].includes(curDataDb.value?.parentMd5) && props.docdb_id !== '1-1');
watch(()=>props.docdb_id,(val)=>{
  if(val){
    freeLoading.value = true;
    getTableData(1);
  }
},{
  deep:true
})


const {docdb_id,searchParams} = toRefs(props);
const spacer = h(ElDivider, { direction: 'vertical' })
const tableData = ref<any[]>([]);
const loading = ref(false);
const freeLoading = ref(props.loading || false);
const pageParams = ref({
  page_size:50,
  page:1,
  total:0
})
watch(() => props.loading, (val) => {
  freeLoading.value = val;
}, {
  immediate: true
});
const noMore = computed(
    () => {
      return tableData.value.length > 0 && tableData.value.length >= pageParams.value.total
    }
);
const noData = computed(() => tableData.value.length === 0);
const loadDisabled = computed(() => noMore.value || noData.value || loading.value);
const handleLoad = async () => {
  pageParams.value.page += 1;
  await getTableData();
};

const most_relevant = ref<any[]>([])
const getTableData = async (page?:number,params?:any) =>{
  if((page || pageParams.value.page) === 1){
    freeLoading.value = true;
    clearSelect();
    isCheckAll.value = false;
  }
  (page === 1 || page === 0) && (tableData.value = []) && (pageParams.value.page = page);
  loading.value = true;
  if(!props.getLibraryList)return ;
  const res:any = await props.getLibraryList({
    page_num:page || pageParams.value.page,
    page:page || pageParams.value.page,
    page_size:pageParams.value.page_size,
    ...searchParams.value,
    ...params
  });
  loading.value = false;
  freeLoading.value = false;
  if(res.ret === 0) {
    nextTick(()=>{
      pageParams.value.total = res.count * 1;
      const resData = res.data && res.data.map(
          (item:any)=>({...item,
            ...{
              isChecked: isCheckAll.value?true:false,
              visible:false,
              authorsString:((item.authors && isArray(item.authors) && item.authors?.join(',  ')) || ''),
              title: item.title?.endsWith('.')?item.title.slice(0, -1):item.title
            }})
      );
      if(pageParams.value.page === 1 || (page || pageParams.value.page)  === 0){
        tableData.value = resData || [];
      }else {
        tableData.value = tableData.value.concat(resData);
      }
      if((page === 1 || page === 0))most_relevant.value = [];
      if((page === 1 || page === 0) && res.most_relevant && res.most_relevant.length !== 0){
        most_relevant.value = res.most_relevant.map(
            (item:any)=>({...item,...{
              isChecked:false,
              visible:false,
              title: item.title?.endsWith('.')?item.title.slice(0, -1):item.title,
              authorsString:((item.authors  && isArray(item.authors) && item.authors?.join(',  ')) || '')}
            })
        );
      }
    })
    return res.data;
  }else {
    ElMessage.error(res.msg);
  }
}
//清空
const clearSelect = () => {
  tableData.value.map(
      (item:any)=>{
        item.isChecked = false;
        item.visible = false;
      }
  );
  tableSelectDataList.value = [];
  emit("selectChange",tableSelectDataList.value);
}
//选中
const tableSelectDataList = ref<any[]>([]);
const cancelDataList = ref<any[]>([]);
const selectHandle = (val?:any) => {
  //将tableData.value按isChecked值分为两个数组
  const selectRes = tableData.value.reduce((res:any, item:any) => {
    item.isChecked ? res[0].push(item) : res[1].push(item);
    return res;
  }, [[], []]);
  tableSelectDataList.value = selectRes[0];
  cancelDataList.value = selectRes[1];
  (tableSelectDataList.value.length === pageParams.value.total) && (isCheckAll.value = true);
  (cancelDataList.value.length === pageParams.value.total) && (isCheckAll.value = false);
  console.log("选中的数量：", tableSelectDataList.value.length)
  console.log("取消的数量：", cancelDataList.value.length)
  emit("selectChange",tableSelectDataList.value);

  setBatchParams({
    select_all: isCheckAll.value,
    cancel_list: cancelDataList.value,
    select_list: tableSelectDataList.value,
    docdb_id: props.docdb_id,
    searchOptions: props.searchOptions || {},
    total: isCheckAll.value?pageParams.value.total- cancelDataList.value.length:tableSelectDataList.value.length
  })
}


//收藏文献成功回调
const selectSuccessCallback = (data:any,type?:string) => {
  const curKey:number = tableData.value.findIndex((tb:any)=>tb.doc_hash === data[0].doc_hash);
  const curKeyMr:number = most_relevant.value.findIndex((tb:any)=>tb.doc_hash === data[0].doc_hash);
  const collect_list = data[0].collect_list.map((cl:any)=>cl.docdb_id);
  nextTick(()=>{
    if(curKey === -1){
      collect_list && collect_list.includes(docdb_id.value) && (tableData.value.unshift(data[0]));
    }else if(type === 'delete'){
      collect_list && !collect_list.includes(docdb_id.value) && (tableData.value.splice(curKey,1));
      collect_list && !collect_list.includes(docdb_id.value) && (most_relevant.value.splice(curKeyMr,1));
    } else{
      tableData.value[curKey] = JSON.parse(JSON.stringify(data[0]));
      most_relevant.value[curKeyMr] = JSON.parse(JSON.stringify(data[0]));
      libraryApi.updateDrawerVisible({ visible: true, data: tableData.value[curKey] });
    }
  })
}
//刷新
const refresh = (parmas?:any) => {
  getTableData(1,parmas || {});
}

//点击星号
const summaryVisible = ref(false);
const currentHostpot = ref<any>({});
const addToSummaryFun = (e:any,row:any) => {
  e.stopPropagation();
  //添加最近阅读
  addRecentRead(row,docdb_id.value);
  currentHostpot.value = row;
  summaryVisible.value = true;
}
const isMounted = ref(false);
onMounted(()=>{
  isMounted.value = true;
  getTableData(1);
  // getRecommendList();
})

//监听
const {curLibraryInfo} = storeToRefs(libraryStore);
watch(() => curLibraryInfo.value, (newVal) => {
  if (newVal) {
    selectSuccessCallback([newVal],'update');
  }
});

//抽屉
const libraryApi:any = inject<{
  updateDrawerVisible:(data:any)=>void
}>("libraryFun");
defineExpose({
  selectSuccessCallback,
  clearSelect,
  refresh
})

const handleItemClick = (item:any) =>{
  if(props.isShowHoverClass)return;
  setReadMap(item, 'replace');
  setCurLibraryInfo(item);
  addRecentRead(item, docdb_id.value);
  activelB.value = item;
  // libraryApi.updateDrawerVisible({ visible: true, data: item });
}

const updateAuthorSpanVisible = (index:number) => {
  nextTick(()=>{
    const maxWidth = (document?.getElementsByClassName('right_main')[index] as HTMLElement).offsetWidth - 190;
    const flag = (document?.getElementsByClassName('all_author')[index] as HTMLElement).offsetWidth > maxWidth;
    const targetDom = document.getElementsByClassName('all_author_span')[index];
    if(targetDom) (targetDom as HTMLElement).style.display = flag?'block':'none';
    return flag;
  })
}

//全选
const isCheckAll = ref(false);
const isIndeterminate = computed(()=>{
  return tableSelectDataList.value.length > 0 && tableSelectDataList.value.length < tableData.value.length;
})
const handleCheckAll = (val:any) => {
  if(!val)tableSelectDataList.value = [];
  tableData.value.map((item:any)=>!item.disabled && (item.isChecked = val));
  selectHandle();
  isCheckAll.value = val;
}

//移动端适配
const copilotStore = useCopilotStore();

let { isMobile } = storeToRefs(copilotStore);
</script>

<style scoped lang="less">
@import "@/styles/inter-library.less";
.top_action{
  position: relative!important;
  display: flex;
  justify-content: space-between;
  top: 0px!important;
  //margin-bottom: 8px;
  .top_action_left{
    display: flex!important;
    align-items: center;
    gap: 8px;
    flex: 1;
    width: 0;
    flex-wrap: wrap;
  }
}
:deep(.el-input__inner){
  height: 32px;
}
.top_action_right{
  display: flex;
  align-items: flex-start;
  gap: 8px;
}
:deep(.el-button+.el-button){
  margin-left: 0px;
}
.item_box_content{
  display: flex;
  gap: 8px;
  cursor: pointer;
  .left_check_box{
    display: flex;
    align-items: center;
  }
  .right_main{
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 0px;
    position: relative;
  }
}
.upload_tag{
  background-image: url("@/assets/img/library/uploadBack.png");
  //z-index: 1;
  background-size: cover; /* 背景图片覆盖整个元素 */
  background-repeat: no-repeat; /* 背景图片不重复 */
  background-position: center; /* 背景图片居中 */
  width: 64px;
  height: 20px;
  .svg-icon{
    width: 12px!important;
    height: 13px!important;
    margin-right: 2px;
  }
  font-size: 12px!important;
  color: #FFFFFF!important;
  display: inline-flex!important;
  align-items: center!important;
  padding-left: 4px!important;
}
:deep(.p_nodata){
  color: #939cab;
  margin: 0px;
  margin-top: -20px;
  span{
    color: var(--el-color-primary);
    cursor: pointer;
  }
}
.nodata_box{
  border: 0px;
}
/*.mid_info{
  margin: 2px 0px 16px 0px;
}*/
.library_box{
  padding: 24px;
  height: 100%;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  .item_box_1{
    position: relative;
  }
}
.active_item_box{
  .item_box_1 .title_box{
    color: var(--el-color-primary)!important;
  }
}
.item_box_4 {
  :deep(.el-space){
    position: relative;
    overflow: hidden;
    width: 100%;
    height: 22px;
    .el-space__item{
      display: inline-block;
      white-space: nowrap;  /* 防止换行 */
      overflow: hidden;  /* 隐藏溢出的文本 */
      text-overflow: ellipsis;  /* 使用省略号 */
      text-align: center; /* 可选：文本居中 */
      position: absolute;
      z-index: 1;
      &:nth-child(2){
        right: 0;
        z-index: 2;
        background: #ffffff;
      }
    }
  }

}
.nodata_box{
  .nodata{
    padding: 24px 0px;
  }
  font-size: 14px;
  color: #939CAB;
  line-height: 22px;
}
.ai_guss_want{
  margin-bottom: 16px;
}
.check_span{
  font-size: 14px;
  color: #939CAB;
  display: inline-block;
}
.has_check_box{
  border-left: 1px solid #939CAB;
  padding-left: 10px;
  margin-left: 10px;
  height: 14px;
}
.mid_check_box{
  padding-top: 12px;
  position: sticky;
  top: 0px;
  background: #fff;
  z-index: 1111;
}
.new_span{
  position: absolute;
  /* top: -6px; */
  margin-left: 8px;
  bottom: -10px;
}
.pdf-icon-container{
  background-color: #ffffff;
  padding-left: 4px;
  white-space: nowrap;
  /* position: absolute;
  bottom: 1px;
  right: -30px; */
  z-index: 111;
  .icon_span{
    font-weight: 400!important;
    font-size: 12px;
    color: #0FA091;
    line-height: 16px;
    display: flex;
    align-items: center;
    gap: 2px;
  }
}
.tags {
  margin: 4px 0px 4px 0px;
  :deep(.el-tag) {
    margin-right: 4px;
    margin-bottom: 4x;
  }
  
  .tag-input {
    width: 90px;
    vertical-align: bottom;
  }
  
  .button-new-tag {
    height: 24px;
    line-height: 22px;
    padding: 0 8px;
    font-size: 12px;
  }
}

@import "@/styles/mobile/library-list.less";
</style>