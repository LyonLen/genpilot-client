import {libraryServices} from "@/services";
import {ElMessage} from "element-plus";
import {useLibraryStore} from "@/stores";

import i18n from "@/locales";
import {addRecentRead} from "@/views/literature/hooks/add-recent-read";

export const addSubscription = async (journals:any[],meshs:any[]) => {
    const res = await libraryServices.docdb_subscription_manage({
        journal: journals,
        mesh: meshs
    })
}

//速读
export const openPdf = (item:any, docdb_id?:string) => {
    console.log("docdb_id",docdb_id);
    // eslint-disable-next-line no-mixed-spaces-and-tabs
 	addRecentRead(item,docdb_id);
    if((item.pmc||item.is_upload)){
        useLibraryStore().createDocSession(item, docdb_id);
    }else {
        ElMessage.warning(i18n.global.t('library.subscribed.goDoi'));
        setTimeout(()=>{
            window.open('https://doi.org/' + item.doi);
        },5000)
    }
}