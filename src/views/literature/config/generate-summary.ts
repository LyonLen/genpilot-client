import {addTypingHtml, checkIsJSON, clearLoginInfo, md, Typewriter, SSE, escapeBrackets} from "@/utils";
import {dayjs, ElMessage} from "element-plus";
import {useCopilotStore, usePreferencesStore} from "@/stores";
import {computed, ref} from "vue";
import i18n from "@/locales";

const lang = computed(() =>
    i18n.global.locale.value === "zhCn" ? "zh" : "en"
);
const copilotStore = useCopilotStore();
const source = ref();
const typewriter = ref();
const msgTime = 0;
export const handleStop = () => {
    if (source.value) {
        if (source.value?.readyState !== source.value?.CLOSED) {
            source.value.close && source.value.close();
        }
        // 清除闪烁光标
        typewriter.value && typewriter.value.done && typewriter.value.done();
        source.value = false;
    }
};
const url_doc_hash = ref<any>({});
export const creatSSE = (url:string,params:any,
                         updateContent:(htmlVal:any)=>void,
                         scrollDown:()=>void) => {
    source.value =  new SSE(
        import.meta.env.VITE_URL_GENPILOT_BACKEND + url,
        {
            headers: {
                "Content-Type": "application/json",
                "Accept-Language": lang.value,
                "X-Access-Token": localStorage.getItem("cld:token") || "",
                "copilot-user-id": copilotStore.user_info?.user_id || 0,
            },
            payload: JSON.stringify(params),
        }
    );
    let answer = "";
    typewriter.value = new Typewriter((str: string) => {
        answer += str || "";
        updateMessageList(answer || '',false,updateContent);
        scrollDown();
    });

    const streamList:any[] = [];
    //监听事件
    source.value.addEventListener("message", async function (e: any) {
        // console.log("流式", e);
        if (e && e.data && checkIsJSON(e.data)) {
            const payload = JSON.parse(e.data);
            const {data,stream_status,url_doc_hash_map} = checkIsJSON(payload.ai_message)?
                JSON.parse(payload.ai_message) :
                {data:'',stream_status:"",url_doc_hash_map:{}};

            url_doc_hash_map && (url_doc_hash.value = url_doc_hash_map);
            const isStop = stream_status === 'completed';
            streamList.push(data);
            typewriter.value.add(data || "");
            if (isStop) {
                typewriter.value.done();
                updateMessageList( answer,true,updateContent)
            }
        } else {
            const response = e.source.xhr.response;
            if (response && checkIsJSON(response)) {
                const responseJSON = JSON.parse(response);
                if (responseJSON.code == 401) {
                    clearLoginInfo();
                    return;
                } else if (responseJSON.ret > 200000) {
                    handleError();
                    ElMessage.warning(responseJSON.msg);
                    return;
                } else if (responseJSON.ret !== 0) {
                    handleError();
                }
                if (responseJSON.msg) {
                    ElMessage.error(responseJSON.msg);
                }
                return;
            }
            handleError();
        }
    });
    source.value.addEventListener("readystatechange", function (e: any) {
        setTimeout(() => {
            if (e.readyState === 1) {
                typewriter.value.start();
            }
            if (e.readyState === 2) {
                // 继续执行
                setTimeout(() => {
                    scrollDown();
                }, msgTime + 50);
            }
        }, 50);
    });
    source.value.addEventListener("error", function (e: any) {
        typewriter.value.done();
        handleError();
    });

    source.value.stream();
}
//处理数据
export const handleData = (dataList: any[],callback:(htmlVal:any)=>void,) => {
    let answer = "";
    typewriter.value = new Typewriter((str: string) => {
        answer += str || "";
        updateMessageList(answer || '',false,callback);
        // scrollDown();
    });
    dataList.forEach((item: any) => {
        const {data, stream_status} = checkIsJSON(item) ?
            JSON.parse(item) :
            {data: '', stream_status: ""};
        typewriter.value.add(data || "");
    })
    typewriter.value.done();
    updateMessageList(answer, true, callback)
}



// 普通会话错误处理
const handleError = () => {
    updateMessageList(i18n.global.t("copilot.errorResponse"), true);
};

const updateMessageList = (answer: string, complete = false,addHTmlCallBack?:(htmlVal:any)=>void) => {
    const regex = /\*\*([^*]+?)\*\*/g; // 防止匹配空&zwnj;**或嵌套**&zwnj;
    let htmlInfo = escapeBrackets(md.render(answer)).replace(regex, '<strong>$1</strong>');
    if (htmlInfo && !complete) {
        htmlInfo = addTypingHtml(htmlInfo);
    }
    const answerItem = {
        htmlInfo,
        answer,
        complete,
        url_doc_hash_map: url_doc_hash.value,
    };
    addHTmlCallBack && addHTmlCallBack(answerItem);
};