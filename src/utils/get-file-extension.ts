export const getFileExtension = (filename: string) => {
  return filename.slice(((filename.lastIndexOf(".") - 1) >>> 0) + 2);
};

export const getFileIcon = (filename: string) => {
  const extension = getFileExtension(filename);
  const iconMap: Record<string, string> = {
    pdf: "copilot-file-pdf",
    doc: "copilot-file-doc",
    docx: "copilot-file-doc",
    xls: "copilot-file-excel",
    xlsx: "copilot-file-excel",
    ppt: "copilot-file-ppt",
    pptx: "copilot-file-ppt",
    txt: "copilot-file-txt",
    zip: "copilot-file-zip",
    rar: "copilot-file-zip",
    jpg: "copilot-file-img",
    jpeg: "copilot-file-img",
    png: "copilot-file-img",
    gif: "copilot-file-img",
    svg: "copilot-file-img",
  };
  return iconMap[extension.toLowerCase()] || "copilot-file-default";
};

