import {libraryServices} from "@/services";
import {ElMessage} from "element-plus";

export async function addRecentRead (params: any,docdb_id?:string) {
    if(docdb_id === '1-1')return;
    const res = await libraryServices.docdb_browsing_insert({
        data: JSON.stringify(params)
    });
    if(res.ret === 0) {
        console.log('添加最近阅读成功');
    }else {
        ElMessage.error(res.msg);
    }
}

