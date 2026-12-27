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
