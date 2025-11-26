import { defineStore } from "pinia";
import i18n from "@/locales";
// import { UserService } from "@/api";
import { libraryServices } from "@/services";
import type {FileProps, Library, LibraryDb} from "@/types/library";
import { ElMessage } from "element-plus";
import router from "@/router";
import { chatService } from "@/services";

// 持久化键值
export const STORAGE_KEY = 'upload-manager-state'
export interface UploadFile {
    key?:number;
    uid: string
    name: string
    raw?: File
    status: 'pending' | 'uploading' | 'parsing' | 'success' | 'failed'
    uploadProgress: number
    parseProgress?: number
    controller?: AbortController
    isNew: boolean
    lastModified: number,
    size: number,
    pages: number,
    md5?: string
}

interface PreferencesState {
    aiQuery: string|undefined;
    search_type:number;
    checkedList:any[];
    routerList:any[]
    myRemmcondTotal:number;
    detailId:string,
    ai_model:boolean,
    readMap: Map<string, any>;
    libraryDbList: LibraryDb[];
    curLibraryInfo: Library | null;
    curDataDb: LibraryDb | null;
    batchParams: {
        docdb_id: string,
        select_all: boolean,
        cancel_list: any[],
        select_list: any[],
        pmids?: string[],
        doc_hash_list?: string[],
        searchOptions?: any,
        total?: number
    },//批量操作参数
    uploadFileList: any,
    uploadFiles: UploadFile[]
    checkPdfLoading: boolean // 检查pdf是否存在loading
    pdfDownloadStatus: number // 0:未请求 1:下载失败 2:未下载 3:已下载
    checkWaitMsg: any // 检查pdf是否存在loading提示
    showPdfDownloadError: boolean // 显示pdf下载失败提示
    pdfCheckTimeout: ReturnType<typeof setTimeout> | null;
}

