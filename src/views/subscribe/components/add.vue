<template>
    <el-dialog
        :title="$t('library.subscribed.manage')"
        v-model="subscribeVisible"
        v-if="subscribeVisible"
        width="720px"
        top="25vh"
        destroy-on-close
        append-to-body
        :close-on-click-modal="false"
    >
  
      <el-form :model="formData" ref="formRef"
               label-width="auto"
               :rules="addDocLibRules"
      >
        <div class="and_span">and</div>
        <div class="if_box">
          <el-form-item  prop="journal"
                         :label="$t('library.subscribed.condition')"
                         :style="{flex: formData.type !== 'IF'?'1 1 182px':'0 1 160px'}">
            <div class="inline_form_item">
              <el-select
                  v-model="formData.type"
                  placeholder="请选择"
                  style="width: 100px;flex-shrink: 1;"
                  @change="switchType"
              >
                <el-option :label="$t('library.host.periodical')" value="期刊"/>
                <el-option label="IF" value="IF"/>
              </el-select>
              <template v-if="formData.type !== 'IF'">
                <el-select-v2
                    v-model="formData.journal"
                    multiple
                    filterable
                    remote
                    :remote-method="getJournalList"
                    clearable
                    :props="{
                      label: 'journal_full_name',
                      value: 'journal_full_name'
                    }"
                    :options="journalOptions"
                    :loading="topicLoading"
                    :placeholder="$t('library.my.keywordSearch')"
                    class="hasAddicon_select"
                    style="width: calc(100% - 100px);"
                />
              </template>
            </div>
          </el-form-item>
          <el-form-item v-if="formData.type === 'IF'" prop="if_min" class="inline_form_item_If">
            <el-input v-model="formData.if_min"
                      @input="formData.if_min = formData.if_min.replace(/[^\d]/g,'')"
                      :placeholder="$t('copilot.pleaseInput') + $t('library.my.min')" style="width:100%;"/>
          </el-form-item>
  
          <el-form-item v-if="formData.type === 'IF'"
                        label="-"
                        prop="if_max" class="inline_form_item_If">
            <el-input v-model="formData.if_max"
                      @input="formData.if_max = formData.if_max.replace(/[^\d]/g,'')"
                      :placeholder="$t('copilot.pleaseInput') + $t('library.my.max')" style="width:100%;"/>
          </el-form-item>
        </div>
        <el-form-item prop="mesh" :label="$t('library.subscribed.keyWordText')">
          <el-select-v2
              v-model="formData.mesh"
              multiple
              filterable
              remote
              :remote-method="getTopicList"
              clearable
              :options="topicOptions"
              :loading="topicLoading"
              :props="{
                label: 'descriptor_name',
                value: 'descriptor_name',
              }"
              :reserve-keyword="false"
              :placeholder="$t('library.my.keywordSearch')"
              @blur="topicOptions = []"
              @input="keyWordInputVal = $event.target.value"
              @keyup.enter="()=>addTagFun()"
              class="hasAddicon_select hasAddicon_select_add"
          /> <!--collapse-tags
          collapse-tags-tooltip
          :max-collapse-tags="5"-->
          <span @click="()=>addTagFun()" class="select_inner_icon">
          <el-icon><Plus /></el-icon>
        </span>
        </el-form-item>
        <el-form-item label=" ">
          <div class="footer_tips">
            <div>{{$t("library.subscribed.addSbTips")}}</div>
            <div>{{$t("library.subscribed.addSbTips1")}}</div>
          </div>
        </el-form-item>
      </el-form>
  
      <template #footer>
        <el-button @click="subscribeVisible = false">{{$t('copilot.cancel')}}</el-button>
        <el-button type="primary" @click="confirmSubmit">{{$t('copilot.confirm')}}</el-button>
      </template>
    </el-dialog>
  </template>
  
  <script setup lang="ts">
  import {computed, onMounted, ref} from 'vue'
  import {libraryServices} from "@/services";
  import {ElMessage} from "element-plus";
  import i18n from "@/locales";
  import router from "@/router";
  import {cloneDeep} from "lodash";
  import {requireMessage} from "@/utils";
  
  const emit = defineEmits(["update:visible","success-callback"])
  const props = defineProps<{
    visible:boolean,
    docdb_id:string
  }>();
  const {t} = i18n.global;
  const switchType = (val:any) => {
    if((val === 'IF' && formData.value.journal.length !== 0)
        || (val === '期刊' && (formData.value.if_min || formData.value.if_max) )){
     ElMessage.warning(t("library.subscribed.autoSubTips"))
    }
    formData.value.journal = [];
    formData.value.if_min = '';
    formData.value.if_max = '';
    formRef.value.clearValidate()
  }
  const subscribeVisible = computed({
    get: () => props.visible,
    set: (val) => {
      if(!val){
        //关闭时清空数据
        formData.value = {
          type:"IF",
          mesh:[],
        }
      }
      emit("update:visible",val);
      return val;
    }
  });
  const formData = ref<any>({
    type:"期刊",
    mesh:[],
    if_min:"",
    if_max:"",
    journal:[]
  });
  const addDocLibRules = computed(() => ({
   /* mesh:[
      {
        required: true,
        trigger: "change",
        message: requireMessage(i18n.global.t('library.subscribed.keyWordText')),
      },
    ],*/
    if_min: [
      // { required: true, message: '请输入最小值', trigger: 'change' },
      {
        validator: minValueValidator, // 自定义验证函数
        trigger: 'change',
      }
    ],
    if_max: [
      // { required: true, message: '请输入最大值', trigger: 'change' },
      {
        validator: maxValueValidator, // 自定义验证函数
        trigger: 'change',
      }
    ]
  }));
  
  //获取订阅
  const getSubscribe =  async (page?:number) => {
    const res = await libraryServices.docdb_subscription_get_table({
      type:'all'
    })
    if (res.ret === 0) {
      const {IF_max, IF_min,query} = res.data;
      // 拆分查询字符串
      // 使用正则表达式匹配目标字符串
      const taRegex = /([^(or)]+)\[ta\]/g;  // 用于匹配带 [ta] 的文本，确保不包含 "or"
      //eslint-disable-next-line
      const mhRegex = /([^\[\(]+)\[mh\]/g;  // 用于匹配带 [mh] 的文本，确保不包含 "or"
      // 用于存储结果的数组
      let taArray = [];
      let mhArray = [];
      // 提取 [ta] 标签的内容
      let match;
      // while ((match = taRegex.exec(query)) !== null) {
      //   taArray.push(match[1].trim());  // 将匹配到的内容添加到 taArray 中，去除多余空格
      // }
      const pattern = /\(?([^[\]]+)\[ta\]/g;
  
      taArray = [...query.matchAll(pattern)].map(match => match[1].trim().trim());
      //循环taArray，只要已‘or ’开头的都去掉‘or ’
      taArray = taArray.map((item:any)=>{
        if(item.startsWith('or ')){
          return item.replace('or ','').trim();
        }else {
          return item;
        }
      })
  
      // 提取 [mh] 标签的内容
      while ((match = mhRegex.exec(query)) !== null) {
        mhArray.push(match[1].trim());  // 将匹配到的内容添加到 mhArray 中，去除多余空格
      }
      //循环taArray，只要已‘or ’开头的都去掉‘or ’
      mhArray = mhArray.map((item:any)=>{
        if(item.startsWith('or ')){
          return item.replace('or ','').trim();
        }else {
          return item;
        }
      })
      formData.value.journal = taArray;
      formData.value.mesh = mhArray;
  
      // if(!query)return;
      if (query?.indexOf('and')!==-1) {
        formData.value.type = '期刊';
      } else {
        formData.value.type = 'IF';
      }
      IF_max && (formData.value.if_max = IF_max);
      IF_min && (formData.value.if_min = IF_min);
      //如果mhArray为undefine且IF_max，IF_min都为0时， formData.value.type = '期刊';
      mhArray.length === 0 && !IF_max && !IF_min && (formData.value.type = '期刊');
    }
  }
  
  onMounted(async ()=>{
    // await getSubscribe();
  })
  // 自定义最大值校验函数
  const minValueValidator = (rule:any,value:any,callback:any) => {
    if (formData.value.if_max !== '' && formData.value.if_max !== null && value !== null
        && (value*1 >= formData.value.if_max*1)) {
      callback(new Error('IF最小值不能大于最大值'));
    } else {
      callback(); // 校验通过
    }
  }
  const maxValueValidator = (rule:any,value:any,callback:any) => {
    if (formData.value.if_min !== '' && formData.value.if_min !== null && value !== null
        && (value*1 <= formData.value.if_min*1)) {
      callback(new Error('IF最小值不能大于最大值'));
    } else {
      callback(); // 校验通过
    }
  }
  const topicOptions = ref<any[]>([]);
  
  //获取主题下拉框内容
  const topicLoading = ref(false);
  const getTopicList = async (aggregateFieldValue: string) => {
    if(!aggregateFieldValue)return;
    topicLoading.value = true;
    const res = await libraryServices.docdb_mesh_search({
      query:aggregateFieldValue
    });
    topicLoading.value = false;
    if(res.ret === 0){
      res.data && (topicOptions.value = res.data);
    }else {
      ElMessage.error(res.msg);
    }
  }
  const journalOptions = ref<any[]>([]);
  //获取期刊
  const getJournalList = async (aggregateFieldValue: string) => {
    if(!aggregateFieldValue)return;
    topicLoading.value = true;
    const res = await libraryServices.docdb_journal_search({
      query:aggregateFieldValue
    });
    topicLoading.value = false;
    if(res.ret === 0){
      res.data && (journalOptions.value = res.data);
    }else {
      ElMessage.error(res.msg);
    }
  }
  // 关键词
  const keyWordInputVal = ref("");
  const addTagFun = () => {
    //keyWordInputVal.value为空则返回
    if(!keyWordInputVal.value)return;
    // console.log('addTagFun')
    formData.value.mesh.push(keyWordInputVal.value);
  }
  
  const formRef = ref();
  const confirmSubmit = () =>{
    if(!formRef.value)return;
    formRef.value.validate((valid:any) => {
      if (valid) {
        addSubscription();
      } else {
        console.log('error submit!')
      }
    })
  }
  
  //添加订阅
  const addSubscription = async () => {
    const params = cloneDeep(formData.value);
    params.if_min = Number(params.if_min);
    params.if_max = Number(params.if_max);
    const res = await libraryServices.docdb_subscription_manage(params)
    if(res.ret === 0) {
      ElMessage.success(i18n.global.t('copilot.success'));
      emit("success-callback",{
        type:"add",
        data:res.data
      });
      subscribeVisible.value = false;
    }else {
      ElMessage.error(res.msg);
    }
  }
  </script>
  
  <style scoped lang="less">
  
  .select_inner_icon{
    position: absolute;
    right: 12px;
    top: 3px;
  }
  .hasAddicon_select{
    :deep(.el-select__suffix){
      width: 15px;
      height: 20px;
      //margin-right: 20px;
      //margin-top: 3px;
      position: sticky;
      top: 3px;
      right: 0px;
    }
    :deep(.el-select__wrapper){
      max-height: 93px;
      overflow-y: auto;
      align-items: start;
      //border-radius: unset;
      //box-shadow: unset;
      //background-color: unset;
      .el-select__selection{
        padding-right: 36px;
      }
    }
    //max-height: 93px;
    //overflow-y: auto;
    //background-color: var(--el-fill-color-blank);
    //border-radius: var(--el-border-radius-base);
    //box-shadow: 0 0 0 1px var(--el-border-color) inset;
    //&:hover{
    //  box-shadow: 0 0 0 1px #0FA091 inset;
    //}
    &.hasAddicon_select_add{
      :deep(.el-select__suffix){
        right: 20px;
      }
    }
  }
  
  .el-form{
    position: relative;
  }
  .and_span{
    position: absolute;
    top:34px;
    left: 24px;
    font-weight: 400;
    font-size: 14px;
    color: #BEC4CD;
    line-height: 14px;
  }
  .footer_tips{
    font-weight: 400;
    font-size: 12px;
    color: #939CAB;
    line-height: 18px;
    margin-top: -10px;
    div{
      position: relative;
      padding-left: 8px;
      &::before{
        width: 2px;
        height: 2px;
        border-radius: 50%;
        background: #939CAB;
        content: ' ';
        display: block;
        position: absolute;
        left: 0px;
        top: 8px;
      }
    }
  }
  .if_box{
    display: flex;
    gap: 8px;
    align-items: center;
    width: 100%;
    .form_item_input{
      display: flex;
      align-items: center;
      gap: 8px;
      width: 100%;
      :deep(.el-input){
        flex:1;
      }
    }
    :deep(.el-form-item){
      flex: 1;
    }
    .inline_form_item_If{
      flex: 1;
      :deep(.el-form-item__label-wrap){
        margin-left: 0px!important;
        .el-form-item__label{
          &::before{
            content: ''!important;
          }
          padding: 0px;
          padding-right: 8px;
          width: 14px!important;
        }
      }
    }
  }
  .inline_form_item{
    display: flex;
    align-items: center;
    width: 100%;
    gap: 8px;
  }
  </style>