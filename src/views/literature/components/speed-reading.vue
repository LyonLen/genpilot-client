<template>
  <div ref="innerRef" v-html="htmlContent" :class="['speed_details',aiComplete && 'complete']"></div>
</template>

<script setup lang="ts">
import {computed, nextTick, onMounted, ref, toRefs, watch} from "vue";
import i18n from "@/locales";
import {libraryServices} from "@/services";
import {checkIsJSON, md} from "@/utils";
import {
  creatSSE,
  handleData,
  handleStop
} from "@/views/literature/config/speed-reading-utils";
const props = defineProps<{
  curRow:any
}>();

const speedRef = ref();
const innerRef = ref();
const curLang = ref((i18n.global.locale.value === 'en'?'en':'zh'));
onMounted(()=>{
  curLang.value = props.curRow.readLang;
  getData(languageMap.value[props.curRow.readLang]);
  //监听语言切换
  window.onmessage = (e: any) => {
    if(e.data.src === 'switch_lang'){
      curLang.value = e.data.lang === 'en'?'en':'zh';
      getData();
    }
  }
})
const htmlContent = ref();
const htmlContentAbs = ref();
const scrollDown = () => {
  // speedRef.value.scrollTop = speedRef.value.scrollHeight;
};

const loadingText = computed(
    () =>
        `<div style="padding-right:25px;"><span id="dot"></span></div>`
);


const absComplete = ref(false);
const aiComplete = ref(false);
const isHc= ref(false);//是否是缓存
const languageMap = ref({
  'en': 'zh',
  'zh': 'en',
  'zh-CN': 'en',
  // 添加更多语言和对应的值...
});

watch(()=>props.curRow,()=>{
  getData(languageMap.value[props.curRow.readLang]);
});
const getData = async (lang?:string) => {
  handleStop();
  htmlContent.value = loadingText.value;
  lang && (curLang.value = languageMap.value[lang] || lang);
  //先请求缓存数据
  const res = await libraryServices.docdb_get_speed_reading({
    doc_hash:props.curRow.doc_hash || props.curRow.md5,
    language: curLang.value || 'zh',
  })
  if(res.ret === 0 && res.data && checkIsJSON(res.data)){
    isHc.value = true;
    const resData = JSON.parse(res.data);
    handleData(resData,(htmlValue:any)=>{
      htmlContent.value = htmlValue.htmlInfo
      if(htmlValue.complete){
        aiComplete.value = true;
      }
    })//md.render(resData.quick_read);
    // htmlContentAbs.value = md.render(resData.abstract);
    // nextTick(()=>{scrollDown();})
    return;
  }
  isHc.value = false;
  //请求摘要
  creatSSE('/chat_svr/docdb_paper_quick_read',
      {
        doc_hash:props.curRow.doc_hash || props.curRow.md5,
        language:  curLang.value || 'zh',
        subject:"quick_read"
      },
      (htmlValue:any)=>{
        htmlContent.value = htmlValue.htmlInfo
        if(htmlValue.complete){
          aiComplete.value = true;
        }
      },
      scrollDown,
  )
}

defineExpose({
  scrollDown,
  getData
})
</script>

<style scoped lang="less">
@import "@/styles/markdown.less";
:deep(.hljs) {
  background: #f3f5f7;
  border-radius: 0 0 4px 4px;
}

:deep(blockquote) {
  color: #939cab;
  border-left: 2px solid #bec4cd;
  padding-left: 8px;
  margin-left: 0;
  font-size: 14px;
  margin: 0 0 4px;
}
.content_box{
  //height: 300px;
  overflow: auto;
  background: #F3F5F7;
  border-radius: 4px;
  padding: 24px;
  padding-bottom: 0px;
  padding-top: 8px;
  box-sizing: border-box;
  .footer{
    position: sticky;
    bottom: 0px;
    padding-bottom: 24px;
    background: #F3F5F7;
    //background: #ffffff;
    display: inline-flex;
    width: 100%;
    text-align: right;
    cursor: pointer;
    align-items: center;
    justify-content: end;
    font-size: 12px;
    color: #939CAB;
    gap: 4px;
  }
}
.abs_div{
  display: flex;
  align-items: flex-start;
  label{
    color: #232332;
    font-weight: bold;
    white-space: nowrap;
    margin-top: 14px;
  }
}
:deep(.el-divider){
  margin: 0px;
  margin-bottom: 16px;
}
.mid_info{
  display: flex;
  align-items: center;
  font-weight: bold;
  font-size: 16px;
  color: #232332;
  gap: 8px;
  margin-bottom: 16px;
}
:deep(.complete) {
  .typing::after {
    display: none;
  }
}

.speed_details{
  //font-weight: 500;
  font-size: 14px;
  color: #232332;
  line-height: 22px;
  height: 100%;
  overflow: auto;
  :deep(h2){
    font-weight: bold;
    font-size: 16px;
    color: #232332;
    line-height: 16px;
    //display: inline-flex;
    //width: 140px;
    margin: 0px;
    //padding: 0px;
  }
  :deep(p){
    font-size: 14px;
    color: #232332;
  }
  :deep(ul){
    list-style: none!important;
    margin: 8px 0px 24px 0px;
    //display: inline-flex;
    padding: 0px;
    flex-direction: column;
    li{
      font-size: 14px;
      color: #414855;
      line-height: 20px;
    }
  }
}
</style>