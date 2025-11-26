import { defineStore } from "pinia";
import i18n from "@/locales";
// import { UserService } from "@/api";

export type langType = "zh-CN" | "en";

interface PreferencesState {
  lang: langType;
}

const inIframe = window.parent !== window

export const usePreferencesStore = defineStore("locale", {
  // persist: {
  //   key: "preferences",
  //   paths: ["lang", "zone", "zoneConfig"],
  // },
  state: (): PreferencesState => {
    return {
      lang: (inIframe ? (["zh-CN", "en"].includes(localStorage.getItem("cld:lang") || "") ? localStorage.getItem("cld:lang") : "en") : localStorage.getItem("genpt:lang") || "zh-CN") as langType,
    };
  },
  actions: {
    setLocale(value: langType) {
      this.lang = value;
      i18n.global.locale.value = value === "zh-CN" ? "zhCn" : "en";
      localStorage.setItem("genpt:lang", value);
      const pdfIframe = document.querySelector("#copilot-pdf") as HTMLIFrameElement
      pdfIframe?.contentWindow?.location.reload()
    },
  },
});

