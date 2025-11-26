// 打字机队列
export class Typewriter {
  private queue: string[] = [];
  private consuming = false;
  private timmer: any;
  private onConsume: (str: string) => void;
  constructor(onConsume: (str: string) => void) {
    this.onConsume = onConsume;
  }
  // 输出速度动态控制
  dynamicSpeed() {
    const speed = 5000 / this.queue.length;
    if (speed > 50) {
      return 50;
    } else {
      return speed;
    }
  }
  // 添加字符串到队列
  add(str: string) {
    if (!str) return;
    this.queue.push(...str.split(""));
  }
  // 消费
  consume() {
    if (this.queue.length > 0) {
      const str = this.queue.shift();
      str && this.onConsume(str);
    }
  }
  // 消费下一个
  next() {
    this.consume();
    // 根据队列中字符的数量来设置消耗每一帧的速度，用定时器消耗
    this.timmer = setTimeout(() => {
      this.consume();
      if (this.consuming) {
        this.next();
      }
    }, this.dynamicSpeed());
  }
  // 开始消费队列
  start() {
    this.consuming = true;
    this.next();
  }
  // 结束消费队列
  done() {
    this.consuming = false;
    clearTimeout(this.timmer);
    // 把queue中剩下的字符一次性消费
    this.onConsume(this.queue.join(""));
    this.queue = [];
  }
}

// 递归找到DOM下最后一个元素节点
const findLastElement = (element: HTMLElement): HTMLElement => {
  // 如果该DOM没有子元素，则返回自身
  if (!element.children.length) {
    return element;
  }
  const lastChild = element.children[element.children.length - 1];
  // 如果最后一个子元素是元素节点，则递归查找
  if (lastChild && lastChild.nodeType === Node.ELEMENT_NODE) {
    return findLastElement(lastChild as HTMLElement);
  }
  return element;
}

// 添加闪烁光标typing class
export const addTypingHtml = (htmlInfo: string) => {
  // 未完成添加输入光标样式
  const tpl = document.createElement("div");
  tpl.innerHTML = htmlInfo;
  let lastChild = tpl.lastElementChild || tpl;
  // 如果是pre标签，就在pre标签中找到class为hljs的元素
  if (lastChild.tagName === "PRE") {
    lastChild = lastChild.getElementsByClassName("hljs")[0] || lastChild;
  }
  // 兼容是ul标签的情况，找到OL标签内部的最后一个元素
  if (lastChild.tagName === "OL") {
    lastChild = findLastElement(lastChild as HTMLElement);
    // 最后一个节点之后仍有字符的情况
    if (
      lastChild?.nextSibling &&
      (lastChild?.nextSibling as CharacterData)?.data !== "\n"
    ) {
      lastChild = lastChild.parentElement as HTMLElement;
    }
  }
  // 向最后一个子元素中添加样式实现光标
  lastChild?.classList.add("typing");
  return tpl.innerHTML;
};

