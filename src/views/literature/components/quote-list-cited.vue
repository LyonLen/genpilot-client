<template>
  <el-empty
      class="nodata"
      v-if="!loading && tableData.length === 0"
      :description="(props.curRow.pmid || props.curRow.journal === 'bioRxiv')?$t('copilot.noData'):$t('library.subscribed.isuploadTip')"
      :image-size="180"
      :image="noDataImg"
  />
  <template v-else>
    <div class="list_box"
         @scroll="onScroll" v-loading="loading">
      <div :class="['item_box',!item.doc_hash&&'item_box_no_click']" v-for="(item,index) in tableData" :key="index" @click="readQuoteHandle(item)">
        <div class="item_box_1 title">
          {{item.title?.endsWith('.')?item.title.slice(0, -1):item.title}}
        </div>
        <div class="item_box_2 lh-18">
          <svg-icon
              class="ml-2"
              icon="copilot-zz"
              :size="16"
          ></svg-icon>
          <el-space wrap spacer=", " :size="0">
                <span v-for="(author,index) in item.authors" :key="index">
                  {{author}}
                </span>
          </el-space>
        </div>
        <div class="item_box_2 lh-18">
          <svg-icon
              class="ml-2"
              icon="copilot-zjyd01"
              :size="16"
          ></svg-icon>
          <span>{{item.journal}} （IF {{item.IF}} {{item.jcr_quartile}}）</span>
        </div>
        <div class="item_box_2 lh-18">
          <svg-icon
              class="ml-2"
              icon="copilot-sj"
              :size="16"
          ></svg-icon>
          <span>{{item.pub_date}}</span>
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
</template>

<script setup lang="ts">
import {computed, onMounted, ref, inject, watch} from "vue";
import {libraryServices} from "@/services";
import {ElDivider, ElMessage} from "element-plus";
import {sortList} from "@/views/literature/static-data/sort-list";
import i18n from "@/locales";
import {useLibraryStore} from "@/stores";
import noDataImg from "@/assets/img/copilot/nodata.svg";

const props = defineProps<{
  type:string,
  curRow:any,
  tableData?:any[]
}>()
const loading = ref(false);
const tableData = ref<any[]>([]);
const pageParams = ref({
  page_size:10,
  page:1,
  total:0
})
const getTableData = async (page?:number) =>{
  tableData.value = [];
  pageParams.value.page = 1
  if(!props.curRow.pmid && props.curRow.journal !== 'bioRxiv')return;
  loading.value = true;
  try {
    getQueryCited();
  }catch (e:any){
    loading.value = false;
  }
}

const getQueryCited = async () => {
  loading.value = true;
  const res = await libraryServices.docdb_query_reference({
    page: pageParams.value.page,
    page_size: pageParams.value.page_size,
    doc_hash:props.curRow.doc_hash || '',
  })
  loading.value = false;
  if(res.ret === 0) {
    pageParams.value.total = res.total_count * 1;
    if (pageParams.value.page === 1) {
      tableData.value = res.data;
    } else {
      tableData.value = tableData.value.concat(res.data);
    }
    return res.data;
  }else {
    ElMessage.error(res.msg);
    loading.value = false;
  }
}

const isMounted = ref(false);
onMounted(()=>{
  isMounted.value = true;
})
watch(()=>props.curRow.doc_hash,()=>{
  getTableData();
}, {deep: true, immediate: true});

const filterOptions = ref<Array<{
  value:any,
  label:any,
}>>(sortList)
const filterValue = ref("");

const noMore = computed(
    () => {
      return tableData.value && tableData.value.length > 0 && tableData.value.length >= pageParams.value.total
    }
);
const noData = computed(() => tableData.value && tableData.value.length === 0);
const loadDisabled = computed(() => noMore.value || noData.value || loading.value);
const handleLoad = async () => {
  console.log('handleLoad triggered, current page:', pageParams.value.page);
  pageParams.value.page += 1;
  await getQueryCited();
};

const libraryApi:any = inject<{
  updateDrawerVisible:(data:any)=>void
}>("libraryFun");
const {setReadMap} = useLibraryStore();
const readQuoteHandle = (item:any) => {
  if(!item.doc_hash)return;
  setReadMap(item);
  libraryApi.updateDrawerVisible({visible:true,data:item});
}

const onScroll = (event: Event) => {
  const target = event.target as HTMLElement;
  
  if (loading.value || noMore.value) {
    return;
  }
  
  const isAtBottom = target.scrollTop + target.clientHeight >= target.scrollHeight - 50;
  
  if (isAtBottom) {
    console.log('Scroll reached bottom, triggering load');
    handleLoad();
  }
};
</script>

<style scoped lang="less">
:deep(.el-dialog__header){
  height: auto!important;
}
.nowarp_expand{
  overflow: visible!important;
  -webkit-line-clamp: initial!important;
}
.list_box{
  height: calc(100% - 22px);
  overflow-y: auto;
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
.item_box{
  font-weight: 400;
  font-size: 12px;
  color: #414855;
  gap: 8px!important;
  justify-content: flex-start;
  cursor: pointer;
  .item_box_1{
    font-weight: 500;
    font-size: 20px;
    color: #232332;
    line-height: 24px;
    margin-bottom: 10px;
    &:hover{
      color: var(--el-color-primary);
    }
  }
  .item_box_2{
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 4px;
    .svg-icon{
      flex-shrink: 0;
    }
  }
}
.item_box_no_click{
  .item_box_1{
    &:hover{
      color: #232332;
    }
  }
}
.el-divider{
  margin: 12px 0px !important;
}
.item_box_2{
  align-items: flex-start!important;
  .svg-icon{
    margin-top: 2px;
  }
}
</style>

