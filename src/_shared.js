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
// @fn catSprite
// 右向きの猫の絵。draw(姿勢, 秒, 脚の周期) で walk / stand / sit / groom / nap を描く
function catSprite(SCALE = 0.72) {
const NS = 'http://www.w3.org/2000/svg';
const node = (parent, tag, attrs) => {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  parent.appendChild(e);
  return e;
};
// 毛色は茶トラ・キジ・サバ・黒から。[地の色, しま, 腹, 奥側の脚, 目]
const COATS = [
  ['#e0954a', '#b4682a', '#f8dfbd', '#bd7a3a', '#5d7a1f'],
  ['#8d7356', '#544231', '#d9c8ae', '#6f5a43', '#8a9a2b'],
  ['#9aa0a6', '#5f666e', '#dfe2e5', '#7b8188', '#c2a11e'],
  ['#2f2f33', '#1d1d20', '#45454b', '#222226', '#e3b21c'],
];
const [FUR, STRIPE, BELLY, FAR, EYE] = COATS[Math.floor(Math.random() * COATS.length)];
const svg = document.createElementNS(NS, 'svg');
svg.setAttribute('viewBox', '0 0 200 130');
svg.style.cssText = 'position:fixed;left:0;bottom:0;width:' + 200 * SCALE + 'px;height:' + 130 * SCALE + 'px;overflow:visible;pointer-events:none';
const limb = (parent, color, width) => ({
  line: node(parent, 'path', { fill: 'none', stroke: color, 'stroke-width': width, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
  paw: node(parent, 'ellipse', { rx: 7, ry: 4.5, fill: color === FAR ? FAR : BELLY }),
});
const head = parent => {
  const g = node(parent, 'g', {});
  node(g, 'path', { d: 'M-13,-8 L-12,-30 L1,-17 Z', fill: FUR });
  node(g, 'path', { d: 'M3,-17 L15,-29 L16,-7 Z', fill: FUR });
  node(g, 'path', { d: 'M-10,-13 L-9.5,-24 L-3,-17 Z', fill: '#e8a0a0' });
  node(g, 'ellipse', { cx: 0, cy: 0, rx: 19, ry: 17, fill: FUR });
  node(g, 'path', { d: 'M-4,-17 L-2,-8 M3,-17 L3,-9 M10,-14 L8,-7', stroke: STRIPE, 'stroke-width': 2.5, 'stroke-linecap': 'round' });
  node(g, 'ellipse', { cx: 11, cy: 7, rx: 10, ry: 7, fill: BELLY });
  const eye = node(g, 'ellipse', { cx: 7, cy: -3, rx: 3.4, ry: 4, fill: EYE });
  const pupil = node(g, 'ellipse', { cx: 7.8, cy: -3, rx: 1.2, ry: 3.4, fill: '#111' });
  const lid = node(g, 'path', { d: 'M3,-3 Q7,1 11,-3', fill: 'none', stroke: '#222', 'stroke-width': 1.6, display: 'none' });
  node(g, 'path', { d: 'M17,2 l4,0 l-2,3 Z', fill: '#d9767c' });
  node(g, 'path', { d: 'M19,5 q-1,4 -5,3', fill: 'none', stroke: '#6b4a3a', 'stroke-width': 1 });
  node(g, 'path', { d: 'M14,6 L32,3 M14,8 L31,10 M13,10 L27,16', stroke: '#8a8a8a', 'stroke-width': 0.8 });
  return {
    g,
    close: shut => {
      lid.setAttribute('display', shut ? 'inline' : 'none');
      for (const e of [eye, pupil]) e.setAttribute('display', shut ? 'none' : 'inline');
    },
  };
};
const tailPath = parent => node(parent, 'path', { fill: 'none', stroke: FUR, 'stroke-width': 9, 'stroke-linecap': 'round' });
node(svg, 'ellipse', { cx: 98, cy: 127, rx: 62, ry: 4, fill: 'rgba(0,0,0,.18)' });

// 歩く姿（右向き）
const walk = node(svg, 'g', {});
const farLegs = node(walk, 'g', {});
const body = node(walk, 'g', {});
const tail = tailPath(body);
node(body, 'path', { d: 'M46,76 C46,56 68,54 92,58 C112,60 122,52 138,58 C152,66 150,86 134,90 C112,96 92,86 72,92 C56,96 46,90 46,76 Z', fill: FUR });
node(body, 'path', { d: 'M62,90 C80,86 108,96 134,88 C120,97 80,98 62,90 Z', fill: BELLY });
node(body, 'path', { d: 'M70,57 q4,10 0,18 M86,58 q4,11 0,19 M102,60 q4,10 0,17', fill: 'none', stroke: STRIPE, 'stroke-width': 4, 'stroke-linecap': 'round' });
node(body, 'path', { d: 'M130,64 L150,46 L164,58 L142,82 Z', fill: FUR });
const walkHead = head(body);
const nearLegs = node(walk, 'g', {});
// 脚の順番は 後ろ左 → 前左 → 後ろ右 → 前右。[付け根の x, 周期のずれ, 後ろ脚か, 奥側か]
const LEGS = [[66, 0, true, false], [132, 0.25, false, false], [74, 0.5, true, true], [140, 0.75, false, true]]
  .map(([x, shift, hind, far]) => ({ x, shift, hind, ...limb(far ? farLegs : nearLegs, far ? FAR : FUR, hind ? 11 : 9.5) }));
const STRIDE = 36;
const DUTY = 0.66;
const drawLegs = (phase, moving) => {
  for (const leg of LEGS) {
    const u = (phase + leg.shift) % 1;
    let fx = 0;
    let lift = 0;
    if (moving) {
      // 地面に着いている間は体と同じ速さで後ろへ、浮いている間は弧を描いて前へ
      if (u < DUTY) fx = STRIDE / 2 - STRIDE * u / DUTY;
      else {
        const v = (u - DUTY) / (1 - DUTY);
        fx = -STRIDE / 2 + STRIDE * v * v * (3 - 2 * v);
        lift = Math.sin(Math.PI * v) * 10;
      }
    }
    const hx = leg.x;
    const hy = 80;
    const px = hx + fx + (leg.hind ? -3 : 3);
    const py = 122 - lift;
    const a = 24;
    const b = 24;
    const d = Math.min(a + b - 0.1, Math.hypot(px - hx, py - hy));
    // 2本の骨の関節。後ろ脚は膝が前、前脚は肘が後ろに曲がる
    const angle = Math.atan2(py - hy, px - hx) + (leg.hind ? -1 : 1) * Math.acos((a * a + d * d - b * b) / (2 * a * d));
    const kx = hx + a * Math.cos(angle);
    const ky = hy + a * Math.sin(angle);
    leg.line.setAttribute('d', 'M' + hx + ',' + hy + ' L' + kx + ',' + ky + ' L' + px + ',' + py);
    leg.paw.setAttribute('cx', px + 3);
    leg.paw.setAttribute('cy', py + 1);
  }
};

// 座る姿
const sit = node(svg, 'g', {});
const sitTail = tailPath(sit);
node(sit, 'path', { d: 'M82,124 C66,112 70,88 92,76 C104,68 108,52 122,48 C140,50 144,70 140,88 L138,124 Z', fill: FUR });
node(sit, 'path', { d: 'M130,66 C142,76 140,96 134,110 C126,96 124,78 130,66 Z', fill: BELLY });
node(sit, 'path', { d: 'M92,82 q10,2 14,10 M86,95 q10,1 15,9', fill: 'none', stroke: STRIPE, 'stroke-width': 4, 'stroke-linecap': 'round' });
node(sit, 'ellipse', { cx: 98, cy: 108, rx: 19, ry: 16, fill: FUR, stroke: STRIPE, 'stroke-width': 1.5 });
node(sit, 'ellipse', { cx: 110, cy: 123, rx: 13, ry: 4.5, fill: BELLY });
node(sit, 'path', { d: 'M137,88 L138,121', stroke: FUR, 'stroke-width': 10, 'stroke-linecap': 'round' });
node(sit, 'ellipse', { cx: 142, cy: 123, rx: 8, ry: 4.5, fill: BELLY });
const paw = node(sit, 'path', { fill: 'none', stroke: FUR, 'stroke-width': 10, 'stroke-linecap': 'round' });
const sitHead = head(sit);

// 丸まって寝る姿
const nap = node(svg, 'g', {});
const napBody = node(nap, 'ellipse', { cx: 92, cy: 107, rx: 46, ry: 20, fill: FUR });
node(nap, 'path', { d: 'M70,90 q6,8 2,18 M90,87 q6,9 2,19 M110,90 q4,8 0,16', fill: 'none', stroke: STRIPE, 'stroke-width': 4, 'stroke-linecap': 'round' });
const napHead = head(nap);
napHead.g.setAttribute('transform', 'translate(132,108) rotate(14)');
napHead.close(true);
node(nap, 'path', { d: 'M52,112 C50,130 100,130 140,122', fill: 'none', stroke: FUR, 'stroke-width': 10, 'stroke-linecap': 'round' });

const draw = (state, t, phase) => {
  const moving = state === 'walk';
  walk.setAttribute('display', moving || state === 'stand' ? 'inline' : 'none');
  sit.setAttribute('display', state === 'sit' || state === 'groom' ? 'inline' : 'none');
  nap.setAttribute('display', state === 'nap' ? 'inline' : 'none');
  const blink = t % 4.3 < 0.15;
  if (moving || state === 'stand') {
    const bob = moving ? Math.sin(phase * Math.PI * 4) * 1.6 : 0;
    body.setAttribute('transform', 'translate(0,' + bob + ')');
    drawLegs(phase, moving);
    const sway = Math.sin(t * 2.2) * (moving ? 7 : 12);
    tail.setAttribute('d', 'M50,72 C26,66 ' + (24 + sway / 2) + ',42 ' + (32 + sway) + ',24');
    // 立ち止まると、あたりを見回す
    walkHead.g.setAttribute('transform', 'translate(162,' + (50 + bob * 0.5) + ') rotate(' + (moving ? 3 : Math.sin(t * 1.7) * 12) + ')');
    walkHead.close(blink);
  } else if (state !== 'nap') {
    const lick = state === 'groom' ? Math.sin(t * 9) : 0;
    sitTail.setAttribute('d', 'M88,120 C62,126 52,112 ' + (58 + Math.sin(t * 1.6) * 6) + ',98');
    paw.setAttribute('d', state === 'groom' ? 'M130,92 Q152,92 ' + (148 + lick * 2) + ',' + (64 + lick * 3) : 'M130,92 L129,121');
    sitHead.g.setAttribute('transform', state === 'groom' ? 'translate(134,' + (50 + lick * 2) + ') rotate(' + (24 + lick * 5) + ')' : 'translate(128,38) rotate(' + Math.sin(t * 0.9) * 6 + ')');
    sitHead.close(state === 'groom' || blink);
  } else napBody.setAttribute('ry', 20 + Math.sin(t * 2) * 1.2);
};
// 進んだ画面上の距離ぶん脚を進める（足が滑らないように）
const step = (phase, px) => (phase + px / SCALE / (STRIDE / DUTY)) % 1;
return { svg, draw, step, width: 200 * SCALE };
}
// @fn baseDomain
// 会社の単位に近いドメイン（例：a.b.example.co.jp → example.co.jp）
function baseDomain(host) {
  if (/^[\d.]+$|:/.test(host)) return host;
  const p = host.split('.');
  const n = /^(co|ne|or|ac|go|ad|ed|gr|lg|com|net|org|gov|edu)\.[a-z]{2}$/.test(p.slice(-2).join('.')) ? 3 : 2;
  return p.slice(-n).join('.');
}

// @fn panel
// 右上の小窓。もう一度押すか Esc で閉じる。中身は body に足す
function panel(name, title, width = 320) {
  const s = session(name);
  if (!s) return null;
  const box = el('div', 'position:fixed;right:16px;top:16px;width:' + width + 'px;max-width:92vw;max-height:85vh;overflow:auto;box-sizing:border-box;background:#fff;color:#000;border:1px solid #888;border-radius:10px;padding:10px 12px;font:14px/1.6 sans-serif;text-align:left;box-shadow:0 4px 20px rgba(0,0,0,.3)');
  const body = el('div');
  const foot = el('div', 'margin-top:6px');
  foot.append(button('閉じる', s.stop));
  box.append(el('div', 'font-weight:bold;margin-bottom:6px', title), body, foot);
  s.root.append(box);
  return { ...s, box, body, foot };
}
// @fn copyButton
function copyButton(label, getText) {
  return button(label, async () => {
    await copy(getText());
    toast('コピーしました');
  });
}
// @fn pageStyle
// ページ全体に CSS を足し、外す関数を返す（<style> を止めるサイトでも効く）
function pageStyle(css) {
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(css);
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
  return () => {
    document.adoptedStyleSheets = document.adoptedStyleSheets.filter(x => x !== sheet);
  };
}
// @fn field
function field(placeholder, value, width) {
  const i = el('input', 'margin:3px 6px 0 0;padding:4px 6px;box-sizing:border-box;border:1px solid #888;border-radius:6px;background:#fff;color:#000;font:14px sans-serif;width:' + (width || '100%'));
  i.placeholder = placeholder;
  i.value = value || '';
  return i;
}
// @fn loop
// 毎フレーム呼ぶ。止める関数を返す
function loop(f) {
  let id = 0;
  let last = 0;
  const tick = now => {
    f(Math.min(0.05, (now - last) / 1000 || 0), now / 1000);
    last = now;
    id = requestAnimationFrame(tick);
  };
  id = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(id);
}
// @fn canvas
// 画面いっぱいの絵を描く面（クリックは下に通す）
function canvas(root) {
  const c = el('canvas', 'position:fixed;left:0;top:0;width:100vw;height:100vh;pointer-events:none');
  c.width = innerWidth;
  c.height = innerHeight;
  root.append(c);
  return { c, g: c.getContext('2d') };
}
// @fn area
function area(placeholder, value, height) {
  const a = el('textarea', 'width:100%;box-sizing:border-box;border:1px solid #888;border-radius:6px;background:#fff;color:#000;font:13px sans-serif;padding:4px 6px;height:' + (height || 100) + 'px');
  a.placeholder = placeholder;
  a.value = value || '';
  a.addEventListener('keydown', e => e.stopPropagation());
  return a;
}
// @fn openButton
function openButton(label, url) {
  return button(label, () => window.open(url, '_blank', 'noopener'));
}
// @fn selected
// 選んでいる文字。なければ入力してもらう
function selected(question, fallback) {
  return getSelection().toString().trim() || (prompt(question, fallback || '') || '').trim();
}
// @fn found
// 本文から pattern に合う行を重複なしで拾う
function found(pattern) {
  return [...new Set(document.body.innerText.split('\n').map(l => l.trim()).filter(l => l && l.length < 200 && pattern.test(l)))];
}
// @fn listPanel
function listPanel(name, title, lines, empty) {
  if (!lines.length) return toast(empty);
  const p = panel(name, title + '（' + lines.length + '）', 420);
  if (!p) return;
  for (const x of lines) p.body.append(el('div', 'border-bottom:1px solid #ddd;padding:3px 0', x));
  p.foot.append(copyButton('コピー', () => lines.join('\n')));
}
// @fn enSentences
// 本文の英文を1文ずつ取り出す
function enSentences() {
  const text = (getSelection().toString().trim() || document.body.innerText).replace(/[ \t]+/g, ' ');
  return (text.match(/[A-Z][A-Za-z0-9 ,;:'"’“”()\-]{15,240}[.!?]/g) || []).slice(0, 300);
}
// @fn say
function say(text, rate) {
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-US';
  u.rate = rate || 1;
  speechSynthesis.speak(u);
}
// @fn quiz
// 4択。pairs は [問題, 答え] の並び
function quiz(name, title, pairs, question) {
  const p = panel(name, title, 300);
  if (!p) return;
  let right = 0;
  let total = 0;
  const shuffle = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  const next = () => {
    const [q, a] = pairs[Math.floor(Math.random() * pairs.length)];
    const choices = shuffle([a].concat(shuffle([...new Set(pairs.map(x => x[1]))].filter(x => x !== a)).slice(0, 3)));
    const info = el('div', 'min-height:22px', total ? '正解 ' + right + ' / ' + total : '');
    let done = false;
    p.body.replaceChildren(el('div', 'font:bold 22px sans-serif', question(q)), ...choices.map(c => button(c, b => {
      if (done) return;
      done = true;
      total++;
      if (c === a) right++;
      b.style.background = c === a ? '#c8f0c8' : '#ffd0d0';
      info.textContent = (c === a ? '正解！ ' : '正しくは「' + a + '」 ') + right + ' / ' + total;
      p.body.append(button('次へ', next));
    })), info);
  };
  next();
}
// @fn holidays
// 日本の祝日（現行の法律で計算。2022年以降向け）。キーは「月/日」
function holidays(y) {
  const map = new Map();
  const add = (m, d, n) => map.set(m + '/' + d, n);
  const monday = (m, nth) => 1 + (8 - new Date(y, m - 1, 1).getDay()) % 7 + (nth - 1) * 7;
  const equinox = base => Math.floor(base + 0.242194 * (y - 1980) - Math.floor((y - 1980) / 4));
  add(1, 1, '元日');
  add(1, monday(1, 2), '成人の日');
  add(2, 11, '建国記念の日');
  add(2, 23, '天皇誕生日');
  add(3, equinox(20.8431), '春分の日');
  add(4, 29, '昭和の日');
  add(5, 3, '憲法記念日');
  add(5, 4, 'みどりの日');
  add(5, 5, 'こどもの日');
  add(7, monday(7, 3), '海の日');
  add(8, 11, '山の日');
  add(9, monday(9, 3), '敬老の日');
  add(9, equinox(23.2488), '秋分の日');
  add(10, monday(10, 2), 'スポーツの日');
  add(11, 3, '文化の日');
  add(11, 23, '勤労感謝の日');
  const key = d => (d.getMonth() + 1) + '/' + d.getDate();
  const base = [...map.keys()];
  for (const k of base) {
    const [m, d] = k.split('/').map(Number);
    const t = new Date(y, m - 1, d);
    if (t.getDay() !== 0) continue;
    do t.setDate(t.getDate() + 1);
    while (map.has(key(t)));
    map.set(key(t), '振替休日');
  }
  for (const k of base) {
    const [m, d] = k.split('/').map(Number);
    const mid = new Date(y, m - 1, d + 1);
    if (!map.has(key(mid)) && map.has(key(new Date(y, m - 1, d + 2))) && mid.getDay() !== 0) map.set(key(mid), '国民の休日');
  }
  return map;
}
// @fn dayLabel
function dayLabel(d) {
  return (d.getMonth() + 1) + '/' + d.getDate() + '(' + '日月火水木金土'[d.getDay()] + ')';
}
// @fn isOff
function isOff(d) {
  return d.getDay() % 6 === 0 || holidays(d.getFullYear()).has((d.getMonth() + 1) + '/' + d.getDate()) || (d.getMonth() === 11 && d.getDate() >= 29) || (d.getMonth() === 0 && d.getDate() <= 3);
}
