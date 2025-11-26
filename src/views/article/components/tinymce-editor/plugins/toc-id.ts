// tocid plugin header添加ID插件
export default (editor: any) => {
  editor.on("change Redo Undo SetContent BlocksTextUpdate", (e: any) => {
    const elements = editor.dom.select('h1:not([id]), h2:not([id]), h3:not([id]), h4:not([id]), h5:not([id])')
    elements.forEach((element: HTMLElement) => {
      const randomId = 'mcetoc_' + Math.random().toString(36).substr(2, 9);
      element.setAttribute('id', randomId);
    });
  });
};