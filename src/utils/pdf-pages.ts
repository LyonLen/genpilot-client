import { ElMessage } from "element-plus";
import * as PDFJS from "pdfjs-dist";
import PdfWorker from 'pdfjs-dist/legacy/build/pdf.worker.min.mjs?url'
import { getObjectURL } from "./object-url";
import i18n from "@/locales";


PDFJS.GlobalWorkerOptions.workerSrc = PdfWorker;
// PDFJS.GlobalWorkerOptions.workerSrc = "pdfjs-3.7.107-dist/build/pdf.worker.js";

// 获取pdf页数
export const getPdfPage = async (file: any) => {
  const url = getObjectURL(
    new Blob([file], { type: "application/pdf" })
  );
  const loadingTask = PDFJS.getDocument(url);
  try {
    const res = await loadingTask.promise;
    return res._pdfInfo?.numPages;
  } catch (error: any) {
    const errorMessage = error?.message;
    switch (errorMessage) {
      case "No password given":
        ElMessage.error(i18n.global.t("library.subscribed.noPasswordGiven"));
        break;
      default:
        ElMessage.error(error!.message);
        break;
    }
    return -1;
  } finally {
    window.URL.revokeObjectURL(url);
  }
};