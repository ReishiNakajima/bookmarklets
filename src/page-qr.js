// @name ページのQRコード
// @category コピー・送る
// @desc 今の URL（選択文があれば選択文）の QR を画面に表示。外部には送らない
// バイトモード・誤り訂正 M（入りきらなければ L）・型番 1〜40
function qrMatrix(text) {
  const data = new TextEncoder().encode(text);
  const ECC = {
    M: [10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],
    L: [7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],
  };
  const BLOCKS = {
    M: [1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],
    L: [1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],
  };
  const rawModules = v => {
    let r = (16 * v + 128) * v + 64;
    if (v >= 2) {
      const n = Math.floor(v / 7) + 2;
      r -= (25 * n - 10) * n - 55;
      if (v >= 7) r -= 36;
    }
    return r;
  };
  let ver = 0;
  let lv = '';
  for (const level of ['M', 'L']) {
    for (let v = 1; v <= 40 && !ver; v++) {
      const cap = Math.floor(rawModules(v) / 8) - ECC[level][v - 1] * BLOCKS[level][v - 1];
      if (4 + (v < 10 ? 8 : 16) + data.length * 8 <= cap * 8) {
        ver = v;
        lv = level;
      }
    }
    if (ver) break;
  }
  if (!ver) return null;

  // ビット列
  const eccLen = ECC[lv][ver - 1];
  const numBlocks = BLOCKS[lv][ver - 1];
  const rawBytes = Math.floor(rawModules(ver) / 8);
  const dataLen = rawBytes - eccLen * numBlocks;
  const bits = [];
  const push = (val, len) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
  };
  push(4, 4);
  push(data.length, ver < 10 ? 8 : 16);
  for (const b of data) push(b, 8);
  push(0, Math.min(4, dataLen * 8 - bits.length));
  push(0, (8 - bits.length % 8) % 8);
  for (let pad = 0xec; bits.length < dataLen * 8; pad ^= 0xec ^ 0x11) push(pad, 8);
  const bytes = [];
  for (let i = 0; i < bits.length; i += 8) bytes.push(parseInt(bits.slice(i, i + 8).join(''), 2));

  // リード・ソロモン符号（GF(256)、原始多項式 0x11D）
  const mul = (a, b) => {
    let r = 0;
    for (let i = 7; i >= 0; i--) {
      r = (r << 1) ^ ((r >>> 7) * 0x11d);
      r ^= ((b >>> i) & 1) * a;
    }
    return r;
  };
  const gen = new Array(eccLen).fill(0);
  gen[eccLen - 1] = 1;
  for (let i = 0, root = 1; i < eccLen; i++) {
    for (let j = 0; j < eccLen; j++) {
      gen[j] = mul(gen[j], root);
      if (j + 1 < eccLen) gen[j] ^= gen[j + 1];
    }
    root = mul(root, 2);
  }
  const numShort = numBlocks - rawBytes % numBlocks;
  const shortLen = Math.floor(rawBytes / numBlocks) - eccLen;
  const blocks = [];
  for (let i = 0, k = 0; i < numBlocks; i++) {
    const dat = bytes.slice(k, k + shortLen + (i < numShort ? 0 : 1));
    k += dat.length;
    const rem = new Array(eccLen).fill(0);
    for (const b of dat) {
      const f = b ^ rem.shift();
      rem.push(0);
      gen.forEach((c, j) => rem[j] ^= mul(c, f));
    }
    blocks.push({ dat, rem });
  }
  const words = [];
  for (let i = 0; i <= shortLen; i++) for (const b of blocks) if (i < b.dat.length) words.push(b.dat[i]);
  for (let i = 0; i < eccLen; i++) for (const b of blocks) words.push(b.rem[i]);

  // 配置
  const size = ver * 4 + 17;
  const grid = () => Array.from({ length: size }, () => new Array(size).fill(false));
  const m = grid();
  const fixed = grid();
  const set = (x, y, dark) => {
    m[y][x] = !!dark;
    fixed[y][x] = true;
  };
  for (let i = 0; i < size; i++) {
    set(6, i, i % 2 === 0);
    set(i, 6, i % 2 === 0);
  }
  for (const [cx, cy] of [[3, 3], [size - 4, 3], [3, size - 4]]) {
    for (let dy = -4; dy <= 4; dy++) {
      for (let dx = -4; dx <= 4; dx++) {
        const d = Math.max(Math.abs(dx), Math.abs(dy));
        const x = cx + dx;
        const y = cy + dy;
        if (x >= 0 && x < size && y >= 0 && y < size) set(x, y, d !== 2 && d !== 4);
      }
    }
  }
  if (ver > 1) {
    const n = Math.floor(ver / 7) + 2;
    const step = ver === 32 ? 26 : Math.ceil((ver * 4 + 4) / (n * 2 - 2)) * 2;
    const pos = [6];
    for (let p = size - 7; pos.length < n; p -= step) pos.splice(1, 0, p);
    pos.forEach((cx, i) => pos.forEach((cy, j) => {
      if ((i === 0 && j === 0) || (i === 0 && j === n - 1) || (i === n - 1 && j === 0)) return;
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(cx + dx, cy + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
    }));
  }
  const format = mask => {
    const d = ((lv === 'L' ? 1 : 0) << 3) | mask;
    let rem = d;
    for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
    const v = ((d << 10) | rem) ^ 0x5412;
    const bit = i => (v >>> i) & 1;
    for (let i = 0; i <= 5; i++) set(8, i, bit(i));
    set(8, 7, bit(6));
    set(8, 8, bit(7));
    set(7, 8, bit(8));
    for (let i = 9; i < 15; i++) set(14 - i, 8, bit(i));
    for (let i = 0; i < 8; i++) set(size - 1 - i, 8, bit(i));
    for (let i = 8; i < 15; i++) set(8, size - 15 + i, bit(i));
    set(8, size - 8, true);
  };
  format(0);
  if (ver >= 7) {
    let rem = ver;
    for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
    const v = (ver << 12) | rem;
    for (let i = 0; i < 18; i++) {
      const a = size - 11 + i % 3;
      const b = Math.floor(i / 3);
      set(a, b, (v >>> i) & 1);
      set(b, a, (v >>> i) & 1);
    }
  }
  let i = 0;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let t = 0; t < size; t++) {
      for (let j = 0; j < 2; j++) {
        const x = right - j;
        const y = ((right + 1) & 2) === 0 ? size - 1 - t : t;
        if (!fixed[y][x] && i < words.length * 8) {
          m[y][x] = !!((words[i >>> 3] >>> (7 - (i & 7))) & 1);
          i++;
        }
      }
    }
  }

  // マスクは読みにくさの点数が一番低いものを選ぶ
  const rules = [
    (x, y) => (x + y) % 2 === 0,
    (x, y) => y % 2 === 0,
    x => x % 3 === 0,
    (x, y) => (x + y) % 3 === 0,
    (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0,
    (x, y) => x * y % 2 + x * y % 3 === 0,
    (x, y) => (x * y % 2 + x * y % 3) % 2 === 0,
    (x, y) => ((x + y) % 2 + x * y % 3) % 2 === 0,
  ];
  const flip = k => {
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (!fixed[y][x] && rules[k](x, y)) m[y][x] = !m[y][x];
  };
  const score = () => {
    let p = 0;
    let dark = 0;
    for (let y = 0; y < size; y++) {
      for (const line of [m[y], m.map(r => r[y])]) {
        let run = 0;
        line.forEach((c, x) => {
          run = x && c === line[x - 1] ? run + 1 : 1;
          if (run === 5) p += 3;
          else if (run > 5) p += 1;
        });
        const str = line.map(c => c ? '1' : '0').join('');
        p += 40 * (str.split('10111010000').length - 1 + str.split('00001011101').length - 1);
      }
      for (let x = 0; x < size; x++) {
        if (m[y][x]) dark++;
        if (x && y && m[y][x] === m[y][x - 1] && m[y][x] === m[y - 1][x] && m[y][x] === m[y - 1][x - 1]) p += 3;
      }
    }
    return p + Math.floor(Math.abs(dark * 20 / (size * size) - 10)) * 10;
  };
  let best = 0;
  let bestScore = Infinity;
  for (let k = 0; k < 8; k++) {
    format(k);
    flip(k);
    const sc = score();
    if (sc < bestScore) {
      best = k;
      bestScore = sc;
    }
    flip(k);
  }
  format(best);
  flip(best);
  return m;
}

