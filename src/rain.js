// @name ガラスの雨
// @category 息抜き
// @desc 画面に雨が降る。雨音も出せる
const s = session('rain');
if (!s) return;
const { c, g } = canvas(s.root);
const drops = Array.from({ length: 220 }, () => ({ x: Math.random() * c.width, y: Math.random() * c.height, v: 500 + Math.random() * 500, l: 8 + Math.random() * 16 }));
s.onStop(loop(dt => {
  g.clearRect(0, 0, c.width, c.height);
  g.strokeStyle = 'rgba(90,130,190,.55)';
  g.lineWidth = 1.2;
  g.beginPath();
  for (const d of drops) {
    d.y += d.v * dt;
    if (d.y > c.height) {
      d.y = -d.l;
      d.x = Math.random() * c.width;
    }
    g.moveTo(d.x, d.y);
    g.lineTo(d.x - d.l * 0.12, d.y + d.l);
  }
  g.stroke();
}));
let audio = null;
const bar = el('div', 'position:fixed;right:16px;bottom:16px');
bar.append(button('雨音', () => {
  if (audio) {
    audio.close();
    audio = null;
    return;
  }
  audio = new AudioContext();
  const buf = audio.createBuffer(1, audio.sampleRate * 2, audio.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * 0.12;
  const src = audio.createBufferSource();
  src.buffer = buf;
  src.loop = true;
  const low = audio.createBiquadFilter();
  low.frequency.value = 1400;
  src.connect(low).connect(audio.destination);
  src.start();
}), button('やむ', s.stop));
s.root.append(bar);
s.onStop(() => audio && audio.close());
