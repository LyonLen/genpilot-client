import {addTypingHtml, checkIsJSON, clearLoginInfo, md, Typewriter,SSE} from "@/utils";
import {dayjs, ElMessage} from "element-plus";
import {useCopilotStore, usePreferencesStore} from "@/stores";
import {computed, ref} from "vue";
import i18n from "@/locales";

const lang = computed(() =>
    i18n.global.locale.value === "zhCn" ? "zh" : "en"
);
const copilotStore = useCopilotStore();
const source = ref({});
const typewriter = ref({});
const msgTime = 0;
export function stopSSE(name:string) {
    source.value[name] && source.value[name].close();
    //暂停上一次得
    typewriter.value[name] && typewriter.value[name].done();
    updateMessageList( '',true,()=>{})
}
export const creatSSE = (url:string,params:any,
                         updateContent:(htmlVal:any)=>void,
                         scrollDown:()=>void,name:string) => {
    source.value[name] =  new SSE(
        import.meta.env.VITE_URL_GENPILOT_BACKEND + url,
        {
            headers: {
                "Content-Type": "application/json",
                "Accept-Language": lang.value,
                "X-Access-Token": localStorage.getItem("cld:token") || "",
                "copilot-user-id": copilotStore.user_info?.user_id || 0,
                // "response-Type": "text/event-stream",
                // "Accept":"text/event-stream"
            },
            payload: JSON.stringify(params),
        }
    );
    let answer = "";
    typewriter.value[name] = new Typewriter((str: string) => {
        answer += str || "";
        updateMessageList(answer || '',false,updateContent);
        scrollDown();
    });

    //监听事件
    source.value[name].addEventListener("message", async function (e: any) {
        // console.log("流式", e);
        if (e && e.data && checkIsJSON(e.data)) {
            const payload = JSON.parse(e.data);
            console.log("payload", payload);
            const isStop = payload.ai_message === "\n\n";
            typewriter.value[name].add(payload.ai_message ?? "");
            if (isStop) {
                typewriter.value[name].done();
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
    source.value[name].addEventListener("readystatechange", function (e: any) {
        setTimeout(() => {
            if (e.readyState === 1) {
                typewriter.value[name].start();
            }
            if (e.readyState === 2) {
                // 继续执行
                setTimeout(() => {
                    scrollDown();
                }, msgTime + 50);
            }
        }, 50);
    });
    source.value[name].addEventListener("error", function (e: any) {
        typewriter.value[name].done();
        handleError();
    });

    source.value[name].stream();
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