export const useLibraryStore = defineStore("library", {
    state: (): PreferencesState => {
        return {
            aiQuery: "",
            search_type:0,
            checkedList:[],
            routerList:[],
            myRemmcondTotal:0,
            detailId:"",
            ai_model:true,
            readMap: new Map<string, any>(),
            libraryDbList:[],
            curLibraryInfo: null,
            curDataDb: null,
            batchParams: {
                docdb_id: "",
                select_all: false,
                cancel_list: [],
                select_list: [],
                pmids: [],
                doc_hash_list: [],
                searchOptions:{},
                total:0
            },
            uploadFileList: new Map<string,FileProps>() as unknown as Map<string, FileProps>,
            uploadFiles:[],
            checkPdfLoading: false,
            pdfDownloadStatus: 0,
            checkWaitMsg: null,
            showPdfDownloadError: false,
            pdfCheckTimeout: null
        };
    },
    actions: {
        setAiQuery(value: string|undefined){
            this.aiQuery = value;
        },
        setSearchType(value: number){
            this.search_type = value;
        },
        setCheckedList(value:any[]){
            this.checkedList=value
        },
        setRouterList(value:any[]){
            this.routerList=value
        },
        setMyRemmcondTotal(value:number){
            this.myRemmcondTotal=value
        },
        setDetailId(value:string){
            this.detailId=value
        },
        refreshRecommend(id:string[]){ // 刷新推荐信息
            libraryServices.docdb_recommend({docdb_id:id})
        },
        setAi_model(value:boolean){
            this.ai_model = value;
        },
        setReadMap(value:any,type?:string){
            //type用于标识是替换还是新增或者删除
            if(type === 'replace')
                this.readMap.clear();
            //判断是否包含，如果包含则去除。如果没有包含则插入
            if(this.readMap.has(value.doc_hash)){
                this.readMap.delete(value.doc_hash)
            }else {
                this.readMap.set(value.doc_hash,value)
            }
        },
        setUp(value:any,type?:string){
            //type用于标识是替换还是新增或者删除
            if(type === 'replace')
                this.readMap.clear();
            //判断是否包含，如果包含则去除。如果没有包含则插入
            if(this.readMap.has(value.doc_hash)){
                this.readMap.delete(value.doc_hash)
            }else {
                this.readMap.set(value.doc_hash,value)
            }
        },
        setLibraryDbList(value:any[]){
            this.libraryDbList = value
        },
        async getLbDbList(): Promise<any> {
            try {
                if(this.libraryDbList.length === 0){
                    const res:any = await libraryServices.docdb_title_search({
                        query:  "",
                        is_official:0
                    });
                    if (res && res.ret === 0) {
                        // 查找 'Not removable' 的项，并将其移到数组的第一个位置
                        const notRemovableIndex = res.data?.findIndex((item:any) => item.desc === "Not removable");
                        if (notRemovableIndex !== -1) {
                            const notRemovableItem = res.data?.splice(notRemovableIndex, 1)[0];  // 删除并获取 "Not removable" 的项
                            res.data?.unshift(notRemovableItem);  // 将该项添加到数组的开头
                        }
                        this.libraryDbList = res.data
                        Promise.resolve(res.data);
                    } else {
                        Promise.reject(res.msg);
                    }
                }else {
                    Promise.resolve(this.libraryDbList);
                }
            }catch (e) {
                Promise.reject(e);
            }
        },
        setCurLibraryInfo(value:Library|null){
            this.curLibraryInfo = value
        },
        setCurDataDb(value:LibraryDb|null){
            this.curDataDb = value
        },
        setBatchParams(value:{
            docdb_id: string,
            select_all: boolean,
            cancel_list: any[],
            select_list: any[],
            searchOptions?: any
            total?: number
        }){
            /*
              "当select_all为true时，传pmids",
              "当select_all为false时，传doc_hash_list, docdb_id"
            */
            this.batchParams = value;
            const {select_all} = value;
            if(select_all === false){
                this.batchParams.pmids = value.select_list.map((item:any) => item.pmid);
                this.batchParams.doc_hash_list = value.select_list.map((item:any) => item.doc_hash);
            }else {
                this.batchParams.pmids = value.cancel_list.map((item:any) => item.pmid);
                this.batchParams.doc_hash_list = value.cancel_list.map((item:any) => item.doc_hash);
            }
        },
        clearBatchParams(){
            this.batchParams = {
                docdb_id: "",
                select_all: false,
                cancel_list: [],
                select_list: [],
                pmids: [],
                doc_hash_list: [],
                searchOptions:{}
            }
        },
        // 添加文件到上传队列
        addFile(file: File,fileId:any) {
            // const fileId = Date.now().toString()
            const uploadFile: FileProps = {
                id: fileId,
                uploadType: 1,
                status: 1,
                progress: 0,
                uploadLabel:'待上传',
                ...file
            }
            this.uploadFileList.set(fileId, uploadFile)
        },
        startUpload(fileId: string|number){
            const file = this.uploadFileList.get(fileId);
            file.status = 2;
            file.uploadLabel = '上传中';
            // 初始化模拟上传
            this.uploadFileList.set(fileId, file)
            this.updateFile(fileId)
        },
        updateFile(fileId: string|number,fileNew?:any){
            const file = this.uploadFileList.get(fileId);
            if (!file) return;
            const objNew = {...file,
                progress: fileNew?.progress || file.progress,
                status: fileNew?.status || file.status,
                doc_hash: fileNew?.doc_hash,
                uploadType: fileNew?.uploadType || file.status
            }
            const {uploadType} = objNew;
            let uploadLabel = "待上传";
            //uploadType：1
            switch (objNew.status){
                case 1:
                    uploadLabel = uploadType === 1?'待上传':'解析中';
                    break;
                case 2:
                    uploadLabel = uploadType === 1?'上传中':'解析中';
                    break;
                case 3:
                    uploadLabel = uploadType === 1?'上传成功':'上传成功';
                    break;
                case 4:
                    uploadLabel = uploadType === 1?'上传成功':'解析成功';
                    break;
                case 5:
                    uploadLabel = uploadType === 1?'上传失败':'解析错误';
                    break;
            }
            objNew.uploadLabel = uploadLabel;
            this.uploadFileList.set(fileId, objNew);
            // 条件分支处理
            if (file.uploadType === 1) {
                if (file.status === 2) {
                    this.handleProgressSimulation(fileId)
                } else if (file.status === 3) {
                    this.handleFinalStatus(fileId)
                }
            }
        },
        // 假进度模拟（自动递增至99%）
        handleProgressSimulation(fileId: string|number) {
            const intervalId = window.setInterval(() => {
                const file = this.getFile(fileId)
                if (!file || file.progress >= 99) {
                    clearInterval(intervalId)
                    return
                }

                this.uploadFileList.set(fileId, {
                    ...file,
                    progress: Math.min(file.progress + 5, 99)
                })
                this.forceMapUpdate()
            }, 500)

            this.setFileInterval(fileId, intervalId)
        },

        // 最终状态处理（100%后重置）
        handleFinalStatus(fileId: string|number) {
            const file = this.getFile(fileId)
            if (!file) return

            // 更新到100%
            this.uploadFileList.set(fileId, { ...file, progress: 100 })
            this.forceMapUpdate()

            // 延迟重置状态
            window.setTimeout(() => {
                const currentFile = this.getFile(fileId)
                if (!currentFile) return

                this.uploadFileList.set(fileId, {
                    ...currentFile,
                    uploadType: 2,
                    status: 2,
                    progress: 0
                })
                this.forceMapUpdate()
            }, 1000)
        },
        // 辅助方法
        getFile(fileId: string|number) {
            return this.uploadFileList.get(fileId)
        },
        setFileInterval(fileId: string|number, intervalId: number) {
            const file = this.getFile(fileId)
            if (file) {
                this.uploadFileList.set(fileId, { ...file, intervalId })
                this.forceMapUpdate()
            }
        },
        // 强制触发 Map 更新
        forceMapUpdate() {
            this.uploadFileList = new Map(this.uploadFileList) as unknown as Map<string, FileProps>
        },
        //
        setUploadFiles(files: UploadFile[]) {
            //去除status为success的文件
            this.uploadFiles = files.filter(f => f.status !== 'success');
            console.log('setUploadFiles',this.uploadFiles)
            if(this.uploadFiles.length === 0){
                //删除持久化数据
                sessionStorage.removeItem(STORAGE_KEY);
            }
            const persistData = this.uploadFiles.map(f => ({
                uid: f.uid,
                name: f.name,
                status: f.status,
                uploadProgress: f.uploadProgress,
                parseProgress: f.parseProgress,
                lastModified: f.lastModified,
                size: f.raw?.size,
                md5: f.md5,
                isNew: f.isNew
            }))
            sessionStorage.setItem(STORAGE_KEY, JSON.stringify(persistData))
        },
        removeUploadFile(fileId: string|number) {
            this.uploadFiles = this.uploadFiles.filter(f => f.uid !== fileId);
            this.uploadFileList.delete(fileId);
            this.forceMapUpdate()
            //删除持久化数据
            sessionStorage.removeItem(STORAGE_KEY);
        },
        updateUploadFile(fileId: string|number, file: any) {
            const index = this.uploadFiles.findIndex(f => f.uid === fileId);
            if (index !== -1) {
                this.uploadFiles[index] = {...this.uploadFiles[index],...file};
            }
            this.forceMapUpdate()
        },
        async checkPdfExists(doc: any, docdb_id?: string): Promise<any> {
          // const checkWaitMsg = ElMessage({
          //   type: "warning",
          //   duration: 0,
          //   message: i18n.global.t("copilot.aiProcessing"),
          // });
          // const timeout = setTimeout(async () => {
          //   const checkPdfCancel = pendingXHRMap.get(
          //     JSON.stringify({
          //       duplicatedKey: "postchat_svr/check_pdf_exists",
          //     })
          //   );
          //   if (checkPdfCancel) {
          //     await this.checkPdfExists(doc, docdb_id);
          //   }
          // }, 1000 * 60);
          // let timeout: ReturnType<typeof setTimeout> | null;
          let res
          try {
            this.checkPdfLoading = true;
            res = await chatService.checkPdfExists({ attach_id: doc.doc_hash, doi: doc.doi});
            // 1是正在解析， 0是完成， 下载失败 -1
            if (res.ret === 0) {
              if(window.isMobile) {
                router.push({
                  name: "LiteratureAssistant",
                  query: {
                    doc_hash: doc.doc_hash, docdb_id
                  },
                });
              } else {
                const routeData = router.resolve({ name: "LiteratureAssistant", query: { doc_hash: doc.doc_hash, docdb_id } });
                window.open(routeData.href, "_blank");
              }
              this.checkPdfLoading = false;
              this.pdfDownloadStatus = 3
              this.checkWaitMsg?.close();
              this.checkWaitMsg = null;
            } else if (res.ret === 1) {
              // 正在解析10秒轮询一次
              if (this.pdfCheckTimeout) {
                clearTimeout(this.pdfCheckTimeout);
              }
              this.pdfCheckTimeout = setTimeout(async () => {
                    await this.checkPdfExists(doc, docdb_id);
                }, 1000 * 10);
              console.log("setTimeout", setTimeout)
            } else {
              this.showPdfDownloadError = true;
              this.checkPdfLoading = false;
              this.pdfDownloadStatus = 1;
              this.checkWaitMsg?.close();
              this.checkWaitMsg = null;
              ElMessage.warning(
                res.ret === -1 ? res.msg : i18n.global.t("copilot.noInterpretationTips")
              );
              // return;
            }
          } catch (error) {
            console.log(error);
            this.checkPdfLoading = false;
          } finally {
            // checkWaitMsg.close();
            // this.checkPdfLoading = false;
            if (res?.ret !== 1  && this.pdfCheckTimeout) {
              clearTimeout(this.pdfCheckTimeout);
            }
          }
        },
        async createDocSession(doc: any, docdb_id?: string): Promise<any> {
          const { doc_hash,doi } = doc
          if (!doc_hash) {
            ElMessage.warning(i18n.global.t("copilot.noInterpretationTips"));
            return;
          }

          if (doc.is_upload===true || doc.md5) {
            if(window.isMobile) {
              router.push({
                name: "LiteratureAssistant",
                query: {
                  doc_hash: doc.doc_hash, docdb_id, is_upload: (doc.is_upload === true).toString()
                },
              });
            } else {
              const routeData = router.resolve({ name: "LiteratureAssistant", query: { doc_hash: doc.doc_hash, docdb_id, is_upload: (doc.is_upload === true).toString() } });
              window.open(routeData.href, "_blank");
            }
            return;
          }

          setTimeout(() => {
            if(this.checkPdfLoading) {
              this.checkWaitMsg = ElMessage({
                type: "warning",
                duration: 0,
                message: i18n.global.t("copilot.aiProcessing"),
              });
            }
          }, 1000 * 5); // 5s后提示正在处理

          await this.checkPdfExists(doc, docdb_id)
        },
        createDocdbSession(docdb_id: string) {
          const routeData = router.resolve({ name: "LiteratureAssistant", query: { docdb_id } });
          window.open(routeData.href, "_blank");
        }
    },
});
