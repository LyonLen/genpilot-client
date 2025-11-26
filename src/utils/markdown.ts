import hljs from "highlight.js";
import MarkdownIt from "markdown-it";

// 处理markdown语法中的公式中[]和()
export const escapeBrackets = (text: string) => {
  const escapeDollarSpace = (text: string) => {
    // 匹配单个$包围的内容，注意排除连续的$$情况
    // 正则解释：
    // 1. (?<!\$)\$(?!\$) - 匹配单个$，前后都不是$
    // 2. \s*(.*?)\s* - 匹配中间的内容，包括可能的前后空格
    // 3. (?<!\$)\$(?!\$) - 再次匹配单个$，前后都不是$
    return text.replace(/(?<!\$)\$(?!\$)\s*(.*?)\s*(?<!\$)\$(?!\$)/g, (_match, content) => {
      // 将内容前后的空格去掉，保留内容本身
      return `$${content.trim()}$`;
    });
  }

  const pattern = /(```[\s\S]*?```|`.*?`)|\\\[([\s\S]*?[^\\])\\\]|\\\((.*?)\\\)/g
  return text.replace(pattern, (match, codeBlock, squareBracket, roundBracket) => {
    if (codeBlock) {
      return escapeDollarSpace(codeBlock)
    } else if (squareBracket) {
      return `$$${squareBracket}$$`
    } else if (roundBracket) {
      return `$${roundBracket.trim()}$`
    }
    return match
  })
}

export const md: MarkdownIt = new MarkdownIt({
  html: true,
  breaks: true,
  highlight: function (code, language) {
    let defaultLanguage = language;
    if (!(language && hljs.getLanguage(language))) {
      defaultLanguage = "json"
    }
    try {
      const codeDom = document.createElement("pre")
      const codeHtml = `<code class="hljs language-${defaultLanguage}">` +
        hljs.highlight(code, { language: defaultLanguage }).value +
        "</code>";
      codeDom.innerHTML = codeHtml;
      return codeDom.outerHTML;
    } catch (__) { }
    return (
      '<pre class="hljs"><code>' + md.utils.escapeHtml(code) + "</code></pre>"
    );
  },
});

export const mdNoBtn: MarkdownIt = new MarkdownIt({
  highlight: function (code, language) {
    if (language && hljs.getLanguage(language)) {
      try {
        return (
          `<pre><code class="hljs language-${language}">` +
          hljs.highlight(code, { language }).value +
          "</code></pre>"
        );
      } catch (__) { }
    }
    return (
      '<pre class="hljs"><code>' + md.utils.escapeHtml(code) + "</code></pre>"
    );
  }
})

