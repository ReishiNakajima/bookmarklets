// @name 肩こりストレッチ
// @category 息抜き
// @desc 首と肩の体操を約1分で案内する
const s = session('stretch');
if (!s) return;
const steps = [['首をゆっくり右に倒す', 10], ['首をゆっくり左に倒す', 10], ['両肩を耳に近づけて、すとんと落とす', 10], ['肩を後ろに大きく回す', 10], ['両手を組んで前に伸ばし、背中を丸める', 10], ['胸を開いて、深く息を吸う', 10]];
const back = el('div', 'position:fixed;inset:0;background:rgba(10,30,40,.9);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;font:26px/2 sans-serif;padding:20px');
const text = el('div');
const count = el('div', 'font:bold 64px monospace');
back.append(text, count, button('やめる', s.stop));
s.root.append(back);
let i = 0;
let left = steps[0][1];
const show = () => {
  text.textContent = steps[i][0];
  count.textContent = left;
};
show();
const id = setInterval(() => {
  if (--left < 0) {
    if (++i >= steps.length) {
      s.stop();
      return toast('おつかれさまでした');
    }
    left = steps[i][1];
  }
  show();
}, 1000);
s.onStop(() => clearInterval(id));
