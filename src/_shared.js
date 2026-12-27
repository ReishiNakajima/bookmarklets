// @fn toast
function toast(m) {
  const d = document.createElement('div');
  d.textContent = m;
  d.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:2147483647;background:rgba(0,0,0,.8);color:#fff;padding:8px 12px;border-radius:6px;font:14px/1.6 sans-serif;white-space:pre-line;max-width:80vw;pointer-events:none;transition:opacity .4s';
  document.documentElement.appendChild(d);
  setTimeout(() => {
    d.style.opacity = '0';
    setTimeout(() => d.remove(), 400);
  }, 2500);
}
// @fn copy
async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch (e) {
    const a = document.createElement('textarea');
    a.value = text;
    document.body.appendChild(a);
    a.select();
    document.execCommand('copy');
    a.remove();
  }
}
// @fn overlay
// サイトの CSS の影響を受けない重ね表示の土台。style 属性は CSP で止まることがあるので cssText で指定する
function overlay() {
  const host = document.createElement('div');
  host.style.cssText = 'all:initial;position:fixed;left:0;top:0;z-index:2147483647';
  const root = host.attachShadow({ mode: 'open' });
  document.documentElement.appendChild(host);
  return { host, root };
}
// @fn el
function el(tag, css, text) {
  const e = document.createElement(tag);
  if (css) e.style.cssText = css;
  if (text) e.textContent = text;
  return e;
}
// @fn picker
// 要素をクリックで選ぶモード。apply(要素) は元に戻す関数を返す。同じものをもう一度押すと終了
function picker(name, label, apply, undo) {
  const running = window.__bmPick;
  if (running) running.stop();
  if (running && running.name === name) return;
  const { host, root } = overlay();
  const layer = el('div', 'position:fixed;inset:0;cursor:crosshair');
  const box = el('div', 'position:fixed;display:none;border:2px solid #e53935;background:rgba(229,57,53,.2);pointer-events:none;box-sizing:border-box');
  const bar = el('div', 'position:fixed;left:50%;top:8px;transform:translateX(-50%);white-space:nowrap;background:rgba(0,0,0,.85);color:#fff;padding:6px 12px;border-radius:6px;font:13px/1.6 sans-serif;pointer-events:none', label + ' ／ Z：戻す ／ Esc：終了');
  root.append(layer, box, bar);
  let target = null;
  const show = (x, y) => {
    target = document.elementsFromPoint(x, y).find(e => e !== host && e !== document.documentElement && e !== document.body) || null;
    box.style.display = target ? 'block' : 'none';
    if (!target) return;
    const r = target.getBoundingClientRect();
    box.style.left = r.left + 'px';
    box.style.top = r.top + 'px';
    box.style.width = r.width + 'px';
    box.style.height = r.height + 'px';
  };
  layer.addEventListener('mousemove', e => show(e.clientX, e.clientY));
  layer.addEventListener('click', e => {
    e.stopPropagation();
    show(e.clientX, e.clientY);
    if (!target) return;
    undo.push(apply(target));
    show(e.clientX, e.clientY);
  });
  const onKey = e => {
    if (e.key === 'Escape') stop();
    else if (e.key.toLowerCase() === 'z' && undo.length) undo.pop()();
    else return;
    e.preventDefault();
    e.stopImmediatePropagation();
  };
  const stop = () => {
    removeEventListener('keydown', onKey, true);
    host.remove();
    delete window.__bmPick;
  };
  addEventListener('keydown', onKey, true);
  window.__bmPick = { name, stop };
}
// @fn restyle
// 要素に !important の指定を足し、元に戻す関数を返す
function restyle(node, styles) {
  const before = node.getAttribute('style');
  for (const [k, v] of Object.entries(styles)) node.style.setProperty(k, v, 'important');
  return () => before === null ? node.removeAttribute('style') : node.setAttribute('style', before);
}
// @fn wrapText
// 本文の文字を pattern の単位で span に分ける。inView なら画面に見えている分だけ。unwrap で元に戻す
function wrapText(pattern, inView) {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodes = [];
  for (let n; (n = walker.nextNode());) {
    const p = n.parentElement;
    if (!n.nodeValue.trim() || p.closest('script,style,noscript,textarea,select,svg,[data-bm-w]') || p.isContentEditable) continue;
    if (inView) {
      const r = p.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) continue;
    }
    nodes.push(n);
  }
  const spans = [];
  for (const node of nodes) {
    const frag = document.createDocumentFragment();
    for (const part of node.nodeValue.match(pattern) || []) {
      if (!part.trim()) {
        frag.append(part);
        continue;
      }
      const span = document.createElement('span');
      span.setAttribute('data-bm-w', '');
      span.textContent = part;
      spans.push(span);
      frag.append(span);
    }
    node.replaceWith(frag);
  }
  const unwrap = () => {
    const parents = new Set();
    for (const s of spans) {
      if (!s.parentNode) continue;
      parents.add(s.parentNode);
      s.replaceWith(s.textContent);
    }
    parents.forEach(p => p.normalize());
  };
  return { spans, unwrap };
}
// @fn mainNode
// 本文らしい要素。article が1つならそれ、なければ main、なければ body
function mainNode() {
  const articles = document.querySelectorAll('article');
  return articles.length === 1 ? articles[0] : document.querySelector('main') || document.body;
}
// @fn sentences
// 文章を句点・改行で文に分ける
function sentences(text) {
  return (text.match(/[^。！？!?\n]+[。！？!?]*[」』）)]*/g) || []).map(s => s.trim()).filter(s => s.length > 1);
}
// @fn parseWhen
// 文章の中の日付と時刻を読む。見つからなければ null
function parseWhen(raw, now) {
  // 全角の数字・記号を半角にそろえる
  const s = raw.normalize('NFKC');
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const valid = (y, m, d) => {
    const t = new Date(y, m - 1, d);
    return t.getMonth() === m - 1 && t.getDate() === d ? t : null;
  };
  const found = [];
  const scan = (re, make) => {
    for (const m of s.matchAll(re)) {
      const date = make(m);
      if (date) found.push({ date, at: m.index, end: m.index + m[0].length });
    }
  };
  const noYear = (m, d) => {
    const t = valid(today.getFullYear(), m, d);
    return t && t >= today ? t : valid(today.getFullYear() + 1, m, d);
  };
  scan(/令和\s*(\d{1,2}|元)\s*年\s*(\d{1,2})\s*月\s*(\d{1,2})\s*日/g, m => valid(2018 + (m[1] === '元' ? 1 : +m[1]), +m[2], +m[3]));
  scan(/(?<!\d)(20\d\d)\s*[年/.-]\s*(\d{1,2})\s*[月/.-]\s*(\d{1,2})(?!\d)日?/g, m => valid(+m[1], +m[2], +m[3]));
  scan(/(?<!\d)(\d{1,2})\s*月\s*(\d{1,2})\s*日/g, m => noYear(+m[1], +m[2]));
  scan(/(?<![\d/.])(\d{1,2})\/(\d{1,2})(?![\d/])/g, m => noYear(+m[1], +m[2]));
  scan(/明後日|明日/g, m => new Date(today.getFullYear(), today.getMonth(), today.getDate() + (m[0] === '明日' ? 1 : 2)));
  // 一番前にあるもの。同じ位置なら長く読めたもの（年まで書かれた方）
  found.sort((a, b) => a.at - b.at || b.end - a.end);
  const day = found[0];
  if (!day) return null;

  const T = '(午前|午後)?\\s*(?<!\\d)(\\d{1,2})(?::(\\d{2})|\\s*時(?!間)(?:\\s*(\\d{1,2})\\s*分|(半))?)';
  const re = new RegExp(T + '(?:\\s*(?:[〜~\\-–—―‐−]|から)\\s*' + T + ')?');
  const m = s.slice(day.end).match(re) || s.match(re);
  const minutes = (ap, h, mm1, mm2, half) => {
    let hour = +h;
    const min = half ? 30 : +(mm1 || mm2 || 0);
    if (ap === '午後' && hour < 12) hour += 12;
    return hour <= 29 && min < 60 ? hour * 60 + min : null;
  };
  const start = m ? minutes(m[1], m[2], m[3], m[4], m[5]) : null;
  if (start === null) return { allDay: true, start: day.date };
  let end = m[7] ? minutes(m[6], m[7], m[8], m[9], m[10]) : null;
  // 「午後2時から4時」のように後ろの午後が省かれた形
  if (end !== null && end <= start && !m[6] && end + 720 > start && end < 720) end += 720;
  if (end === null) end = start + 60;
  if (end <= start) end += 1440;
  const at = min => new Date(day.date.getFullYear(), day.date.getMonth(), day.date.getDate(), 0, min);
  return { allDay: false, start: at(start), end: at(end) };
}

// @fn session
// 重ね表示の道具の開閉。もう一度押すか Esc で閉じる。閉じたときの後始末は onStop で足す
function session(name) {
  const key = '__bm_' + name;
  if (window[key]) {
    window[key]();
    return null;
  }
  const { host, root } = overlay();
  const cleanups = [];
  const onKey = e => {
    if (e.key === 'Escape') stop();
  };
  const stop = () => {
    removeEventListener('keydown', onKey, true);
    cleanups.forEach(f => f());
    host.remove();
    delete window[key];
  };
  addEventListener('keydown', onKey, true);
  window[key] = stop;
  return { host, root, stop, onStop: f => cleanups.push(f) };
}
// @fn button
function button(label, onClick) {
  const b = el('button', 'margin:4px 6px 0 0;padding:4px 10px;cursor:pointer;border:1px solid #888;border-radius:6px;background:#f4f4f4;color:#000;font:13px sans-serif', label);
  b.type = 'button';
  b.addEventListener('click', () => onClick(b));
  return b;
}
