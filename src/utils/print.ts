export const onPrint = (copyDom: HTMLElement, title: string) => {
  if (!copyDom) return;
  const titleDom = document.createElement('title')
  const styleDom = document.createElement('style')
  titleDom.innerText = title
  styleDom.innerText = `#list,.code-copy,summary {display: none} @page {margin-top: 20px;margin-bottom: 0}`
  copyDom.appendChild(titleDom)
  copyDom.appendChild(styleDom)
  const htmlTemp = copyDom.innerHTML
  const iframeDom = document.createElement('iframe')

  // 隐藏 iframe
  const attrObj = {
    height: 0,
    width: 0,
    border: 0,
    wmode: 'Opaque'
  }
  const styleObj = {
    display: 'none'
  }
  Object.entries(attrObj).forEach(([key, value]) =>
    iframeDom.setAttribute(key, value as string)
  )
  Object.entries(styleObj).forEach(([key, value]) => {
    (iframeDom.style as any)[key] = value
  })
  document.body.insertBefore(iframeDom, document.body.children[0])
  const iframeWin = iframeDom.contentWindow
  const iframeDocs = iframeWin!.document
  iframeDocs.body.innerHTML = htmlTemp

  // 多页打印
  iframeDocs
    .getElementsByTagName('body')[0]
    .setAttribute('style', 'overflow: visible!important; margin: 0')

  const temporaryTitle = (top as Window).document.title;
  iframeDom.focus();
  // 兼容firefox导出pdf
  if (navigator.userAgent.match(/firefox|fxios/i)) {
    iframeDom.contentDocument!.body.innerHTML = '';
    iframeDom.contentDocument!.write(htmlTemp);
  }
  iframeWin?.print();
  setTimeout(() => {
    // 设置setTimeout关闭打印窗口时恢复document.title
    (top as Window).document.title = temporaryTitle;
  });
}

