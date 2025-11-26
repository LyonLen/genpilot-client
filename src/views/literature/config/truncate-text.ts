import {nextTick} from "vue";

export const truncateText = (el:any,text:string) =>{
     const maxWidth = (el && el.$el?.offsetWidth) || (document.body.clientWidth - 300); // 盒子的实际宽度
     // const text = box.innerText; // 盒子中的文本
     let truncatedText = text;
     const ellipsis = '...';
     truncatedText = truncatedText.substring(0, parseInt((maxWidth + 40)*2 / 7)); // 截取文本
     text = truncatedText + ellipsis;
     return text;
 }

