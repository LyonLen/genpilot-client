<script setup lang="ts">
import {requireMessage} from "@/utils";
import {computed, watch, ref, onMounted, toRefs} from "vue";
import {ElMessage} from "element-plus";
import AddLibrary from "@/views/literature/components/add-library.vue";
import TagsManager from "@/views/literature/components/tags-manager.vue";
import {libraryServices} from "@/services";
import {useCopilotStore,useLibraryStore} from "@/stores";
import i18n from "@/locales";

interface Props {
  visible:boolean,
  collectDocData:any,
  title?:string,
  libraryInfo?:Record<string,any>,
  type?:number
}
const props = withDefaults(defineProps<Props>(), {
  visible:false,
  collectDocData:()=>{
    return {}
  },
  title:i18n.global.t('library.Recommended.addTo'),
  libraryInfo:()=>{
    return {}
  },
  type:1
});

const {collectDocData} = toRefs(props);
const emit = defineEmits(["update:visible","selectCallback"]);
const dialogVisible = computed({
  get() {
    return props.visible;
  },
  set(visible: boolean) {
    emit("update:visible", visible);
  },
});
const libraryStore = useLibraryStore();
const dialosTitle = ref(props.title);
onMounted(async ()=>{
  if(!props.title) dialosTitle.value = i18n.global.t('library.Recommended.addTo');
  await getPage();
  if(collectDocData.value && collectDocData.value.collect_list.length !== 0)
    checkedDocList.value = collectDocData.value?.collect_list.map((c:any)=>c.docdb_id) || []
  else
    checkedDocList.value = [knowList.value.find((k:any)=>k.desc === 'Not removable')?.md5 || ""];
})

const checkedDocList = ref<any>();
const knowList = ref<any[]>([]);
const loading = ref(false);

const tagsManagerRef = ref<InstanceType<typeof TagsManager>>();
const getPage = async ()=>{
  loading.value = true;
  const res = await libraryServices.docdb_title_search({
    query: "",
    is_official:0
  });
  loading.value = false;
  if(res.ret === 0){
    const notRemovableIndex = res.data.findIndex((item:any) => item.desc === "Not removable");
    if (notRemovableIndex !== -1) {
      const notRemovableItem = res.data.splice(notRemovableIndex, 1)[0];
      res.data.unshift(notRemovableItem);
    }
    knowList.value = res.data;
  }else {
    ElMessage.error(res.msg);
  }
}

const showAddLib = ref(false);
const doSelectEvent = async () => {
  let res:any;
  if(props.type===1){
    await doCancleEvent();
    res = await libraryServices.add_favorite({
       docdb_id_list: checkedDocList.value,
       doc_data:[
         {
           doc_hash:collectDocData.value.doc_hash,
           doc_info:JSON.stringify(collectDocData.value)
         }
       ]
    });
  }else if(props.type===2){
    res= await libraryServices.docdb_copy_db({
      option:props.libraryInfo.option,
      copy_docdb_id: props.libraryInfo.copy_docdb_id,
      new_docdb_id: checkedDocList.value,
      copy_doc_list:props.libraryInfo.copy_doc_list
    })
  }
  if(res.ret === 0){
    checkedDocList.value = [];
    dialogVisible.value = false;
    collectDocData.value.is_collected = res.data[0]?.is_collected;
    collectDocData.value.collect_list = res.data[0]?.collect_list;
    if (tagsManagerRef.value && currentDocId.value) {
      try {
        await tagsManagerRef.value.saveTagsToServer(docTags.value,false,3);
      } catch (error) {
        console.error('保存标签失败:', error);
      }
    }
    ElMessage.success(i18n.global.t("copilot.success"));
  }else {
    ElMessage.error(res.msg);
  }
}

