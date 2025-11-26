<template>
<div :class="['details_box',{'has_back':readMap.size > 1}]" @click="handleElseClick">
  <el-tabs v-model="activeName" class="demo-tabs" @tab-click="handleClick">
    <el-tab-pane label="基本信息" name="info">
      <template #label>
        <svg-icon v-if="readMap.size > 1"
                  icon="copilot-ssfh02"
                  :size="24"
                  class="goback_icon"
                  @click="goBackPre"
        ></svg-icon>
        {{$t("library.subscribed.baseInfo")}}
      </template>
      <details-base  v-if="activeName === 'info'"
        :cur-library-info="curLibraryInfoDm"
      ></details-base>
                    <!-- @update-tags="handleUpdateTags" -->
    </el-tab-pane>
    <el-tab-pane :label="$t('library.subscribed.quoteLibrary')" name="second">
      <quote-list-cited ref="citedRef"
          :cur-row="curLibraryInfoDm"
          type="Cited"></quote-list-cited>
    </el-tab-pane>
    <el-tab-pane :label="$t('library.host.quote')" name="third">
      <quote-list :cur-row="curLibraryInfoDm"
                  ref="quoteRef"
                  type="quote"
                  @update:quote ="updateQuote"></quote-list>
    </el-tab-pane>
    <el-tab-pane :label="$t('library.host.aispeed')" name="fourth">
      <speed-reading ref="speedRef" v-if="activeName === 'fourth'"
          :cur-row="curLibraryInfoDm"></speed-reading>
    </el-tab-pane>
<!--    <el-tab-pane :label="$t('library.host.mindMap')" name="five">
      <mind-map ref="speedRef"
                v-if="activeName === 'five'"
                :cur-library-info="curLibraryInfoDm"
      ></mind-map>
    </el-tab-pane>-->
  </el-tabs>

  <div class="fix_icon" v-show="!isMobile">
    <el-space wrap :size="16" :spacer="spacer">
      <div class="item_box_5_2" @click.prevent="summaryVisible = true;">
        <span  style="cursor: pointer;" v-if="curLibraryInfoDm?.is_collected || curLibraryInfoDm?.is_upload">
          <svg-icon
              icon="copilot-yishoucang"
              :size="16"
          ></svg-icon>
          {{$t('library.host.Bookmarked')}}
        </span>
        <template v-else>
            <span @mouseover="curLibraryInfoDm && (curLibraryInfoDm.favoriteActive = true)"
                  @mouseleave="curLibraryInfoDm && (curLibraryInfoDm.favoriteActive = false)">
               <svg-icon
                   :icon="!curLibraryInfoDm?.favoriteActive?'copilot-favorite-default':'copilot-favorite-check'"
                   :size="16"
               ></svg-icon>
              {{$t('library.host.Favorite')}}
            </span>
        </template>
      </div>
      <div class="item_box_5_2" v-if="(activeName === 'third' || activeName === 'fourth') && isShowQuoteBtn">
        <span v-if="activeName === 'third'" @click="quoteRef.copyPath();">
             <svg-icon
                 icon="copilot-copy"
                 :size="16"
             ></svg-icon>
            {{ $t("copilot.copy") }}
        </span>
        <span v-if="activeName === 'fourth'" @click="
          (curLibraryInfoDm && (curLibraryInfoDm.readLang = languageMap[curLibraryInfoDm?.readLang || 'zh']));
          speedRef.getData(languageMap[curLibraryInfoDm?.readLang]);
        ">
          <svg-icon
              icon="copilot-traslate"
              :size="16"
          ></svg-icon>
          {{$t('library.host.translate')}}{{ $t('library.host.'+ languageMap[curLibraryInfoDm?.readLang || 'zh'])}}
        </span>
      </div>
      <div class="item_box_5_2" 
      v-if="activeName === 'third' 
      && isShowQuoteBtn 
      && !curLibraryInfoDm?.is_upload
      && curLibraryInfoDm?.journal !== 'bioRxiv'">
        <el-button
            link
            :loading="downloadLoading"
            @click="downloadNbib"
        >
          <svg-icon
              v-if="!downloadLoading"
              icon="copilot-traslate"
              :size="16"
          ></svg-icon>
          {{$t("library.host.downloadNbib")}}
        </el-button>
      </div>
      <div class="item_box_5_2" v-if="activeName === 'third' && isShowQuoteBtn" >
        <apply-article ref="applyArticleRef"
                       :cur-library="curLibraryInfoDm"
                       :visible="applyArticleVisible"
                       @update:visible="applyArticleVisible = $event"
        >
        </apply-article>
      </div>
    </el-space>
  </div>
