<template>
  <div style="width: 80%;margin: 0 auto;">
    <el-upload
        ref="uploadRef" drag
        v-model:file-list="fileList"
        :auto-upload="false"
        :on-change="(file: UploadFile, fileList: UploadFiles) => fileUploadChange(file, fileList)"
        :on-exceed="handleExceed"
        :on-remove="removeFile"
        accept=".pdf"
        :limit="1"
        v-loading.fullscreen.lock="uploadBtndisabled"
        :element-loading-text="uploadTip"
        :disabled="uploadBtndisabled"
    >
      <el-icon size="24"><Upload /></el-icon>
      <div class="el-upload__text">
        <em>{{ $t("copilot.fileUpload") }}</em> /
        {{ $t("copilot.fileDrop") }}
      </div>
      <template #tip>
        <div class="tipBox">
          <div class="form_item_upload_tips">
            <ul>
              <li>{{$t("library.my.uploadTip1")}}</li>
              <li>{{$t("library.my.uploadTip2")}}</li>
              <li>{{$t("library.my.uploadTip3")}}</li>
              <li v-if="pdfDownloadStatus===1">{{ $t("library.my.uploadTip4") }}</li>
            </ul>
          </div>
        </div>
      </template>
    </el-upload>
  </div>
  <div class="el-dialog__footer" v-if="isShoBtn">
    <el-space>
      <el-button @click="cancel">{{
          $t("copilot.cancel")
        }}</el-button>
      <el-button
          :disabled="uploadBtndisabled"
          type="primary"
          @click="addFileToDataBase"
      >{{ $t("copilot.confirm") }}</el-button>
    </el-space>
  </div>
</template>
<script setup lang="ts">
import i18n from "@/locales";
import {
  type UploadFile,
  type UploadFiles,
  type UploadInstance,
  type UploadProps,
  type UploadUserFile,
  type UploadRawFile,
  ElMessage,
  genFileId,
} from "element-plus";
import {ref, toRefs} from "vue";
import { getPdfPage } from "@/utils";
import {useCopilotStore,useLibraryStore} from "@/stores";
import {storeToRefs} from "pinia";
import {libraryServices} from "@/services";

const pages = ref(0);
const uploadTip= ref(i18n.global.t("library.my.uploadingTip"));
const fileList =ref<UploadUserFile[]>([]);
const LIMIT_PAGE = 100;
const props = defineProps<{
  isShoBtn?: boolean;
  docdb_id?: string | undefined;
  curLibrary:any
}>()
const {isShoBtn} = toRefs(props);
const handleExceed: UploadProps['onExceed'] = (files) => {
  uploadRef.value!.clearFiles()
  const file = files[0] as UploadRawFile
  file.uid = genFileId()
  uploadRef.value!.handleStart(file)
}
const fileUploadChange = async (file: UploadFile, list: UploadFiles) => {
  if (!list.length) {
    fileList.value = [];
    return;
  }
  uploadBtndisabled.value = true;
  try {
    const isPDF = file.raw!.type === "application/pdf";
    const isLt30M = (file.size as number) / 1024 / 1024 < 100;
    if (!isPDF) {
      ElMessage.error(i18n.global.t("copilot.PdfOnly"));
      fileList.value.pop();
      uploadBtndisabled.value = false;
      return;
    }
    if (!isLt30M) {
      ElMessage.error(i18n.global.t("copilot.sizeLimit"));
      fileList.value.pop();
      uploadBtndisabled.value = false;
      return;
    }
    const pdfPages = await getPdfPage(file.raw as any);
    if (pdfPages < 0) {
      fileList.value.pop();
      uploadBtndisabled.value = false;
      return;
    } else if (pdfPages === 0) {
      ElMessage.error(i18n.global.t("copilot.pageError"));
      fileList.value.pop();
      uploadBtndisabled.value = false;
      return;
    }
    handleStart(true);
    pages.value = pdfPages;
    pages.value = 1;

    console.log(fileList,'chakans');
    handleDocUpload(file);
  }catch (e) {
    ElMessage.error("上传出错，请重新上传");
    handleStart(false);
  }
};