const doCancleEvent = async () => {
  const cancelIds = knowList.value.reduce((pre,cur)=>{
    if(!checkedDocList.value.includes(cur.md5))
      pre.push(cur.md5);
    return pre;
  },[])
  const res = await libraryServices.cancel_favorite({
    docdb_id_list: cancelIds || [],
    doc_hash:collectDocData.value.doc_hash,
    doc_info:JSON.stringify(collectDocData.value)
  });
  if(res.ret === 0){
    console.log("取消收藏成功",cancelIds)
  }else {
    ElMessage.error(res.msg);
  }
}

const docTags = ref<string[]>([]);
const currentDocId = computed(() => props.collectDocData?.doc_hash || '');
const loadDocumentTags = async (tags: string[]) => {
  try {
    docTags.value = tags;
  } catch (error) {
    console.error('加载文献标签失败:', error);
    docTags.value = [];
  }
};
watch(() => props.collectDocData, async (newData) => {
  if (newData?.doc_hash) {
    await loadDocumentTags(newData.tag);
  }
}, { immediate: true });

const handleTagsChange = async (newTags: string[]) => {
  docTags.value = newTags;
  if (currentDocId.value) {
    try {
    } catch (error) {
      console.error('保存标签失败:', error);
    }
  }
};

</script>
<template>
  <el-dialog :title="dialosTitle" v-model="dialogVisible" append-to-body v-if="dialogVisible">
    <span  class="text_span">{{$t('library.host.scPlace')}}</span>
    <el-select
        v-model="checkedDocList"
        :placeholder="$t('library.host.selectTip')"
        clearable
        multiple
        style="width: 500px"
        collapse-tags
        collapse-tags-tooltip
        :max-collapse-tags="3"
    >
      <el-option
          v-for="item in knowList"
          :key="item.md5"
          :label="item.title"
          :value="item.md5"
      />
    </el-select>
    
    <div class="tags-section" v-if="currentDocId" style="margin-top: 16px;display: flex;align-items: center;">
      <span class="text_span">{{$t('library.tags.libraryLabel')}}</span>
        <tags-manager
          ref="tagsManagerRef"
          v-model:tags="docTags"
          :document-id="currentDocId"
          :editable="true"
          :cur-library="collectDocData"
          :library-ids="checkedDocList"
          @tags-change="handleTagsChange"
          :autoSave="false"
        />
    </div>
    
    <template #footer>
      <el-button @click="dialogVisible = false">{{
          $t("copilot.cancel")
        }}</el-button>
      <el-button type="primary" @click="doSelectEvent();">
        {{ $t("copilot.confirm") }}
      </el-button>
    </template>
  </el-dialog>

  <el-dialog :title="$t('library.Recommended.New')"
             v-model="showAddLib"
             width="560"
             append-to-body>
    <add-library :is-select="false" @update:visible="getPage();showAddLib = $event"/>
  </el-dialog>
</template>
<style scoped lang="less">
.add-lib-btn.is-disabled {
  border-color: #f3f5f7;
  color: #ebedf0;
  background-color: #fff;
}

:deep(.el-dialog__body) {
  max-height: calc(80vh - 120px);
  overflow: auto;
}

.add_library_box{
  background: #FBFCFC;
  padding: 24px;
  margin-top: 24px;
  .add_title{
    display: flex;
    justify-content: space-between;
    margin-bottom: 16px;
    .title_text{
      font-weight: 600;
      font-size: 16px;
      color: #232332;
    }
    .icon_right{
      width: 8px;
      height: 8px;
      color: #939CAB;
    }
  }
}

:deep(.el-dialog__body){
  position: relative;
}
.empty_div{
  height: 15vh;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #939CAB;
  position: absolute;
  top: 55%;
  left: 50%;
  transform: translate(-50%,-50%);
}
.text_span{
  width: 120px;
  color: #414855;
  margin-right: 16px;
  display: inline-block;
  box-sizing: border-box;
  text-align: right;
}
.tags-manager{
  flex: 1;
  width: 0;
}
</style>

