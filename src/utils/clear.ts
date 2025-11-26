import { ElMessageBox } from "element-plus";

export const clearLoginInfo = () => {
  // localStorage.removeItem("cld:user");
  localStorage.removeItem("genpt:pdfjs.history");
  // localStorage.removeItem("cld:token");
  localStorage.removeItem("genpt:user_id");
  handleOverdue();
};

const handleOverdue = () => {
  // 移动端webview登录过期不跳转登录页，弹过期提示
  if (window.isWebview) {
    window?.dd?.postMessage({
      action: "refreshToken"
    })
    ElMessageBox.confirm(
      'PC端已登录，是否切换钉钉小程序？',
      '提示',
      {
        confirmButtonText: '是',
        cancelButtonText: '否',
        type: 'warning',
      }
    )
      .then(() => {
        location.reload();
      })
    return
  }
  if (window.parent !== window) {
    window.parent.location.href = location.origin + `/#/login?redirectUrl=${encodeURIComponent(window.parent.location.href)}`
  } else if (import.meta.env.VITE_APP_ENV === "dev" && location.origin !== import.meta.env.VITE_DOMAIN_CLOUD) {
    ElMessageBox.prompt('请在<a href="https://test-cloud.stomics.tech/">云平台测试环境</a>登录后从Local storage取cld:token的值并粘贴到下方',
      '请输入云平台Token', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      dangerouslyUseHTMLString: true,
      inputPattern:
        /\S/,
      inputErrorMessage: 'Token不能为空',
    })
      .then(({ value }) => {
        localStorage.setItem("cld:token", value || "")
        location.reload();
      })
    return
  } else {
    window.location.href = location.origin + `/#/login?redirectUrl=${encodeURIComponent(window.location.href)}`
  }
};

