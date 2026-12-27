// @name 重力落下
// @category 演出
// @desc ページの部品が下に落ちる。もう一度押すと戻る
const s = session('gravity');
if (!s) return;
const items = [...document.body.querySelectorAll('h1,h2,h3,p,li,img,button,input,a,video,table')].filter(e => {
  const r = e.getBoundingClientRect();
  return r.width && r.bottom > 0 && r.top < innerHeight && getComputedStyle(e).position !== 'fixed';
}).slice(0, 200);
items.forEach(e => {
  s.onStop(restyle(e, { display: getComputedStyle(e).display === 'inline' ? 'inline-block' : getComputedStyle(e).display, transition: 'transform ' + (0.7 + Math.random() * 0.8) + 's cubic-bezier(.5,0,1,.6)' }));
});
let alive = true;
s.onStop(() => { alive = false; });
requestAnimationFrame(() => requestAnimationFrame(() => alive && items.forEach(e => {
  const r = e.getBoundingClientRect();
  e.style.setProperty('transform', 'translateY(' + Math.max(0, innerHeight - r.bottom - Math.random() * 30) + 'px) rotate(' + (Math.random() - 0.5) * 50 + 'deg)', 'important');
})));
toast('もう一度押すか Esc で元に戻ります');
