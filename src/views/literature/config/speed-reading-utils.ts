import {addTypingHtml, checkIsJSON, clearLoginInfo, md, Typewriter,SSE} from "@/utils";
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
// export function stopSSE() {
//     source.value && source.value.close();
//     //暂停上一次得
//     typewriter.value && typewriter.value.done();
//     updateMessageList( '',true,()=>{})
// }
// 停止回答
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
            const isStop = payload.ai_message === "\n\n$";//payload.ai_message === "\n\n$"; //&& streamList.slice(-1)[0] === ""
            if (isStop) {
                typewriter.value.done();
                updateMessageList( answer,true,updateContent);
                return
            }
            streamList.push(payload.ai_message);
            typewriter.value.add(payload.ai_message ?? "");
            console.log("是否结束？", isStop, payload.ai_message,Date());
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



// 普通会话错误处理
const handleError = () => {
    updateMessageList(i18n.global.t("copilot.errorResponse"), true);
};

const updateMessageList = (answer: string, complete = false,addHTmlCallBack?:(htmlVal:any)=>void) => {
    let htmlInfo = md.render(answer);
    if (htmlInfo && !complete) {
        htmlInfo = addTypingHtml(htmlInfo);
    }
    const answerItem = {
        htmlInfo,
        answer,
        complete,
    };
    addHTmlCallBack && addHTmlCallBack(answerItem);
};

//处理数据
export const handleData = (dataList: any[],callback:(htmlVal:any)=>void,) => {
    let answer = "";
    typewriter.value = new Typewriter((str: string) => {
        answer += str || "";
        updateMessageList(answer || '',false,callback);
        // scrollDown();
    });
    dataList.forEach(async (item: any,index:number) => {
        const jsonStr = analyMdStr(item);
        const {data} = jsonStr;
        const payload = JSON.parse(data);
        typewriter.value.add(payload.ai_message ?? "");
        console.log(jsonStr)
        if(index === (dataList.length -1)){
            typewriter.value.done();
            updateMessageList(answer, true, callback)
        }
    })
}

const analyMdStr = (chunk: string) => {
    const e = { 'id': null, 'retry': null, 'data': '', 'event': 'message' };
    chunk.split(/\n|\r\n|\r/).forEach(function (line) {
        line = line.trimRight();
        const index = line.indexOf(':');
        if (index <= 0) {
            return;
        }

        const field = line.substring(0, index);
        if (!(field in e)) {
            return;
        }

        const value = line.substring(index + 1).trimLeft();
        if (field === 'data') {
            e[field] +=  checkIsJSON(value)?value:`{"ai_message":${value.replace('\n','\\n')},"stream_status":"${value.startsWith('\n\n')?'stop':'doing'}"}`;
        } else {
            e[field] = value;
        }
    })
    return e;
}