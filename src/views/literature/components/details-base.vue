<template>
  <div class="details_box_info" v-loading="loading">
    <div class="text_div title">{{detailsInfo.title}}</div>
    <div class="text_div lh-18" v-show="detailsInfo.authors && detailsInfo.authors.length !== 0">
      <svg-icon
          class="ml-2"
          icon="copilot-zz"
          :size="16"
      ></svg-icon>
      <el-space wrap :size="4">
          <span v-for="(author,index) in detailsInfo.authors" :key="index">
            <span>{{author}},</span>
          </span>
      </el-space>
    </div>
    <div class="text_div lh-18">
      <svg-icon
          class="ml-2"
          icon="copilot-zjyd01"
          :size="16"
      ></svg-icon>
      <span>{{detailsInfo.journal}} （IF {{detailsInfo.IF}} {{detailsInfo.jcr_quartile}}）</span>
    </div>
    <div class="text_div lh-18">
      <svg-icon
          class="ml-2"
          icon="copilot-gjc"
          :size="16"
      ></svg-icon>
      <template v-if="detailsInfo.keywords && detailsInfo.keywords.length !== 0">
        <el-space wrap :size="0" spacer=",">
          <span v-for="(keyword,index) in detailsInfo.keywords" :key="index">
            <span>{{keyword}}</span>
          </span>
        </el-space>
      </template>
      <template v-else>
        <span>-</span>
      </template>
    </div>
    <div class="text_div lh-18">
      <svg-icon
          class="ml-2"
          icon="copilot-sj"
          :size="16"
      ></svg-icon>
      <span>
        {{detailsInfo.pub_date}}
      </span>
    </div>
    <div class="text_div lh-18">
      <svg-icon
          class="ml-2"
          icon="copilot-lj"
          :size="16"
      ></svg-icon>
      <span>
        <a :href="(detailsInfo.doi && `https://doi.org/${detailsInfo.doi}`) || detailsInfo.url" target="_blank" class="pmc-link">{{detailsInfo.doi}}</a>
      </span>
    </div>
    <div class="text_div" v-if="!['2-1','1-1','2-2','1'].includes(docdb_id) && docdb_id">
      <svg-icon
         class="ml-2"
         icon="copilot-dy01"
         :size="16"
      ></svg-icon>
      <tags-manager
        v-model:tags="libraryInfo.tag"
        :document-id="detailsInfo.doc_hash"
        :editable="true"
        :library-ids="[docdb_id]"
        :cur-library="libraryInfo"
        :autoSave="true"
      />
    </div>
    <div class="text_div">
      <svg-icon v-show="pdfPreView"
          class="ml-2"
          icon="copilot-PDF"
          :size="16"
          style="margin-top: 5px;"
      ></svg-icon>
      <span>
        <span
            style="display: flex;align-items: center;gap: 8px;"
            v-if="(((detailsInfo.pmc || detailsInfo.pdf_path)&&pdfDownloadStatus===3) || detailsInfo.is_upload === 1|| detailsInfo.is_upload === true)">
           <el-button :disabled="!pdfPreView" v-show="pdfPreView" class="full_decode_btn"
                      @click="useLibraryStore().createDocSession(detailsInfo, docdb_id)">{{$t("library.host.pdffullDecode")}}</el-button>
           <svg-icon @click="deletePdf" v-if="detailsInfo.is_upload === 1 && detailsInfo.md5 && pdfPreView"
               class="ml-2"
               icon="copilot-delete"
               :size="16"
           ></svg-icon>
        </span>
        <el-button :disabled="!pdfPreView" v-show="pdfPreView" class="full_decode_btn" :loading="checkPdfLoading"
                   v-else-if="(detailsInfo.pmc&&pdfDownloadStatus===2)" @click="useLibraryStore().createDocSession(detailsInfo, docdb_id)">
          {{$t("library.host.getPdf")}}
        </el-button>
        <el-button v-else-if="detailsInfo.is_upload === 2 && detailsInfo.md5" :loading="true">{{$t("library.my.uploadTip")}} </el-button>
        <el-button :loading="getPdfDownloadStatusLoading" v-else @click="uploadDialogVisible = true;">
          <el-popover
              placement="right"
              title=""
              trigger="hover"
              effect="dark"
              popper-class="poper_max_400"
              width="unset"
              :content="$t('library.subscribed.'+(detailsInfo.is_upload === 3?'errorReason':'uploadingTip'))"
          >
            <template #reference>
             <span style="display: flex;gap:4px;align-items: center;">
               {{$t(`library.subscribed.${detailsInfo.is_upload === 3?'rePdfUpload':'pdfUpload'}`)}}
              <svg-icon
                  icon="library-wraning"
                  :size="12"
              ></svg-icon>
             </span>
            </template>
          </el-popover>
        </el-button>
      </span>
    </div>
    
    <div class="text_div text_div_no-inline lh-22">
      <label>{{$t("library.host.Summaries")}}</label>
      <div>
        {{detailsInfo.abstract}}
      </div>
    </div>
  </div>
  <el-dialog
      :title="$t('library.subscribed.uploadPdf')"
      v-model="uploadDialogVisible"
      width="720px"
      top="25vh"
      destroy-on-close
      modal-class="upload-dialog"
      append-to-body
      :close-on-click-modal="false"
  >
    <upload-file-in-details :is-sho-btn="true" :docdb_id="docdb_id" :cur-library="detailsInfo"
                            @close="$event && uploadSuccess($event);uploadDialogVisible = false;"></upload-file-in-details>
  </el-dialog>
  <el-dialog
      :title="$t('copilot.tips')"
      v-model="showPdfDownloadError"
      width="720px"
      top="25vh"
      destroy-on-close
      modal-class="upload-dialog"
      append-to-body
      :close-on-click-modal="false"
  >
    <div class="whitespace-pre-wrap">{{ $t("library.downloadPdfFailedTips") }}</div>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="showPdfDownloadError = false">{{ $t("copilot.cancel") }}</el-button>
        <el-button type="primary" @click="showPdfDownloadError = false;uploadDialogVisible = true">
          {{$t("library.subscribed.uploadPdf")}}
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import {onMounted, onUnmounted, ref, toRefs, computed} from "vue";
import {libraryServices} from "@/services";
import {ElMessage, ElMessageBox} from "element-plus";
import i18n from "@/locales";
import {useLibraryStore} from "@/stores";
import UploadFileInDetails from "@/views/literature/components/upload-file-in-details.vue";
import {storeToRefs} from "pinia";
import {actionMessage} from "@/utils";
import {cloneDeep} from "lodash";
import { pendingXHRMap } from "@/api/interceptors/cancel";
import TagsManager from "@/views/literature/components/tags-manager.vue";

