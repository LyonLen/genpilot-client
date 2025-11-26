<template>
    <div class="host_box" v-show="!summaryVisible">
      <div v-if="showWrite" class="h-100%">
        <article-writing :show-back="true" @update:show-write="showWrite = $event"></article-writing>
      </div>
  
      <library-list v-if="!showWrite"
          ref="libraryRef"
          v-bind="listProps"
          :docdb_id="docdb_id"
          @select-change="selectChange"
      >
        <template v-slot:empty_desc>
          <div class="p_nodata" v-if="!isHideAction">
            <div>
              {{$t('library.subscribed.please')}}
            </div>
            {{$t('library.subscribed.ke')}}
            <span @click="emit('show-subscribe', {md5:'2-2'})">
              <!-- subscribeVisible = true; -->
              {{$t('library.subscribed.sub')}}、
            </span>
            <span @click="emit('redicet:tree','2-1')">
              {{$t('library.subscribed.search')}}
            </span>
            {{$t('library.subscribed.noLibriay')}}
            <span @click="uploadDialogVisible = true;">
              {{$t('library.my.uploadLocal')}}
            </span>
          </div>
          <div v-else>
            {{$t('copilot.noData')}}
          </div>
        </template>
        <template v-slot:left_top>
          <el-input v-model="searchQuery"
                    :prefix-icon="Search"
                    :placeholder="$t('library.subscribed.keyWord')"
                    style="width: 200px;height: 32px" clearable @change="searchQueryStatic = searchQuery;libraryRef.refresh(1)"/>
          <el-select
              v-model="filterCondition"
              :placeholder="$t('library.subscribed.contentType')"
              clearable
              style="width: 140px"
              @change="libraryRef.refresh(1)"
          >
            <el-option :label="$t('library.subscribed.pdfFull')" value="pdf"/>
            <el-option :label="$t('library.my.Abstract')" value="abstract"/>
          </el-select>
          <el-select
              v-model="searchFormData.journal"
              :placeholder="$t('library.subscribed.journal')"
              clearable
              multiple
              collapse-tags
              collapse-tags-tooltip
              style="width: 160px"
              @change="libraryRef.refresh(1)"
          >
            <el-option
                v-for="item in filterDataOptions.journals || []"
                :key="item"
                :label="item"
                :value="item"
            />
          </el-select>
          <el-select
              v-model="searchFormData.pub_years"
              :placeholder="$t('library.subscribed.publicationYear')"
              clearable
              multiple
              collapse-tags
              collapse-tags-tooltip
              style="width: 120px"
              @change="libraryRef.refresh(1)"
          >
           <el-option
                v-for="item in filterDataOptions.years || []"
                :key="item"
                :label="item"
                :value="item"
            />
          </el-select>
          <div style="display: flex; align-items: center; gap: 4px;">
            <el-input
              v-model="searchFormData.if_range.start_if"
              :placeholder="$t('library.subscribed.minImpactFactor')"
              style="width: 100px;height: 32px"
              clearable
              @change="validateImpactFactors"
          />
          <span>-</span>
          <el-input
              v-model="searchFormData.if_range.end_if"
              :placeholder="$t('library.subscribed.maxImpactFactor')"
              style="width: 100px;height: 32px"
              clearable
              @change="validateImpactFactors"
          />
          </div>
          <el-select
              v-model="searchFormData.tags"
              :placeholder="$t('library.subscribed.tags')"
              clearable
              style="width: 120px"
              multiple
              collapse-tags
              collapse-tags-tooltip
              @change="libraryRef.refresh(1)"
          >
            <el-option
                v-for="item in filterDataOptions.tags || []"
                :key="item"
                :label="item"
                :value="item"
            />
          </el-select>
         
          <el-select
              v-model="filterValue"
              :placeholder="$t('library.subscribed.Collation')"
              clearable
              style="width: 200px"
              @change="libraryRef.refresh(1)"
          >
            <el-option
                v-for="item in filterOptions"
                :key="item.value"
                :label="$t(`library.subscribed.${item.label}`)"
                :value="item.value"
            />
          </el-select>
          
        </template>
        <template v-slot:right_btn v-if="!isHideAction">
          <div style="position: relative">
            <el-button @click="batchFunHadle(['summaryBatch'],true)" >{{$t('library.subscribed.summaryHistory')}}</el-button>
          </div>
          <el-divider direction="horizontal" style="width: 1px;height: 32px;background: #EBEDF0;margin: 0 8px;" v-show="!curDb.isOffical"/>
          <el-button @click="uploadDialogVisible = true;" v-show="!curDb.isOffical">{{$t('library.my.Upload')}}</el-button>
          <el-button type="primary" @click="questionFun">
            <svg-icon
                icon="library-question"
                :size="14"
            ></svg-icon>
            {{$t("copilot.questionInDatabase")}}
          </el-button>
        </template>
        <template v-slot:action_btn>
         <span class="mid_btn">
           <template v-for="(btn,index) in options" :key="index">
              <el-dropdown v-if="btn.type === 'dropDown'"
                           :max-height="200"
                           @command="batchFunHadle(['copy',$event])">
                <el-button> {{btn.label}} </el-button>
                <template #dropdown>
                  <el-dropdown-menu>
                    <el-dropdown-item v-for="(drop,indexD) in btn.children"
                                      :key="indexD" :command="drop.value"
                                      :title="drop.label"
                    >
                      <span>{{drop.label}}</span></el-dropdown-item>
                  </el-dropdown-menu>
                </template>
              </el-dropdown>
             <el-button v-else
                 @click.stop="batchFunHadle([btn.value])">
             {{btn.label}}</el-button>
           </template>
  
         </span>
        </template>
      </library-list>
    </div>
    <quote-list :visible="quoteVisible"
                v-if="quoteVisible"
                :cur-row="curRow"
                :table-data="selsctTableData"
                :type="quoteType" @update:visible="quoteVisible = $event"></quote-list>
    <generate-summary :visible="summaryVisible"
                      v-if="summaryVisible"
                      :cur-row="curRow"
                      :use_library="true"
                      :show-history="summaryHistory"
                      :type="quoteType" @update:visible="summaryVisible = $event"
    />
    <upload-file :is-sho-btn="true" :docdb_id="docdb_id" :visible="uploadDialogVisible" v-if="uploadDialogVisible"
                 @update:visible="uploadDialogVisible = $event"
                 @close="$event && libraryRef.refresh();"> </upload-file>
  <!--  订阅管理-->
    <add-subscribe
        :visible="subscribeVisible"
        @update:visible="subscribeVisible = $event"
        :docdb_id="docdb_id"
        @close="subscribeVisible = false"
        @success-callback="subscribeVisible = false;libraryRef.refresh();emit('redicet:tree','2-2')"
    ></add-subscribe>
  </template>
  
  <script setup lang="ts">
  import {libraryServices} from "@/services";
  import {ElDivider, ElMessage, ElMessageBox} from "element-plus";
  import {computed, h, inject, nextTick, onMounted, provide, ref, toRefs, watch} from "vue";
  import {useLibraryStore} from "@/stores";
  import {storeToRefs} from "pinia";
  import QuoteList from "@/views/literature/components/quote-list.vue";
  import {sortList} from "@/views/literature/static-data/sort-list";
  import SpeedReading from "@/views/literature/components/speed-reading.vue";
  import {truncateText} from "@/views/literature/config/truncate-text";
  import UploadFile from "@/views/literature/components/upload-file.vue";
  import i18n from "@/locales";
  import router from "@/router";
  import {actionMessage} from "@/utils";
  import {highLightText} from "@/views/literature/config/highlight";
  import {Search} from "@element-plus/icons-vue";
  import {openPdf} from "@/views/literature/config/subscribe-action";
  import LibraryList from "@/views/literature/components/library-list.vue";
  import AddSubscribe from "@/views/subscribe/components/add.vue";
  import ArticleWriting from "@/views/article/article-writing.vue";
  import {cloneDeep, omit} from "lodash";
  import GenerateSummary from "@/views/literature/components/generate-summary.vue";
  //抽屉
  const libraryApi:any = inject<{
    updateDrawerVisible:(visible: boolean)=>void
  }>("libraryFun");
  const props = defineProps<{
    curDb:any,
    isHideAction?: boolean,
    searchParams?:any,
    selectconfig?: {
      notLocal: boolean
    },
    isShowHoverClass?: boolean
  }>();
  
  const emit = defineEmits(['redicet:tree','select-change','show-subscribe']);
  
  // const {docdb_id} = toRefs(props);
  const docdb_id = computed(()=>
      props.curDb.md5
  )
  //监听docdb_id
  watch(docdb_id,(val:any)=>{
    searchQuery.value = "";
    filterCondition.value = "";
    listProps.value.searchParams.inputText = "";
    summaryVisible.value = false;
    libraryStore.clearBatchParams();
    
    // AI生成：当docdb_id变化时重新加载筛选选项数据
    loadFilterOptions();
    // AI生成结束
  })
  const spacer = h(ElDivider, { direction: 'vertical' })
  const tableData = ref<any[]>([]);
  
  const searchQuery = ref("");
  const searchQueryStatic = ref("");
  const total = ref(0);
  const searchFormData = ref<any>({
    if_range: {
        "start_if": '',
        "end_if": ''
    },// AI生成：添加搜索表单数据
    pub_years:[],
    journal:[],
    tags:[]
  });
  
  // AI生成：影响因子验证方法，支持单独输入最小值或最大值，当都有值时判断大小关系
  const validateImpactFactors = () => {
    const startIf = searchFormData.value.if_range.start_if
    const endIf = searchFormData.value.if_range.end_if
    
    // 验证start_if是否为有效数字
    if (startIf !== '' && startIf !== null && startIf !== undefined) {
      const min = Number(startIf)
      if (isNaN(min)) {
        ElMessage.error(i18n.global.t('formValidate.impactFactorMinMustBeNumber'))
        searchFormData.value.if_range.start_if = ''
        return false
      }
    }
    
    // 验证end_if是否为有效数字
    if (endIf !== '' && endIf !== null && endIf !== undefined) {
      const max = Number(endIf)
      if (isNaN(max)) {
        ElMessage.error(i18n.global.t('formValidate.impactFactorMaxMustBeNumber'))
        searchFormData.value.if_range.end_if = ''
        return false
      }
    }
    
    // 如果两个值都不为空，验证大小关系
    if (startIf !== '' && endIf !== '' && startIf !== null && endIf !== null && 
        startIf !== undefined && endIf !== undefined) {
      const min = Number(startIf)
      const max = Number(endIf)
      
      if (min >= max) {
        ElMessage.error(i18n.global.t('formValidate.impactFactorMinMustBeLessThanMax'))
        searchFormData.value.if_range.end_if = ''
        return false
      }
    }
  
    // 验证通过，刷新数据
    libraryRef.value.refresh(1)
    return true
  }
  // AI生成结束
  const searchOption = ref({})
  const getTableData = async (params?:any) =>{
    showCascader.value = false;
    showWrite.value = false;
    
    // AI生成：将pub_year_range和if_range中的字符串值转换为数字
    const numericSearchData = {
      ...searchFormData.value,
      if_range: {
        start_if: searchFormData.value.if_range?.start_if ? Number(searchFormData.value.if_range.start_if) : null,
        end_if: searchFormData.value.if_range?.end_if ? Number(searchFormData.value.if_range.end_if) : null
      }
    };
    // AI生成结束
    
    searchOption.value = {
      query:searchQuery.value,
      sort_order:filterValue.value?.split("+")[1] || "",
      sort_name:filterValue.value?.split("+")[0] || '',
      is_pdf:filterCondition.value === 'pdf',
      has_abstract:filterCondition.value === 'abstract',
      ...numericSearchData,
      ...params,
      ...(props.searchParams || {})
    }
    listProps.value.searchOptions = searchOption.value;
    listProps.value.searchParams.inputText = searchQuery.value;
    const res = await libraryServices.getSummarDetails({
      docdb_id:docdb_id.value || '',
      option:searchOption.value
    });
    if(res.ret === 0) {
      tableData.value = res.docdb_info.doc_info || [];
      total.value = res.docdb_info.doc_info_count || 0;
      let data = res.docdb_info.doc_info
      if(props.selectconfig && props.selectconfig.notLocal){
        //循环data,当is_upload为true时，设置disabled为true
        data?.forEach((item:any) => {
          if (item.is_upload) {
            item.disabled = true;
          }
        });
      }
      return {
        count:res.docdb_info.doc_info_count,
        data,
        ret:0
      };
    }else {
      ElMessage.error(res.msg);
    }
  }
  const listProps = computed(()=>{
    return {
      docdb_id:docdb_id.value,
      searchParams:{
        inputText:searchQueryStatic.value
      },
      getLibraryList:getTableData,
      isShowFavorite:false,
      isShowCheckboxes:!props.curDb.isOffical,
      searchOptions: {},
      isShowHoverClass: props.isShowHoverClass
    }
  })
  
  const libraryRef = ref<any>();
  //收藏文献成功回调
  const selectSuccessCallback = (data:any,type?:string) => {
    libraryRef.value.selectSuccessCallback(data,type ||'delete');
    // 获取筛选选项数据
    loadFilterOptions();
  }
  
  const openUrl = (url:string) => {
    window.open(url);
  }
  
  //速读
  const libraryStore = useLibraryStore();
  const {
    aiQuery, search_type,batchParams
  } = storeToRefs(libraryStore);
  const curRow = ref();
  
  //引用被引用
  const quoteVisible = ref(false);
  const quoteType = ref('Cited');
  //筛选
  const filterValue = ref("pub_date+desc");
  const filterOptions = ref<Array<{
    value:any,
    label:any,
  }>>([{
    value:"pub_date+desc",
    label:"根据发表日期倒序排列"
  }/*,{
    value:"authors+asc",
    label:"根据作者正序排列"
  }*/,{
    value:"journal_full_name+asc",
    label:"根据发表期刊正序排列"
  },])
  
  //筛选全文还是pdf
  const filterCondition = ref();
  
  //isPDF
  const isPDF = ref(false);
  
  //上传文献
  const uploadDialogVisible = ref(false);
  const selsctTableData = ref<any[]>([]);
  const selectChange = (data:any) => {
    showCascader.value = false;
    selsctTableData.value = data;
  }
  //批量操作
  const batchFunHadle = (modelValue: Array<string>,history?:boolean) => {
    const action = modelValue[0];
    let curObj:any = {};
    modelValue[1] && (curObj = libraryDbList.value.find((t:any)=>t.md5 === modelValue[1]));
    if(!history){
      if(selsctTableData.value.length === 0){
        ElMessage.warning(i18n.global.t('library.lastOneLibrary'));
        return;
      }
    }
    switch (action) {
      case "quoteBatch":
        if (batchParams.value?.total !== undefined && batchParams.value.total > 20) {
          ElMessage.warning(i18n.global.t('library.my.summaryLimit',{num: 20}));
          return;
        }
        quoteVisible.value = true;
        quoteType.value = 'quoteBatch';
        break;
      case "summaryBatch":
        //如果全选为ture,总数量减去反选的数量大于20则给出提示，如果为false则手动勾选大于20则提示
        if(batchParams.value){
          const {select_list,select_all,cancel_list} = batchParams.value;
          if(batchParams.value.select_all && (total.value - cancel_list.length) > 20){
            ElMessage.warning(i18n.global.t('library.my.summaryLimit',{num: 20}));
            return;
          }else if(!batchParams.value.select_all && select_list.length > 20){
            ElMessage.warning(i18n.global.t('library.my.summaryLimit',{num: 20}));
            return;
          }
        }
        summaryVisible.value = true;
        summaryHistory.value = history as boolean;
        break;
      case "cancel":
        batchCanelFun();
        break;
      case "delete":
        deleteMetaData();
        break;
      case "copy":
        copyToElse(curObj);
        break;
    }
    showCascader.value = false;
  }
  //取消收藏
  const batchCanelFun = async () => {
    ElMessageBox({
      title: i18n.global.t("copilot.tips"),
      message: i18n.global.t("copilot.deleteBotTip"),
      showCancelButton: true,
      confirmButtonText: i18n.global.t("copilot.confirm"),
      cancelButtonText: i18n.global.t("copilot.cancel"),
      customClass: "copilot-msg-box",
    }).then(async (action) => {
      if (action !== "confirm") return;
      let doc_hashs = [];
      if(batchParams.value){
        const {select_list,select_all,cancel_list} = batchParams.value;
        doc_hashs = select_all?cancel_list:select_list;
      }
      const res = await libraryServices.docdb_cancel_favorite_batch({
        "docdb_id": docdb_id.value || '',
        "doc_hash": doc_hashs.map((item:any)=>item.doc_hash),
        'is_select_all': batchParams.value.select_all,
        ...omit(searchOption.value,['page','page_num','page_size'])
      });
      if(res.ret === 0) {
        ElMessage.success(i18n.global.t('copilot.success'));
        await libraryRef.value.refresh();
        libraryRef.value.clearSelect();
      }else {
        ElMessage.error(res.msg);
      }
    });
  }
  
  const isMounted = ref(false);
  const questionShow = ref(true);
  onMounted(()=>{
    libraryStore.clearBatchParams();
    showWrite.value = false;
    isMounted.value = true;
    setTimeout(()=>{
      questionShow.value = false;
    },5000)
    document.addEventListener('click', handleClickOutside);
  
    //监听upload-file的postmessage
    window.addEventListener('message', (event) => {
      if (event.data.type === 'closeUploadDialog') {
        uploadDialogVisible.value = false;
        libraryRef.value && libraryRef.value.refresh();
      }
    });
    
    // 获取筛选选项数据
    loadFilterOptions();
  })
  
  const {uploadFiles} = storeToRefs(libraryStore);
  //监听uploadFiles
  watch(uploadFiles, (val, oldValue, onCleanup) => {
    //判断是否是由有值变成空值de
    if (val && val.length === 0 && (oldValue && oldValue?.length>0) && !uploadDialogVisible.value) {
      libraryRef.value && libraryRef.value.refresh();
    }
  }, { immediate: true });
  
  const filterDataOptions = ref({
    journals:[],
    tags:[],
    years:[]
  });
  // AI生成：加载筛选选项数据的函数，用于调用getFilterOptions接口并更新下拉框选项
  const loadFilterOptions = async () => {
    try {
      const res = await libraryServices.getFilterOptions({
        docdb_id: docdb_id.value || ''
      });
      
      if (res.ret === 0) {
        const filterData = res.filter_options || {};
        filterDataOptions.value = filterData;
      } else {
        console.error('获取筛选选项失败:', res.msg);
      }
    } catch (error) {
      console.error('加载筛选选项出错:', error);
    }
  };
  // AI生成结束
  
  //删除数据
  const deleteMetaData = async () => {
    if(selsctTableData.value.length === 0){
      ElMessage.warning(i18n.global.t('library.lastOne'));
      return;
    }
    ElMessageBox({
      title: i18n.global.t("copilot.tips"),
      message: i18n.global.t("copilot.deleteBotTip"),
      showCancelButton: true,
      confirmButtonText: i18n.global.t("copilot.confirm"),
      cancelButtonText: i18n.global.t("copilot.cancel"),
      customClass: "copilot-msg-box",
    }).then(async (action) => {
      if (action !== "confirm") return;
      try {
        const res = await libraryServices.article_options({
          docdb_id:docdb_id.value,
          options:2,
          upload_md5:selsctTableData.value.filter((t:any)=>t.is_upload).map((t:any)=>t.doc_hash),
          pubmed_md5:selsctTableData.value.filter((t:any)=>!t.is_upload).map((t:any)=>t.doc_hash),
        });
        if(res.ret === 0){
          await libraryRef.value.refresh();
          libraryRef.value.clearSelect();
          ElMessage.success(actionMessage(i18n.global.t('library.Recommended.Remove')));
        }else {
          ElMessage.error(res.msg);
        }
      }catch (e) {
        console.error(e);
      }
    })
  };
  const postMessageFun = () => {
    window.parent.postMessage(
        {
          // 来源模块
          src: "open-drive",
          // 相关信息 成功 success 异常 异常提示
          message: "success",
          // 状态码，成功 1 异常 0
          code: 1,
          // 请求类型 刷新给 Refresh
          type: "Refresh",
        },
        "*"
    );
  };
  const showWrite = ref(false);
  const {t} = i18n.global;
  //订阅管理
  const subscribeVisible = ref(false);
  const questionFun = () => {
    if(total.value === 0 || !total.value){
      ElMessage.warning(i18n.global.t("copilot.noliterature"));
      // ElMessage.warning("文献库为空，请添加文献");
      return;
    }
    useLibraryStore().createDocdbSession(docdb_id.value)
  }
  
  const devingFun = () => {
    ElMessage.warning(i18n.global.t("copilot.deving"));
  }
  //复制a
  const {
    libraryDbList
  } = storeToRefs(libraryStore);
  const copyToElse = async (curObj?:any) => {
    let doc_hashs = [];
    if(batchParams.value){
      const {select_list,select_all,cancel_list} = batchParams.value;
      doc_hashs = select_all?cancel_list:select_list;
    }
    const res = await libraryServices.docdb_copy_db({
      option: 1,
      copy_docdb_id: docdb_id.value,
      new_docdb_id: [curObj.md5],
      // copy_doc_list: selsctTableData.value.map((t:any)=>t.doc_hash)
      copy_doc_list: doc_hashs.map((t:any)=>t.doc_hash),
      is_select_all: batchParams.value.select_all,
      ...omit(searchOption.value,['page','page_num','page_size'])
    })
    if(res.ret === 0){
      libraryRef.value.clearSelect();
      ElMessage.success(i18n.global.t('copilot.success'));
    }else {
      ElMessage.error(res.msg);
    }
  }
  const showCascader = ref(false);
  const options = computed(()=> {
    return [
      {value: 'summaryBatch', label: t('library.host.generateSummary')},
      {value: 'quoteBatch', label: t('library.host.quote')},
      {value: 'cancel', label: t('library.subscribed.deleteSc')},
      {
        value: 'copy',
        label: t('library.subscribed.copyTo'),
        type:"dropDown",
        children: libraryDbList.value.map((item:any)=>{
          return {
            value: item.md5,
            label: item.title
          }
        })
      }
    ]
  })
  const handleClickOutside = (event:any) => {
  // 检查点击的地方是不是 cascader 面板外部
    const cascaderPanel = document.querySelector('.batch_popper');
    if (cascaderPanel && !cascaderPanel.contains(event.target)) {
      // 如果点击的地方不是面板内部，隐藏面板
      showCascader.value = false;
    }
  }
  
  //生成综述
  const summaryVisible = ref(false);
  const summaryHistory = ref(false);
    
  defineExpose({
    selectSuccessCallback
  })
  
  provide("dataBaseApi", {
    closeUploadDialog:()=> {
      uploadDialogVisible.value = false;
    },
  })
  </script>
  
  <style scoped lang="less">
  @import "@/styles/inter-library.less";
  .top_action{
    position: relative!important;
    display: flex;
    justify-content: space-between;
    top: 0px!important;
    margin-bottom: 8px;
    .top_action_left{
      display: flex!important;
      align-items: center;
      gap: 8px;
    }
  }
  :deep(.el-input__inner){
    height: 32px;
  }
  .top_action_right{
    display: flex;
    align-items: center;
    gap: 8px;
  }
  :deep(.el-button+.el-button){
    margin-left: 0px;
  }
  .item_box_content{
    display: flex;
    gap: 8px;
    .left_check_box{
      display: flex;
      align-items: center;
    }
    .right_main{
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 16px;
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
      height: 13px!important;;
    }
    font-size: 12px!important;
    color: #FFFFFF!important;
    display: inline-flex!important;
    align-items: center!important;
    padding-left: 4px!important;
  }
  :deep(.p_nodata){
    font-size: 14px;
    color: #939CAB;
    line-height: 22px;
    margin: 0px;
    //margin-top: -20px;
    text-align: center;
    span{
      color: var(--el-color-primary);
      cursor: pointer;
    }
  }
  :deep(.el-empty__description){
    display: none;
  }
  .nodata_box{
    border: 0px;
  }
  .fix_icon{
    z-index: 999;
    position: fixed;
    bottom: 24px;
    right: 24px;
    background: #FFFFFF;
    box-shadow: 0px 2px 8px 0px rgba(35,35,50,0.2);
    border-radius: 16px;
    //padding: 8px 16px;
    cursor: pointer;
    padding: 2px;
    display: inline-flex;
    align-items: center;
    background: linear-gradient( 90deg, #FE9FF3 0%, #AA9BFF 34%, #94F3FF 66%, #3499FF 100%);
    .text_span{
      border-radius: 16px;
      padding: 2px 8px;
      background: #ffffff;
      //height: 26px;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      color: #1890FF;
      line-height: 12px;
    }
  }
  .bbx_btn{
    //background-image:  url("@/assets/svgIcons/copilot/bbx02.svg");
    //background-size: 200% 100%;
    //background-repeat: no-repeat;
    //background-position: center;
    font-size: 12px;
    color: #1890FF;
    padding: 0px;
    background: linear-gradient( 90deg, #FE9FF3 0%, #AA9BFF 34%, #94F3FF 66%, #3499FF 100%);
    :deep(span){
      width: 96%;
      background: #ffffff;
      height: 26px;
      display: inline-flex;
      align-items: center;
      padding: 8px 15px;
    }
  }
  .cursor-pointer{
    position: absolute;
    left: 16px;
    top: 22px;
    z-index: 1000;
  }
  .host_box{
    position: relative;
  }
  .full_decode_btn{
    background: linear-gradient(to right, #D1A6FF, #3747FD);
    color: #ffffff;
  }
  :deep(.el-cascader-panel){
    box-shadow: var(--el-cascader-menu-shadow);
    border: 0px;
    position: absolute;
    z-index: 1;
    background: #ffffff;
    .el-scrollbar{
      &:nth-child(1){
        /* margin-right: 20px; */
        border: 0px;
      }
      &:nth-child(2){
        border-left: 3px solid #EBEDF0;
      }
      width: 120px;
      min-width: 120px;
      .el-cascader-node{
        padding: 0px 8px;
        .el-cascader-node__prefix{
          display: none;
        }
      }
      .el-cascader-menu__wrap{
        height: 147px;
      }
    }
    .el-cascader-node:not(.is-disabled):focus, .el-cascader-node:not(.is-disabled):hover{
      background-color: var(--el-menu-hover-bg-color);
      color: var(--el-menu-hover-text-color);
      outline: none;
    }
  }
  .mid_btn{
    margin-left: 8px;
    display: inline-flex;
    gap: 8px;
  }
  :deep(table) {
    border-collapse: separate;
    width: 100%;
    border-spacing: 0;
    border: 1px solid #ebedf0;
    border-radius: 4px;
    white-space: nowrap;
    overflow-x: auto;
  
    tbody tr:nth-child(2n) td {
      background-color: #ebedf099;
    }
  
    th,
    td {
      padding: 8px;
      vertical-align: middle;
      text-align: left;
      max-width: 448px;
      white-space: normal;
      box-sizing: border-box;
    }
  
    /* 为表头添加样式 */
    th {
      background-color: #ebedf099;
      font-weight: bold;
    }
  
    /* 为单元格添加样式 */
    td {
      white-space: pre-wrap; /* 保留空白符序列 */
      word-break: break-word; /* 长单词自动换行 */
    }
  }
  
  :deep(.el-dropdown-menu__item) {
    span{
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      width: 200px;
    }
  }
  </style>