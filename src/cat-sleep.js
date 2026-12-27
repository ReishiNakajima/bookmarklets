// @name 寝ている猫
// @category ネコ
// @desc 右下で猫が丸まって寝る。つつくと起きる
const s = session('catsleep');
if (!s) return;
const cat = catSprite(0.9);
cat.svg.style.left = 'auto';
cat.svg.style.right = '10px';
const voice = el('div', 'position:fixed;right:40px;bottom:96px;font:bold 15px sans-serif;color:#000;background:#fff;border:1px solid #888;border-radius:10px;padding:1px 10px;pointer-events:none', 'すぅ…');
const spot = el('div', 'position:fixed;right:30px;bottom:0;width:130px;height:60px;cursor:pointer');
let awake = 0;
spot.addEventListener('click', () => {
  awake = 4;
  voice.textContent = ['にゃ？', 'ごろごろ…', 'まだ眠いにゃ', '仕事がんばれにゃ'][Math.floor(Math.random() * 4)];
});
s.root.append(cat.svg, voice, spot);
s.onStop(loop((dt, t) => {
  awake -= dt;
  if (awake <= 0 && awake > -1) voice.textContent = 'すぅ…';
  cat.draw(awake > 0 ? 'sit' : 'nap', t, 0);
}));
