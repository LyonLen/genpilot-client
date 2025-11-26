import { createI18n } from "vue-i18n";
import zhCn from "./zh-cn";
import en from "./en";
const lang = JSON.parse(localStorage.getItem("preferences") as string)?.lang;
const i18n = createI18n({
  legacy: false,
  globalInjection: true,
  locale: lang === "en" ? "en" : "zhCn",
  messages: {
    zhCn,
    en,
  },
});

export default i18n;