const removeFile = (file: UploadFile, list: UploadFiles) => {
  uidMap.get(file.uid) && upload_md5_list.value.splice(upload_md5_list.value.indexOf(uidMap.get(file.uid)), 1);
}

const cancel=()=>{
  emit("close", false);
}

const copilotStore = useCopilotStore();
const libraryStore = useLibraryStore();
const {
  pdfDownloadStatus
} = storeToRefs(libraryStore);
const emit = defineEmits(["update:upload_md5_list","update:save-disabled","update:upload_list","close"]);
const upload_md5_list = ref<any[]>([]);
const uidMap = new Map<any, string>();
let requestCount = 0
const handleDocUpload = async (file:UploadFile) => {
  requestCount++
  const fd = new FormData();
  fd.append("upload_file", file.raw as any);
  fd.append(
      "req_str",
      JSON.stringify({
        user_id: copilotStore.user_info?.user_id as number,
        page_num: pages.value,
      })
  );
  fd.append("timestamp", new Date().getTime().toString());
  try {
    handleStart(true);
    const res = await libraryServices.uploadDocdbFile(fd);
    requestCount--
    if (res.ret === 0) {
      handleStart(false);
      upload_md5_list.value.push(res.md5);
      uidMap.set(file.uid, res.md5);
      if(!isShoBtn.value){
        emit("update:upload_md5_list", upload_md5_list.value);
        emit("update:upload_list",fileList.value);
        readFileToDataBaseFun({
          md5: res.md5 as string
        });
        getRecommendList();
      }
    } else {
      if(requestCount===0){
        handleStart(false);
      }
      fileList.value.pop();
      if (res.ret === 200005) {
        ElMessage.warning(res.msg);
      } else {
        ElMessage.error(res.msg);
      }
    }
  } catch (e: any) {
    console.log(e,'有错误');
    fileList.value.pop();
    if(requestCount===0){
      handleStart(false);
    }
  }
};

const getRecommendList = async () => {
  const res = await libraryServices.getRecommend({option:{
      page_num:1,
      page_size:10
    }
  });
  if(res.ret === 0) {
    console.log("上传文献成功，并执行推荐接口回调成功")
  }else {
    ElMessage.error(res.msg);
  }
}

const addFileToDataBase = async () => {
  if(fileList.value.length === 0){
    ElMessage.warning(i18n.global.t('copilot.emptyFileError')); 
    return;
  }
  handleStart(true,i18n.global.t("library.my.uploadTip"));
  const res = await libraryServices.docdb_upload_file_to_database({
    md5: upload_md5_list.value[0],
    doc_hash: props.curLibrary.doc_hash
  });
  if(res.ret === 0) {
    handleStart(false);
    console.log("上传成功====>",res);
    emit("close", {
      file_md5:upload_md5_list.value[0]
    });
  }else {
    handleStart(false);
    ElMessage.error(res.msg);
  }
}

const uploadRef = ref<UploadInstance>();

const readFileToDataBaseFun = async (params:{md5:string,docdb_id?:string}) =>{
  const res = await libraryServices.readFileToDataBase(params);
  if(res.ret === 0){
    console.log(params.md5,"-----------正在解析中")
  }
}

const uploadBtndisabled = ref(false);
const handleStart = (val:boolean,tips?:string)=>{
  uploadTip.value = tips || i18n.global.t("library.my.uploadingTip");
  uploadBtndisabled.value = val;
  emit("update:save-disabled",val);
}
defineExpose({ pages, fileList });
</script>
<style scoped lang="less">
.el-dialog__footer{
  padding: 24px 0px 0px 0px;
}
.form_item_upload_tips{
  font-size: 12px;
  color: #939CAB;
  line-height: 18px;
  ul{
    padding-left: 16px;
    &::marker{
      color: #939CAB;
      width: 1px;
    }
  }
}
</style>

