export const highLightText = (content:any,searchText:any):string =>{
    // 创建正则表达式，不区分大小写
    const regex = new RegExp(searchText, "gi");

    // 替换文本内容，匹配的部分加上高亮样式
    return  content?.replace(regex, function(match:any) {
        return match?`<span style='color: red;font-weight: bold;'>${match}</span>`:'';
    });
    //
    // return content?.toLowerCase().includes((searchText || '').toLowerCase())?
    //     content.replace(searchText,`<span style='color: red;font-weight: bold;'>${searchText}</span>`):
    //     content
}