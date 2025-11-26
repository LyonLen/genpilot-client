import type { Writing } from "@/types";
import { useCopilotStore } from "@/stores";
import { computed } from "vue";

export function useArticle() {
  const copilotStore = useCopilotStore();
  const isNewArticle = computed(() => copilotStore.isNewArticle)
  const getCurrentWriting = async (item: Writing) => {
      await copilotStore.getCurrentWriting(item.writing_id);
  };
  return { getCurrentWriting, isNewArticle }
}

//给html动态注入样式
export function styleOls(container: string) {
  if (!container) return;
//container是字符串中<ol>标签变成<ol style='list-style-position: outside;padding-inline-start: 24px;'>
  //<ul>变成<ul style='list-style-position: outside;padding-inline-start: 16px;list-style-type:disc;'>
  //<ul>里面包裹的<ul> 变成<ul style='list-style-type:none;list-style-type:disc;'>
  return container.replace(/<ol>/g, "<ol style='list-style-position: outside;padding-inline-start: 24px;'>")
      .replace(/<ul>/g, "<ul style='list-style-position: outside;padding-inline-start: 16px;list-style-type:disc;'>")
        .replace(/<ul><ul>/g, "<ul style='list-style-type:none;list-style-type:disc;'>")

}