import {libraryServices} from "@/services";
import {ElMessage} from "element-plus";
import i18n from "@/locales";
import {ref} from "vue";
import {useLibraryStore} from "@/stores";

const libraryStore = useLibraryStore();
const currentHostpot = ref<any>({});
export const addToSummary = (row:any,selectSuccessCallback:(data:any)=>void) => {
    currentHostpot.value = row;
    if(row.is_collected){
        doCancleEvent(selectSuccessCallback);
    }else {
        doSelectEvent(selectSuccessCallback);
    }
}
const doSelectEvent = async (selectSuccessCallback:(data:any)=>void) => {
    const res = await libraryServices.add_favorite({
        docdb_id_list: [currentHostpot.value.docdb_id] || [],
        doc_data:[
            {
                doc_hash:currentHostpot.value.doc_hash,
                doc_info:JSON.stringify(currentHostpot.value)
            }
        ]
    });
    if(res.ret === 0){
        ElMessage.success(i18n.global.t("copilot.success"));
        libraryStore.refreshRecommend([currentHostpot.value.docdb_id])
        selectSuccessCallback(res.data);
    }else {
        ElMessage.error(res.msg);
    }
}
//取消收藏
const doCancleEvent = async (selectSuccessCallback:(data:any)=>void) => {
    const res = await libraryServices.cancel_favorite({
        docdb_id_list: [currentHostpot.value.docdb_id] || [],
        doc_hash:currentHostpot.value.doc_hash,
        doc_info:JSON.stringify(currentHostpot.value)
    });
    if(res.ret === 0){
        console.log("取消收藏成功",currentHostpot.value.docdb_id);
        ElMessage.success(i18n.global.t("copilot.success"));
        selectSuccessCallback(res.data);
    }else {
        ElMessage.error(res.msg);
    }
}