</div>
  <collect-doc-dialog :visible="summaryVisible" :collect-doc-data="curLibraryInfoDm" v-if="summaryVisible"
                      @update:visible="summaryVisible = $event"
                      @select-callback="selectSuccessCallback"
  />
<!--  <apply-article :visible="addArticleVisible"
     @update:visible="addArticleCallback"/>-->
</template>

<script setup lang="ts">
import {computed, h, inject, nextTick, onMounted, provide, ref, toRefs, watch} from "vue";
import {DropdownInstance, ElButton, ElDivider, ElMessage, TabsPaneContext} from "element-plus";
import QuoteList from "@/views/literature/components/quote-list.vue";
import SpeedReading from "@/views/literature/components/speed-reading.vue";
import DetailsBase from "@/views/literature/components/details-base.vue";
import mindMap from "@/views/literature/components/mind-map.vue";
import {useCopilotStore, useLibraryStore} from "@/stores";
import {storeToRefs} from "pinia";
import {cloneDeep} from "lodash";
import UploadFileInDetails from "@/views/literature/components/upload-file-in-details.vue";
import CollectDocDialog from "@/views/literature/components/collect-doc-dialog.vue";
import i18n from "@/locales";
import QuoteListCited from "@/views/literature/components/quote-list-cited.vue";
import {useArticle} from "@/views/article/components/hooks/useArticle";
import { useRouter } from "vue-router";
import ApplyArticle from "@/views/literature/components/apply-article.vue";
import {Writing} from "@/types";
import {chatService} from "@/services";
import {libraryServices} from "@/services";
const spacer = h(ElDivider, { direction: 'vertical' })
const languageMap = ref({
  'en': 'zh',
  'zh': 'en',
  'zh-CN': 'en',
  // 添加更多语言和对应的值...
});
const quoteRef = ref();
const citedRef = ref();
const speedRef = ref();
const dropdown1 = ref<DropdownInstance>();
const libraryStore = useLibraryStore();
const {readMap,curDataDb} = storeToRefs(libraryStore);
const props = defineProps<{
  curLibraryInfo: any
}>();
const {curLibraryInfo:curLibraryInfoDm} = toRefs(props);
const activeName = ref('info');
const handleClick = (tab: TabsPaneContext, event: Event) => {
  console.log(tab, event)
}

watch(()=>curLibraryInfoDm.value?.doc_hash,()=>{
  activeName.value = '';
  setTimeout(()=>{
    activeName.value = 'info'
  },100);
})

//抽屉
const libraryApi:any = inject<{
  updateDrawerVisible:(data:any)=>void
}>("libraryFun");
const goBackPre = () =>{
  nextTick(()=>{
    if(!curLibraryInfoDm.value)return;
    //查找当前文献的setReadMap上一篇文献
    const previousKey = findPreviousKey(curLibraryInfoDm.value.doc_hash);
    const keyToUse = previousKey || curLibraryInfoDm.value.doc_hash;
    console.log('Using key:', keyToUse);  // 调试用
    libraryApi.updateDrawerVisible({visible:true,data:cloneDeep(readMap.value.get(keyToUse))});
    libraryStore.setReadMap(curLibraryInfoDm.value);
  })
}

