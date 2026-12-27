// @name 覗き猫
// @category ネコ
// @desc ときどき画面の端から猫が覗く
const s = session('catpeek');
if (!s) return;
const cat = catSprite(0.9);
cat.svg.style.cssText += ';left:0;bottom:auto;top:0;transition:transform .8s';
s.root.append(cat.svg);
const hidden = () => {
  cat.svg.style.transform = 'translate(-240px,' + Math.random() * (innerHeight - 140) + 'px)';
};
hidden();
let timer = 0;
const peek = () => {
  const right = Math.random() < 0.5;
  const y = 40 + Math.random() * Math.max(0, innerHeight - 200);
  const away = right ? 'translate(' + (innerWidth + 60) + 'px,' + y + 'px) scaleX(-1)' : 'translate(-240px,' + y + 'px)';
  const show = right ? 'translate(' + (innerWidth - 80) + 'px,' + y + 'px) scaleX(-1)' : 'translate(-100px,' + y + 'px)';
  cat.svg.style.transition = 'none';
  cat.svg.style.transform = away;
  cat.svg.getBoundingClientRect();
  cat.svg.style.transition = 'transform .8s';
  cat.svg.style.transform = show;
  timer = setTimeout(() => {
    cat.svg.style.transform = away;
    timer = setTimeout(peek, 4000 + Math.random() * 9000);
  }, 2500);
};
timer = setTimeout(peek, 500);
s.onStop(() => clearTimeout(timer));
s.onStop(loop((dt, t) => cat.draw('stand', t, 0)));
toast('もう一度押すか Esc で帰ります');