// ---- 実行
if (window.__bmQrStop) {
  window.__bmQrStop();
  return;
}
const sel = getSelection().toString().trim();
const text = sel || location.href;
const m = qrMatrix(text);
if (!m) {
  toast('長すぎて QR にできません');
  return;
}
const size = m.length + 8;
const scale = Math.max(2, Math.floor(Math.min(innerWidth, innerHeight) * 0.7 / size));
const canvas = el('canvas', 'background:#fff;image-rendering:pixelated;max-width:90vw;max-height:75vh');
canvas.width = canvas.height = size * scale;
const g = canvas.getContext('2d');
g.fillStyle = '#fff';
g.fillRect(0, 0, canvas.width, canvas.height);
g.fillStyle = '#000';
m.forEach((row, y) => row.forEach((dark, x) => {
  if (dark) g.fillRect((x + 4) * scale, (y + 4) * scale, scale, scale);
}));
const { host, root } = overlay();
const back = el('div', 'position:fixed;inset:0;background:rgba(0,0,0,.75);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;cursor:pointer');
const short = [...text];
back.append(canvas, el('div', 'color:#fff;font:13px/1.6 sans-serif;max-width:80vw;text-align:center;word-break:break-all', (short.length > 120 ? short.slice(0, 120).join('') + '…' : text) + '（クリックか Esc で閉じる）'));
root.append(back);
const onKey = e => {
  if (e.key === 'Escape') stop();
};
const stop = () => {
  removeEventListener('keydown', onKey, true);
  host.remove();
  delete window.__bmQrStop;
};
back.addEventListener('click', stop);
addEventListener('keydown', onKey, true);
window.__bmQrStop = stop;
