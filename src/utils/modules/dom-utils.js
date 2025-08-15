/* eslint-disable prefer-rest-params */
// 获取目标节点的纯文本内容
// 这里只涉及到了之后可能会用到的一些节点

function getDomValue(elem) {
  // console.log('获取输入的内容', elem)
  let res = "";
  const images = [];
  let arr = Array.from(elem.childNodes);
  // 移除最后一个换行符（如果有）
  if (arr[arr.length - 1] && arr[arr.length - 1].nodeName === "BR" && arr.length > 1) {
    arr = arr.splice(0, arr.length - 1);
  }
  arr.forEach((child) => {
    if (child.nodeName === "#text") {
      res += child.nodeValue;
    } else if (child.nodeName === "BR") {
      res += "\n";
    } else if (child.nodeName === "P") {
      res += `\n${getDomValue(child).res}`;
    } else if (child.nodeName === "SPAN") {
      res += getDomValue(child).res;
    } else if (child.nodeName === "BUTTON") {
      res += getDomValue(child).res;
    } else if (child.nodeName === "IMG" && child.classList.contains("emoji-insert")) {
      // 如果是表情图片，提取 title 作为文本
      res += child.title;
    } else if (child.nodeName === "IMG" && child.classList.contains("picture-insert")) {
      images.push(child);
    } else if (child.nodeName === "DIV") {
      const s = Array.from(child.childNodes);
      // eslint-disable-next-line no-irregular-whitespace
      if (
        (s.length === 1 && s[0].nodeName === "BR") ||
        (child.previousSibling && child.previousSibling.nodeName === "BR")
      ) {
        // 处理复制粘贴钉钉内容多换行问题
        res += getDomValue(child).res;
      } else {
        res += `\n${getDomValue(child).res}`;
      }
    } else if (child.nodeName === "A") {
      const anchor = child;
      if (anchor.getAttribute("data-miniprogram-appid") !== null) {
        const appid = anchor.getAttribute("data-miniprogram-appid");
        const path = anchor.getAttribute("data-miniprogram-path");
        const innerHTML = anchor.innerHTML
          .replace(/<br>/g, "")
          .replace(/<span (.*?)>/gi, "")
          .replace(/<\/span>/gi, "");
        res += `<a href='https://www.baidu.com/' data-miniprogram-appid='${appid}' data-miniprogram-path='${path}'>${innerHTML}</a>`;
      } else if (anchor.href !== null) {
        const innerHTML = anchor.innerHTML
          .replace(/<br>/g, "")
          .replace(/<span (.*?)>/gi, "")
          .replace(/<\/span>/gi, "");
        res += `<a href='${anchor.href}'>${innerHTML}</a>`;
      }
    }
  });
  // return res
  return { res, images };
}

// 统计字数
function getDomValuelength(elem) {
  const reg = /<a[^>]+?href=["']?([^"']+)["']?[^>]*>([^<]+)<\/a>/gi;
  const data = elem.toLowerCase().replace(reg, function (_$1, _$2, $3) {
    return $3;
  });
  return data.length;
}

// 往光标位置插入HTML片段
function insertHtmlAtCaret(html) {
  let sel, range, frag;
  if (window.getSelection) {
    sel = window.getSelection();
    if (sel?.getRangeAt && sel.rangeCount) {
      range = sel.getRangeAt(0);
      range.deleteContents();
      const el = document.createElement("div");
      el.innerHTML = html;
      frag = document.createDocumentFragment();
      let node;
      let lastNode;
      while ((node = el.firstChild)) {
        lastNode = frag.appendChild(node);
      }
      range.insertNode(frag);
      if (lastNode) {
        range = range.cloneRange();
        range.setStartAfter(lastNode);
        range.collapse(true);
        sel.removeAllRanges();
        sel.addRange(range);
      }
    }
  }
}

// 获取光标位置
function getCursortPosition(element) {
  let caretOffset = 0;
  const doc = element.ownerDocument || element.document;
  const win = doc.defaultView || doc.parentWindow;
  let sel;
  if (element.tagName === "DIV") {
    // 谷歌、火狐
    sel = win?.getSelection() || null;
    if (sel && sel.rangeCount > 0) {
      // 选中的区域
      const range = sel.getRangeAt(0);
      if (range) {
        const preCaretRange = range.cloneRange(); // 克隆一个选中区域
        preCaretRange.selectNodeContents(element); // 设置选中区域的节点内容为当前节点
        preCaretRange.setEnd(range.endContainer, range.endOffset); // 重置选中区域的结束位置
        // caretOffset = preCaretRange.toString().length
        const tempElem = preCaretRange.cloneContents();
        // 创建一个临时容器来处理 DocumentFragment
        const container = document.createElement("div");
        container.appendChild(tempElem);
        caretOffset = getDomValue(container).res.replace(/\n/g, "").length;
      }
    }
  } else {
    // IE
    caretOffset = element.selectionEnd || 0;
  }
  return caretOffset;
}

// 防抖函数
function debounce(func, wait) {
  let timer = null;

  return function (...args) {
    const context = this;

    timer && clearTimeout(timer);
    timer = setTimeout(function () {
      func.apply(context, args);
    }, wait);
  };
}

export { getDomValue, insertHtmlAtCaret, getCursortPosition, debounce, getDomValuelength };