function findPreviousKey(targetKey:string) {
  let previousKey = null; // 存储上一个key
  let foundTarget = false;
  // 遍历Map，获取每个键值对
  for (let [key, value] of readMap.value) {
    if (foundTarget) {
      return previousKey; // 返回找到的前一个key
    }
    if (key === targetKey) {
      foundTarget = true; // 找到目标key
    }else {
      previousKey = key; // 更新上一个key
    }
  }
  return previousKey; // 如果没有找到目标key，返回null
}
const isZhCn = computed(() => i18n.global.locale.value === "zhCn");
//监听isZhCn变化
watch(()=>isZhCn.value,(val)=>{
  curLibraryInfoDm.value && (curLibraryInfoDm.value.readLang = val?'zh':'en');
}, {immediate: true,deep:true})
//收藏
const summaryVisible = ref(false);
const emit = defineEmits(['update:curDb'])
const selectSuccessCallback = (data:any) => {
  nextTick(()=>{
    if(curLibraryInfoDm.value){
      curLibraryInfoDm.value.is_collected = data[0].is_collected;
      curLibraryInfoDm.value.collect_list = data[0].collect_list;
    }
    emit("update:curDb",data)
  })
}

// // 处理details-base更新标签的事件
// const handleUpdateTags = (data: any) => {
//   // 转发事件到父组件(dateBase/index.vue)
//   curLibraryInfoDm.value.tag = data.tag;
//   emit('update:curDb', [data],'update');
// }

//一键应用
const copilotStore = useCopilotStore();
const articleLoading = ref(false);
const isShowQuoteBtn = ref(false);
const updateQuote = (data:any) => {
  isShowQuoteBtn.value = data?.length > 0;
}
onMounted(async () => {
  articleLoading.value = true;
  await copilotStore.getWritings();
  articleLoading.value = false;
  window.addEventListener('click', handleElseClick);
});

const {
  writings,isMobile
} = storeToRefs(copilotStore);
const { getCurrentWriting } = useArticle();
const router = useRouter();
const addArticleVisible = ref<any>(false);
const currentWriting = ref();
const {t} = i18n.global;
//点击其他地方设置updateVisible为false
const applyArticleRef = ref();
const applyArticleVisible = ref(false);
const handleElseClick = (e:any) => {
  if (!document.querySelector('.apply_acticle_box')?.contains(e.target) && activeName.value !== 'third') {
    applyArticleRef.value?.updateVisible(false);
  }
}
const downloadLoading = ref(false);
const downloadNbib = async () => {
  downloadLoading.value = true;
  try {
    const pmids = [curLibraryInfoDm.value.pmid];
    if (!pmids || pmids.length === 0) {
      ElMessage.warning('No articles selected for download.');
      downloadLoading.value = false;
      return;
    }

    const res = await libraryServices.downloadReference({ pmids });
    const blob = new Blob([res as any], { type: 'application/octet-stream' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.download = `${curLibraryInfoDm.value.title}.nbib`;
    document.body.appendChild(link);
    link.click();
    window.URL.revokeObjectURL(link.href);
    document.body.removeChild(link);
    ElMessage.success(i18n.global.t("copilot.success"));
  } catch (error) {
    ElMessage.error('下载失败');
  } finally {
    downloadLoading.value = false;
  }
};
provide("lbProps",{
  updateQuote
})
</script>

<style scoped lang="less">
.details_box{
  margin-top: -24px;
  height: 100%;
}
.goback_icon{
  position: absolute;
  left: -38px;
  top: 9px;
  &:hover{
    cursor: pointer;
    color: var(--el-color-primary);
  }
}
:deep(.el-tabs){
  height: 100%;
  .el-tab-pane{
    height: 100%;
  }
}
:deep(.el-tabs__header){
  position: sticky;
  top: -24px;
  background: #ffffff;
  padding-top: 12px;
  margin-bottom: 0px;
  padding-bottom: 16px;
  //padding-left: 24px;
  //position: relative;
  .el-tabs__nav-wrap, .el-tabs__nav-scroll{
    overflow: visible;
  }
}
.has_back{
  :deep(.el-tabs__header){
    padding-left: 32px;
  }
}

.fix_icon{
  position: fixed;
  bottom: 14px;
  right: 24px;
  background: #FFFFFF;
  box-shadow: 0px 2px 8px 0px rgba(35,35,50,0.2);
  border-radius: 16px;
  padding: 8px 16px;
}
.item_box_5_2 span{
  display: flex;
  align-items: center;
  cursor: pointer;
  gap:4px;
  &:hover{
    color: var(--el-color-primary);
  }
}
:deep(.el-divider){
  margin: 0px;
}
:deep(.el-button.is-link){
  padding: 0px;
  color: #232332 !important;
  font-family: Roboto;
  font-size: 14px;
}
</style>