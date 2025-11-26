/**
* 流转成url
*/
export const getObjectURL = (file: File | Blob) => {
  let url = null;
  if ((window as any).createObjectURL !== undefined) {
    // basic
    url = (window as any).createObjectURL(file);
  } else if (window.webkitURL !== undefined) {
    // webkit or chrome
    try {
      url = window.webkitURL.createObjectURL(file);
    } catch (error) {
      console.log(error);
    }
  } else if (window.URL !== undefined) {
    // mozilla(firefox)
    try {
      url = window.URL.createObjectURL(file);
    } catch (error) {
      console.log(error);
    }
  }
  return url;
};

