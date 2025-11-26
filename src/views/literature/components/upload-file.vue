<template>
  <el-dialog
      :title="$t('library.subscribed.uploadPdf')"
      v-model="uploadDialogVisible"
      v-if="uploadDialogVisible"
      width="720px"
      top="15vh"
      destroy-on-close
      append-to-body
      :close-on-click-modal="false"
      :before-close="handleBeforeClose"
      ref="diolagRef"
  >
    <div style="width: 80%;margin: 0 auto;">
      <el-upload
          ref="uploadRef"
          :auto-upload="false"
          :multiple="true"
          :on-change="handleFileChange"
          :show-file-list="false"
          drag
          :on-remove="removeFile"
          accept=".pdf"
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
              </ul>
            </div>
          </div>
        </template>

      </el-upload>
      <div v-if="hasFailedFiles" style="margin-bottom: 8px;" class="error_tips">
        <span>{{$t("library.subscribed.recentlyUploads")}}</span>
        <el-tooltip :content="$t('library.subscribed.onlyShowRecenterrors')" placement="right">
          <el-icon style="margin-left: 4px;"><Warning /></el-icon>
<!--          <el-icon style="margin-left: 4px;"><WarningFilled /></el-icon>-->
        </el-tooltip>
      </div>
      <div class="upload-list" v-show="activeFiles.length !== 0">
        <div v-for="file in activeFiles" :key="file.uid" class="upload-item">
          <div class="file-header" :title="file.name">
            <svg-icon icon="library-file" size="14" class="pdf_icon"></svg-icon>
            {{ file.name }}
          </div>
          <div class="file_right_action">
            <span class="file_status">
              <span class="status_icon">
                <span v-loading="true" v-if="file.status === 'parsing' || file.status === 'uploading'"></span>
                <svg-icon v-else-if="file.status === 'failed'" icon="library-error_upload"></svg-icon>
                <el-icon v-else-if="file.status === 'success'" style="color: #2EC5B1;"><CircleCheckFilled /></el-icon>
                <svg-icon icon="library-waiting_upload" v-else size="14"></svg-icon>
              </span>
              <span class="file_status_text" :title="`${
                  $t(`library.subscribed.${statusMap[file.status].text}`)+
                  (file.status === 'parsing' || file.status === 'uploading'?
                      `(${totalProgress(file)}%)`:'')
                }`">
                {{ $t(`library.subscribed.${statusMap[file.status].text}`) }}
                <span v-if="file.status === 'parsing' || file.status === 'uploading'">{{totalProgress(file)}}%</span>
              </span>
            </span>
            <span class="btn_action">
               <el-button class="re_upload" link
                          v-show="file.status === 'failed'"
                          @click="handleReUpload(file)">
                 <svg-icon icon="library-reback" style="margin-right: 4px;" size="14"></svg-icon>
<!--                 <el-icon style="margin-right: 2px;"><RefreshRight /></el-icon>-->
                 {{$t('library.subscribed.reUpload')}}</el-button>
              <el-button @click="deleteFile(file)" link :disabled="file.status === 'parsing' || file.status === 'uploading'">{{$t('copilot.delete')}}</el-button>
            </span>
          </div>
        </div>
      </div>
    </div>
    <template #footer>
      <el-button @click="handleCancel">{{$t('copilot.cancel')}}</el-button>
      <el-button
          type="primary"
          :disabled="!hasNewFiles"
          @click="startUpload()"
      >
        {{$t('library.subscribed.startUpload')}} ({{ newFilesCount }})
      </el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import {ref, computed, onMounted, watch, nextTick, toRefs, reactive, onBeforeUnmount, inject} from 'vue'
import {ElMessage, ElMessageBox} from 'element-plus'
import {STORAGE_KEY, UploadFile, useCopilotStore, useLibraryStore} from "@/stores";
import {storeToRefs} from "pinia";
import {libraryServices} from "@/services";
import i18n from "@/locales";
import {useRoute} from "vue-router";
import {getPdfPage} from "@/utils";
import {cloneDeep, throttle} from "lodash";
import SvgIcon from "@/components/svg-icon.vue";
const route = useRoute()


interface StatusItem {
  text: string
  type: 'success' | 'warning' | 'info' | 'primary' | 'danger' // 严格限制类型
}
const statusMap:Record<string, StatusItem> = {
  pending: { text: '待上传', type: 'info' },
  uploading: { text: '上传中', type: 'info' },
  parsing: { text: '解析中', type: 'warning' },
  success: { text: '已完成', type: 'success' },
  failed: { text: '失败', type: 'danger' }
}

// 组件状态
const props = defineProps<{
  isShoBtn?: boolean;
  docdb_id?: string | undefined;
  visible:boolean
}>()
const emit = defineEmits(["update:upload_md5_list","update:save-disabled","update:upload_list","close",'update:visible']);
const uploadDialogVisible = computed({
  get: () => props.visible,
  set: (val) => {
    // sessionStorage.setItem(STORAGE_KEY, JSON.stringify([]));
    emit("update:visible",val);
    return val;
  }
});

const uploadRef = ref();
const libraryStore = useLibraryStore();
const {uploadFiles} = storeToRefs(libraryStore);
const files = computed({
  get: () => uploadFiles.value as UploadFile[],
  set: (val) => {
    libraryStore.setUploadFiles(val);
  }
})

const tempFailedFiles = ref<string[]>([])
let isMounted = true;
onBeforeUnmount(() => {
  isMounted = false
  // 清理进度动画映射
  progressAnimatorMap.clear();
})

// 初始化时加载持久化数据
onMounted(() => {
  //如果存在正在执行的任务，则继续执行
  let pendingFiles:any[] = [];
  files.value.map((f => {
    if(f.status === 'uploading')pendingFiles.push(f);
    f.isNew = false;
  }))
  if (pendingFiles.length > 0) {
    pendingFiles.forEach((f:any) => {
      if (f.status === 'uploading') {
        simulateUploadProgress(f.uid,totalProgress(f));
        isMounted = false;
      }
    })
  }

  //如果files存在正在解析的任务，则需调用 getUploaFilsStatus()
  if(files.value.some((f:any)=>f.status === 'parsing')){
    getUploaFilsStatus();
    isMounted = false;
  }
})
// 计算属性
const activeFiles = computed(() =>
    files.value.filter(f => f.status !== 'success')
)
// 添加 watcher 处理副作用
watch(activeFiles, (newVal) => {
  if (newVal.length === 0) {
    setTimeout(() => {
      checkAutoClose()
    }, 300)
  }
}, { immediate: true })

const hasFailedFiles = computed(() =>
    files.value.some(f => f.status === 'failed' && !f.isNew)
)

const newFilesCount = computed(() =>
    files.value.filter(f => f.isNew && f.status === 'pending').length
)

const hasNewFiles = computed(() =>
    files.value.some(f => f.isNew && f.status === 'pending')
)

const fileList = computed(() =>
    files.value
        .filter(f => f.isNew || tempFailedFiles.value.includes(f.uid))
        .map(f => ({
          ...f,
          status: f.status === 'failed' ? 'success' : f.status // 兼容el-upload显示
        }))
)

// 进度计算
const totalProgress = (file: UploadFile) => {
  if (file.status === 'failed') return 100
  if (file.status === 'uploading') return file.uploadProgress
  if (file.status === 'parsing') return file.parseProgress || 0
  return 0
}

const canClickBtn = ref(false);
const LIMIT_PAGE = 100;
const removeFile = (file: any) => {
  uidMap.get(file.uid) && upload_md5_list.value.splice(upload_md5_list.value.indexOf(uidMap.get(file.uid)), 1);
}
// 文件选择处理
const handleFileChange = async (uploadFile: any) => {
  // const exists = files.value.some(f =>
  //     f.uid === uploadFile.uid ||
  //     (f.name === uploadFile.name && f.lastModified === uploadFile.raw.lastModified)
  // )
  
  //开始上传时判断是否有failed的文件，如果有则移除
  const filteredFiles = files.value.filter(f => f.status !== 'failed');
  
  try {
    // 计算已经存在的文件总大小（在添加新文件之前计算）
    const existingFiles = filteredFiles.filter((item:any)=>(item.status === 'parsing' || item.status === 'uploading' || item.status === 'pending'));
    const existingFilesSize = existingFiles.reduce((sum:number, file:any) => sum + Number(file?.size || 0), 0);
    const TotalSize = existingFilesSize + Number(uploadFile.size || 0);

    // 判断总大小是否超过 100MB (100MB = 100 * 1024 * 1024 bytes)
    const maxSize = 100 * 1024 * 1024;
    console.log(TotalSize, maxSize);
    if (TotalSize > maxSize) {
      // 如果超过 100MB，不添加文件
      ElMessage.error(t("library.subscribed.uploadlimit100m",{num:100,name:uploadFile.name}));
      canClickBtn.value = true;
      return;
    }
    
    // 大小检查通过后，才添加文件到数组
    files.value = filteredFiles;
    files.value.push({
      uid: uploadFile.uid,
      name: uploadFile.name,
      raw: uploadFile.raw,
      status: 'pending',
      uploadProgress: 0,
      isNew: true,
      lastModified: uploadFile.raw.lastModified,
      size: uploadFile.size,
      pages: 0,
    });
    
    const isPDF = uploadFile.raw!.type === "application/pdf";
    const isLt30M = (uploadFile.size as number) / 1024 / 1024 < 100;
    if (!isPDF) {
      ElMessage.error(i18n.global.t("copilot.PdfOnly"));
      canClickBtn.value = true;
      libraryStore.removeUploadFile(uploadFile.uid);
      return;
    }
    if (!isLt30M) {
      ElMessage.error(i18n.global.t("copilot.sizeLimit"));
      canClickBtn.value = true;
      libraryStore.removeUploadFile(uploadFile.uid);
      return;
    }
    const pdfPages = await getPdfPage(uploadFile.raw as any);
    canClickBtn.value = true;
    if (pdfPages < 0) {
      libraryStore.removeUploadFile(uploadFile.uid);
      return;
    } else if (pdfPages === 0) {
      ElMessage.error(i18n.global.t("copilot.pageError"));
      //移除这个pdf
      libraryStore.removeUploadFile(uploadFile.uid);
      return;
    } /*else if (pdfPages > LIMIT_PAGE) {
      ElMessage.error(i18n.global.t("copilot.pageLimit"));
      //移除这个pdf
      libraryStore.removeUploadFile(uploadFile.uid);
      return;
    }*/
    pages.value = pdfPages;
    libraryStore.updateUploadFile(uploadFile.uid, {
      pages: pdfPages,
    });
    // files.value[indexUid].pages = pdfPages;
  }catch (e) {
    console.log(e)
    ElMessage.error("上传出错，请重新上传22222222221111111111");
    // handleStart(false);
  }
}
//重新上传,直接执行上传方法
const handleReUpload = (file:UploadFile) => {
  const index = files.value.findIndex(f => f.uid === file.uid)
  if (index > -1) {
    files.value[index].status = 'pending';
    files.value[index].uploadProgress = 0;
    files.value[index].parseProgress = 0;
    files.value[index].isNew = true;
    files.value[index].key = (files.value[index].key || 0) + 1;
  }
  startUpload([files.value[index]])
}
//移除某个文件
const deleteFile = (file:UploadFile) => {
  const index = files.value.findIndex(f => f.uid === file.uid)
  if (index > -1) {
    files.value.splice(index, 1);
    //移除md5
    upload_md5_list.value.splice(upload_md5_list.value.indexOf(uidMap.get(file.uid)), 1);
    uidMap.delete(file.uid);
  }
}
// 开始上传
const startUpload = async (fileNews?: any[]) => {
  isMounted = false;
  try {
    // dialogVisible.value = false
    tempFailedFiles.value = []
    if(files.value.length === 0){
      ElMessage.warning(i18n.global.t('copilot.emptyFileError'));
      return;
    }
    const fileUploadList = fileNews || files.value;
    const batchFiles = fileUploadList.filter(f => f.isNew && f.status === 'pending');
    batchFileUids.value = batchFiles.map(f => f.uid);
    const uploadTasks = batchFiles.map(file => handleDocUpload(file))
    // handleStart(true);
    //先执行上传,执行完毕之后在执行解析
    Promise.all(uploadTasks).then(() => {
      if(isCancle.value)return;
      addFileToDataBase();
    }).catch((e)=>{
      if(upload_md5_list.value.length > 0){
        addFileToDataBase();
      }
    });
  }catch (e) {
    console.log(e)
    ElMessage.error("上传出错，请重新上传2222222");
    // handleStart(false);
  }
}
//如果是文献详情里面的上传文件，则直接上传到对应的文献库中
const addFileToDataBase = async () => {
  const res = await libraryServices.uploadFileToDetails({
    docdb_id: (props.docdb_id || route.query.docdb_id) as string,
    md5_list:upload_md5_list.value
  });
  if(res.ret === 0) {
    upload_md5_list.value.forEach(md5 => {
      const index = files.value.findIndex(f => f.md5 === md5)
      if (index > -1) {
        files.value[index].uploadProgress = 100;
      }
    })
    getUploaFilsStatus();
    // 检查是否为单文件上传，如果是则直接进入速读界面
    if (batchFileUids.value.length === 1) {
      const singleFile = files.value.find(f => batchFileUids.value.includes(f.uid));
      if (singleFile && singleFile.md5) {
        const detailsInfo = {
          ...singleFile,
          doc_hash: singleFile.md5,
          is_upload: true,
          title: singleFile.name
        };
        libraryStore.createDocSession(detailsInfo, (props.docdb_id || route.query.docdb_id) as string);
        uploadDialogVisible.value = false;
        // batchFileUids.value = []; // Reset for next time
      }
    }    
  }else {
    ElMessage.error(res.msg);
  }
}
const timeOut = ref();
const {t} = i18n.global;
const batchFileUids = ref<any[]>([]);
const getUploaFilsStatus = async () => {
  try {
    const res = await libraryServices.getUploadStatus({
      docdb_id:(props.docdb_id || route.query.docdb_id) as string,
    })
    if(res.ret === 0){
      if(!res.data)return;
      
      // 如果res.data.length === 0，证明全部上传成功
      if(res.data.length === 0) {
        // 将所有非成功状态的文件标记为成功
        files.value.forEach(file => {
          if(file.status !== 'success') {
            file.status = 'success';
            file.parseProgress = 100;
          }
        });
        // checkAutoClose();
        
        // 显示成功消息
        // ElMessage.success(i18n.global.t('library.my.uploadSuccess'));
        
        // 重置批次文件UIDs
        if(batchFileUids.value.length > 0) batchFileUids.value = [];
        
        // 清理定时器
        clearInterval(timeOut.value);
        
        return;
      }
      
      // await autoAddProgress(res.data);
      await Promise.all(res.data.map((one: any) => processResultItem(one)));
      //如果全部状态都为4或者为5的时候就结束轮询走else逻辑
      //4和7为成功，5为失败,且缓存是有正在上传的数据，但是res.data.length === 0
      if (res.data.find((r: any) => r.status !== 4 &&r.status !== 7 && r.status !== 5)) {
        clearInterval(timeOut.value)
        timeOut.value = setInterval(() => {
          getUploaFilsStatus()
        }, 2000);
      } else {
        // handleStart(false);
        let errorFiles:any[] = [], successFiles:any[] = [];
        files.value.reduce((acc:any, cur:any) => {
          if (cur.status === 'failed') {
            errorFiles.push(cur);
          }else if(cur.status === 'success'){
            successFiles.push(cur);
          }
          return acc;
        }, {})
        const erroNames = errorFiles.map((ef:any)=>ef.name).toString();
        if(errorFiles && errorFiles.length > 0){
          throttle(() => {
            ElMessage.error(t("library.subscribed.uploadFiles",{files: erroNames}))
          }, 2000, {leading: true, trailing: false})();
          //此处需要调用失败接口
          errorFiles.forEach((ef:any)=>uploadError({
            doc_hash:ef.md5,
            docdb_id:(props.docdb_id || route.query.docdb_id) as string
          }));
        }else {
          res.data.length !== 0 && ElMessage.success(i18n.global.t('library.my.uploadSuccess'));
          await Promise.all(successFiles.map((one: any) => processResultItem(one,'success')));
        }
        // 重置批次文件UIDs
        if(batchFileUids.value.length > 0) batchFileUids.value = [];
        clearInterval(timeOut.value)
      }
    }else {
      clearInterval(timeOut.value);
      ElMessage.error(res.msg);
    }
  }catch (e){
    clearInterval(timeOut.value);
  }
}

// 进度动画包装器
const progressAnimatorMap = new Map<string, boolean>(); // 跟踪正在执行的动画

const progressAnimator = (fileId: string, start: number, target: number, callback: (val: number) => void) => {
  return new Promise<void>((resolve) => {
    // 如果该文件已经有动画在执行，直接返回
    if (progressAnimatorMap.get(fileId)) {
      resolve();
      return;
    }
    
    progressAnimatorMap.set(fileId, true);
    let current = start || 0;
    const maxStep = target === 100 ? 70 : 10; // 减小步长，避免跳跃过大
    
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * maxStep) + 1; // 至少增加1
      
      if (current >= target) {
        clearInterval(interval);
        progressAnimatorMap.delete(fileId);
        callback(target);
        resolve();
      } else {
        callback(current);
      }
    }, target === 100 ? 200 : 1000);
  });
};

// 处理单个结果项
const processResultItem = async (one: any,type?: string) => {
  const curFileIndex = files.value.findIndex(f => f.md5 === one.doc_hash)
  if (curFileIndex === -1) return;
  const currentFile = files.value[curFileIndex]
  currentFile.isNew = true

  // 类型分支处理
  if (type) {
    currentFile.status = 'parsing'
    currentFile.parseProgress = 100;
    await new Promise(resolve => setTimeout(resolve, 100))
    currentFile.status = 'success'
    libraryStore.setUploadFiles([...files.value]);
    return
  }

  // 进度动画处理
  if (one.progress !== undefined) {
    const currentProgress = Number(currentFile.parseProgress || 0);
    const targetProgress = Number(one.progress);
    
    // 确保进度只能向前，不能倒退
    if (targetProgress >= currentProgress) {
      const fileId = currentFile.uid || currentFile.md5 || 'unknown';
      await progressAnimator(fileId, currentProgress, targetProgress, async (progress) => {
        // 再次检查当前进度，确保不会倒退
        const latestProgress = Number(currentFile.parseProgress || 0);
        if (progress >= latestProgress) {
          currentFile.parseProgress = progress;
          if (progress >= 100) await new Promise(resolve => setTimeout(resolve, 100))
          currentFile.status =
                  one.status === 5 ? 'failed' :
                      progress >= 100 ? 'success' :'parsing'
          //用于测试失败的场景
          // currentFile.status =
          //     one.status === 5 ? 'success' :
          //         one.status === 4 ? 'failed' : 'parsing'
          libraryStore.setUploadFiles([...files.value]);
        }
      })
    } else {
      // 如果目标进度小于当前进度，只更新状态，不更新进度
      currentFile.status =
              one.status === 5 ? 'failed' :
                  currentProgress >= 100 ? 'success' :'parsing'
      libraryStore.setUploadFiles([...files.value]);
    }
  }
}



/*
*  "取消文件解析",
"!!注意：这是业务层的取消逻辑，实际数据层还是在跑解析任务",
"docdb_id 取消上传任务的文献库id",
"doc_hash 取消上传任务的文献hash，只有在文献上传失败后再调用，此时不需要传docdb_id"
* */
const uploadError = async (data:{
    doc_hash?:string,
    docdb_id?:string
}) => {
  const res = await libraryServices.docdb_upload_file_cancel(data);
  if(res.ret === 0){
    //取消全部
    if(!data.doc_hash){
      //取消
      ElMessage.success(t('copilot.cancel') + t('copilot.successText'));
      files.value = [];
      // emit("close", true);
    }
  }
}

// 上传文献
const requestCount = ref<number>(0);
const copilotStore = useCopilotStore();
const pages = ref(0);
const upload_md5_list = ref<any[]>([]);
const uidMap = new Map<any, string>();
const {isShoBtn} = toRefs(props);
const {
  sendLoading
} = storeToRefs(copilotStore);
const handleDocUpload = async (file:UploadFile) => {
  updateFileStatus(file.uid, 'uploading')
  // 模拟上传进度
  await simulateUploadProgress(file.uid)
  return new Promise((resolve, reject) => {
    const fd = new FormData();
    fd.append("upload_file", file.raw as any);
    fd.append(
        "req_str",
        JSON.stringify({
          user_id: copilotStore.user_info?.user_id as number,
          page_num: file.pages,
        })
    );
    fd.append("timestamp", new Date().getTime().toString());
    try {
      libraryServices.uploadDocdbFile(fd).then((res:any)=>{
        if (res.ret === 0) {
          upload_md5_list.value.push(res.md5);
          uidMap.set(file.uid, res.md5);
          //修改files的md5
          files.value = files.value.map((f:any) => {
            if (f.uid === file.uid) {
              f.md5 = res.md5;
            }
            return f;
          });
          if(!isShoBtn.value){
            emit("update:upload_md5_list", upload_md5_list.value);
            emit("update:upload_list",files.value);
            if (res.md5) {
              readFileToDataBaseFun({
                md5: res.md5 as string
              });
            }
            getRecommendList();
          }
          resolve(res);
        } else {
          // files.value.pop();
          updateFileStatus(file.uid, 'failed')
          throttle(() => {
            if (res.ret === 200005) {
              ElMessage.warning(res.msg);
            } else {
              ElMessage.error(res.msg);
            }
          }, 2000, {leading: true, trailing: false})();
          reject(res);
        }
      }).catch((e:any)=>{
        updateFileStatus(file.uid, 'failed')
        reject({
          file: file,
          error: e
        });
      });
    } catch (e: any) {
      console.log(e,'有错误');
      reject(e);
      if ((e as Error).name !== 'AbortError') {
        updateFileStatus(file.uid, 'failed')
        tempFailedFiles.value.push(file.uid)
      }
      updateFileStatus(file.uid, 'failed')
    }
  });
};
// 解读文件
const readFileToDataBaseFun = async (params:{md5:string,docdb_id?:string}) =>{
  const res = await libraryServices.readFileToDataBase(params);
  if(res.ret === 0){
    console.log(params.md5,"-----------正在解析中")
  }
}

//推荐接口调用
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

// 上传进度模拟
const simulateUploadProgress = (uid: string,progressNum?:number) => {
  return new Promise<void>((resolve, reject) => {
    let progress = progressNum || 0
    const timer = setInterval(() => {
      progress += Math.floor(Math.random() * 10 + 5)
      if (progress >= 100) {
        clearInterval(timer)
        updateProgress(uid, 'upload', 99)
        resolve()
      } else {
        updateProgress(uid, 'upload', progress)
      }
    }, 300)
  })
}

// 状态更新方法
const updateFileStatus = (uid: string, status: UploadFile['status']) => {
  const index = files.value.findIndex(f => f.uid === uid)
  if (index > -1) {
    files.value[index].status = status;
    files.value[index].key = (files.value[index].key || 0) + 1;
    //如果成功了，去直接去除
    if(status === 'success'){
      files.value.splice(index, 1);
    }
  }
}

const updateProgress = (uid: string, type: 'upload' | 'parse', value: number) => {
  const index = files.value.findIndex(f => f.uid === uid)
  if (index > -1) {
    if (type === 'upload') {
      // 确保上传进度不倒退
      const currentProgress = files.value[index].uploadProgress || 0;
      if (value >= currentProgress) {
        files.value[index].uploadProgress = value;
      }
    } else {
      // 确保解析进度不倒退
      const currentProgress = files.value[index].parseProgress || 0;
      if (value >= currentProgress) {
        files.value[index].parseProgress = value;
      }
    }
  }
}

// 自动关闭检查
const checkAutoClose = () => {
  if(isMounted)return;
  if (files.value.every(f => f.status === 'success'|| f.parseProgress === 100)) {
  // if (files.value.every(f => f.status === 'success')) {
    //短时间内只执行一次
    throttle(() => {
      uploadDialogVisible.value = false;
      //使用postmessage传递给父窗口
      window.parent.postMessage({
        type: 'closeUploadDialog'
      }, '*')
    }, 1000, {leading: true, trailing: false})();
  }
}
const isCancle = ref(false);
const clearFiles = () => {
  files.value = [];
  upload_md5_list.value = [];
  uidMap.clear();
  clearInterval(timeOut.value);
  emit("update:upload_md5_list", upload_md5_list.value);
  emit("update:upload_list",files.value);
  isCancle.value = true;
}
// 取消操作处理
const handleCancel = async () => {
  try {
    if(files.value.length === 0){
      uploadDialogVisible.value = false;
      return;
    }
    await ElMessageBox.confirm(t('library.subscribed.comfirmCancel'), t('copilot.tips'), {
      confirmButtonText: t('copilot.confirm'),
      cancelButtonText: t('copilot.cancel'),
      type: 'warning'
    }).then(async ()=>{
      await uploadError({docdb_id:(props.docdb_id || route.query.docdb_id) as string})
      clearFiles();
      setTimeout(()=>{
        // emit("close", true);
        uploadDialogVisible.value = false;
      },200)
    })
  } catch (cancel) {
    // 用户取消操作
  }
}

// 弹窗关闭前处理
const handleBeforeClose = (done: () => void) => {
  if (files.value.some(f => f.status === 'uploading' || f.status === 'parsing')) {
    ElMessage.warning(t('library.subscribed.uploadingText'))
  }
  clearInterval(timeOut.value)
  //关闭弹框时把isNew为false且status为failed，或者状态为pending的文件都移除
  files.value = files.value.filter(f => !(f.status === 'failed' && !f.isNew));
  //移除状态为pending的文件
  files.value = files.value.filter(f => f.status !== 'pending');
  uploadDialogVisible.value = false;
  emit("close", true);
  done();
}
</script>

<style scoped lang="less">
.upload-container {
  display: inline-block;
}

.upload-list {
  margin-top: 8px;
  max-height: 250px;
  overflow-y: auto;
  padding: 0px 24px;
  background: #FFFFFF;
  border-radius: 0px 0px 2px 2px;
  border: 1px solid #EBEDF0;

}
.error_tips{
  margin-top: 14px;
  font-size: 14px;
  color: #414855;
  line-height: 22px;
  position: relative;
  .el-icon{
    position: absolute;
    top: 3px;
  }
}
/*.upload-item {
  padding: 12px;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  margin-bottom: 8px;
  background: #f8f9fa;
  position: relative;
  .close_icon{
    position: absolute;
    right: 3px;
    bottom: 0px;
    display: none;
    cursor: pointer;
  }
  &:hover{
    .close_icon{
      display: block;
    }
  }
}*/
.upload-item{
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 70px;
  padding: 13px 0px;
  height: 16px;
  line-height: 16px;
  //margin-bottom: 24px;
  .file-header{
    width: 180px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    padding-left: 16px;
    position: relative;
    box-sizing: border-box;
    .svg-icon{
      position: absolute;
      left: 0px;
      top: -1px;
    }
  }
  .file_right_action{
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 0;
    flex: 1;
    .file_status{
      margin-right: 12px;
      display: inline-flex;
      align-items: center;
    }
    .status_icon{
      width: 14px;
      height: 14px;
      position: relative;
      display: inline-block;
      margin-right: 4px;
      font-size: 14px;
      color: #232332;
      line-height: 14px;
      .el-icon{
        position: absolute;
        top: 0px;
        left: 0px;
      }
      :deep(.el-loading-spinner){
        top: -2px!important;
        margin-top: 0px!important;
        left: -2px!important;
        &::before{
          width: 10px!important;
          height: 10px!important;
          border:2px solid #ebedf0;
          border-left-color: #0FA091
        }
      }
    }
    .file_status_text{
      width: 60px;
      //overflow: hidden;
      //text-overflow: ellipsis;
      white-space: nowrap;
      font-weight: 400;
      font-size: 14px;
      color: #232332;
      line-height: 14px;
    }
    .btn_action{
      white-space: nowrap;
      min-width: 92px;
      text-align: right;
      :deep(.el-button){
        span{
          font-size: 14px;

          line-height: 14px;
          color: var(--el-color-primary);
        }
        &:hover{
          transform: translateX(0) !important;
          padding: 2px;
        }
      }
      :deep(.el-button.is-disabled){
        span{
          color: #939CAB;
        }
      }
      :deep(.el-button.is-disabled:hover, .el-button.is-disabled:active){
        border: none!important;
      }
    }
  }
}

//.file-header {
//  display: flex;
//  justify-content: space-between;
//  align-items: center;
//  margin-bottom: 8px;
//}

.file-name {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin-right: 12px;
}

.progress-detail {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: #666;
  margin-top: 4px;
}

.upload-tip {
  font-size: 12px;
  color: #909399;
  margin-top: 8px;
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
.re_upload{
  //border: 1px solid #409EFF;
  //margin-right: 10px;
}
</style>