const props = defineProps<{
  curLibraryInfo: any;
}>();
const {curLibraryInfo:libraryInfo} = toRefs(props);
const libraryStore = useLibraryStore();
const {
  libraryDbList,curDataDb,pdfDownloadStatus, showPdfDownloadError, checkWaitMsg, checkPdfLoading,
  pdfCheckTimeout
} = storeToRefs(libraryStore);

const docdb_id = computed(()=>
  curDataDb.value?.parentMd5 === '2-2'?"":curDataDb.value?.md5
)
const detailsInfo = ref<any>({});
const loading = ref(true);
async function docdb_get_doc_detail() {
  detailsInfo.value = cloneDeep(libraryInfo.value);
  if(!detailsInfo.value.is_upload){
    await docdb_upload_file_status_new();
  }
  if(detailsInfo.value.pmc || detailsInfo.value.pdf_path ) {
    getPdfDownloadStatus(detailsInfo.value.doc_hash as string);
    getCanClickPdfFun();
  }
  loading.value = false;
}
const timeOut=ref()
const docdb_upload_file_status_new = async (file_md5?:string,callBack?:()=>void) =>{
  const res1 = await libraryServices.docdb_upload_file_status_new({
    doc_hash: libraryInfo.value.doc_hash as string
  })
  if(res1.ret === 0){
    const {is_upload,md5} = res1;
    detailsInfo.value.is_upload = is_upload;
    detailsInfo.value.md5 = md5;
    if(is_upload === 2 && md5){
      clearInterval(timeOut.value)
      timeOut.value = setInterval(() => {
        docdb_upload_file_status_new()
      }, 10000);
    }else {
      clearInterval(timeOut.value);
      callBack && callBack()
    }
  }
}
const pdfPreView = ref(true);
const getCanClickPdfFun = async () => {
}

const getPdfDownloadStatusLoading = ref(false);
const getPdfDownloadStatus = async (doc_hash: string) => {
  getPdfDownloadStatusLoading.value = true;
  pdfDownloadStatus.value = 0;
  try {
    const res = await libraryServices.docdb_pdf_status({
      doc_hash
    })
    if (res.ret === 0) {
      pdfDownloadStatus.value = res.data?.status || 0;
    }
  } catch (error) {
    console.error(error);
  } finally {
    getPdfDownloadStatusLoading.value = false;
  }
}
onMounted(()=>{
  docdb_get_doc_detail();
  if (libraryInfo.value.is_top) {
    docdb_delete_top();
  }
})

onUnmounted(()=>{
  showPdfDownloadError.value = false;
  checkWaitMsg.value?.close();
  checkWaitMsg.value = null;
  pdfDownloadStatus.value = 0;
  checkPdfLoading.value = false;
  const checkPdfCancel = pendingXHRMap.get(
    JSON.stringify({
      duplicatedKey: "postchat_svr/check_pdf_exists",
    })
  );
  if(checkPdfCancel) {
    checkPdfCancel();
  }
  if(pdfCheckTimeout.value) {
    clearTimeout(pdfCheckTimeout.value)
  }
})

const uploadDialogVisible = ref(false);
const getSelfDatas = async (query?:string)=>{
  const res = await libraryServices.docdb_title_search({
    query: query || "",
    is_official:0
  });
  if (res.ret === 0) {
    libraryStore.setLibraryDbList(res.data);
    libraryDbList.value = res.data;
  }
}
const uploadSuccess = async (data:any) => {
  const {file_md5} = data||{};
  docdb_upload_file_status_new(file_md5,async ()=>{
    let checkedDocList = [];
    if(!libraryInfo.value.is_collected){
      if(libraryDbList.value.length === 0){
        await getSelfDatas()
      }
      checkedDocList = [libraryDbList.value.find((k:any)=>k.desc === 'Not removable')?.md5 || ""];
      const res = await libraryServices.add_favorite({
        docdb_id_list: checkedDocList,
        doc_data:[
          {
            doc_hash:libraryInfo.value.doc_hash,
            doc_info: (libraryInfo.value && JSON.stringify(libraryInfo.value)) as string
          }
        ]
      });
      if(res.ret === 0){
        console.log("上传文献成功并收藏至我的文献库",libraryInfo.value)
      }else {
        ElMessage.error(res.msg);
      }
    }
  })
}
const deletePdf = () => {
  ElMessageBox({
    title: i18n.global.t("copilot.tips"),
    message: `<span>${i18n.global.t("copilot.deleteBotTip")}</span>${(pdfDownloadStatus.value===3  ? `<br><span>${i18n.global.t('library.downloadPdfSuccessTips')}</span>` : "")}`,
    dangerouslyUseHTMLString: true,
    showCancelButton: true,
    confirmButtonText: i18n.global.t("copilot.confirm"),
    cancelButtonText: i18n.global.t("copilot.cancel"),
    customClass: "copilot-msg-box",
  }).then(async (action) => {
    if (action !== "confirm") return;
    try {
      const res = await libraryServices.docdb_upload_file_clea({
        doc_hash: libraryInfo.value.doc_hash || ''
      });
      if(res.ret === 0){
        await docdb_upload_file_status_new();
        ElMessage.success(actionMessage(i18n.global.t('library.Recommended.Remove')));
      }else {
        ElMessage.error(res.msg);
      }
    }catch (e) {
      console.error(e);
    }
  })
}

const docdb_delete_top = async () => {
  try {
    const res = await libraryServices.docdb_delete_top({
      docdb_id: docdb_id.value,
      doc_hash: libraryInfo.value.doc_hash
    });
    if (res.ret === 0) {
      console.log("删除置顶成功");
    } else {
      ElMessage.error(res.msg);
    }
  } catch (error) {
    console.error("删除置顶失败:", error);
  }
}
</script>

<style scoped lang="less">
:deep(.el-descriptions__body){
  .el-descriptions__content{
    font-weight: 400;
    font-size: 14px;
    color: #414855;
    line-height: 22px;
  }
}

.text_div{
  font-weight: 400;
  font-size: 12px;
  color: #414855;
  margin-bottom: 10px;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  .svg-icon{
    flex-shrink: 0;
    margin-top: 2px;
  }
  label{
    font-weight: 600;
    font-size: 16px;
    color: #232332;
    line-height: 20px;
    margin-bottom: 8px;
    display: block;
    margin-top: 20px;
  }
  .el-button{
    padding: 0px 8px;
    height: 24px;
    border-radius: 2px;
  }
  a{
    text-decoration: underline;
  }
}
.text_div_no-inline{
  display: block;
}
.title{
  font-weight: 500;
  font-size: 20px;
  color: #232332;
  line-height: 24px;
  margin-bottom: 16px;
}
.details_box_info{
  height: 100%;
  overflow-y: auto;
}
.full_decode_btn{
  background: linear-gradient(to right, #D1A6FF, #3747FD);
  color: #ffffff;
}
</style>

