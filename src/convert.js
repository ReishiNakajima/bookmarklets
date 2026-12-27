// @name 単位換算
// @category 調べる
// @desc 選んだ文字の和暦・西暦、面積、長さ、重さ、温度を換算する
function convert(raw) {
  const s = raw.normalize('NFKC').replace(/(\d),(?=\d{3})/g, '$1');
  const out = [];
  const fmt = n => (Math.round(n * 100) / 100).toLocaleString('ja-JP');
  // 元号は [名前, 始まりの日, 元年の西暦]
  const ERAS = [['令和', 20190501, 2019], ['平成', 19890108, 1989], ['昭和', 19261225, 1926], ['大正', 19120730, 1912], ['明治', 18680125, 1868]];
  for (const m of s.matchAll(/(令和|平成|昭和|大正|明治)\s*(\d{1,2}|元)\s*年/g)) {
    const era = ERAS.find(e => e[0] === m[1]);
    out.push(m[0] + ' → ' + (era[2] + (m[2] === '元' ? 1 : +m[2]) - 1) + '年');
  }
  for (const m of s.matchAll(/(?<![\d.])(18[7-9]\d|19\d\d|20\d\d)\s*年|^\s*(18[7-9]\d|19\d\d|20\d\d)\s*$/g)) {
    const y = +(m[1] || m[2]);
    const names = ERAS.filter(e => y >= e[2] && Math.floor(e[1] / 10000) <= y)
      .filter((e, i, list) => y * 10000 + 1231 >= e[1] && (i === 0 || y === Math.floor(list[i - 1][1] / 10000)))
      .map(e => e[0] + (y === e[2] ? '元' : y - e[2] + 1) + '年');
    if (names.length) out.push(y + '年 → ' + names.join('／'));
  }
  const UNITS = [
    ['㎡|m2|m²|平米|平方メートル', v => fmt(v / 3.305785) + ' 坪（' + fmt(v / 1.62) + ' 畳）'],
    ['坪', v => fmt(v * 3.305785) + ' ㎡'],
    ['畳|帖', v => fmt(v * 1.62) + ' ㎡'],
    ['km|キロメートル', v => fmt(v / 1.609344) + ' マイル'],
    ['マイル|miles?', v => fmt(v * 1.609344) + ' km'],
    ['フィート|feet|ft', v => fmt(v * 0.3048) + ' m'],
    ['インチ|inch(?:es)?', v => fmt(v * 2.54) + ' cm'],
    ['cm|センチ', v => fmt(v / 2.54) + ' インチ'],
    ['kg|キログラム', v => fmt(v / 0.45359237) + ' ポンド'],
    ['ポンド|lbs?', v => fmt(v * 0.45359237) + ' kg'],
    ['オンス|oz', v => fmt(v * 28.349523) + ' g'],
    ['°C|℃|度C', v => fmt(v * 9 / 5 + 32) + ' °F'],
    ['°F|℉|度F', v => fmt((v - 32) * 5 / 9) + ' ℃'],
  ];
  // NFKC で ㎡ は m2、℃ は °C になる
  for (const [names, to] of UNITS) {
    const re = new RegExp('(-?\\d+(?:\\.\\d+)?)\\s*(?:' + names + ')(?![A-Za-z0-9])', 'gi');
    for (const m of s.matchAll(re)) out.push(m[0] + ' → ' + to(+m[1]));
  }
  return [...new Set(out)];
}

// ---- 実行
if (window.__bmConvStop) {
  window.__bmConvStop();
  return;
}
const word = getSelection().toString().trim() || (prompt('換算するもの（例：昭和60年、25坪、72°F、5マイル）') || '').trim();
if (!word) return;
const results = convert(word);
if (!results.length) {
  toast('換算できる数値が見つかりませんでした\n対応：和暦・西暦、㎡・坪・畳、km・マイル、ft・inch・cm、kg・ポンド・oz、℃・°F');
  return;
}
const { host, root } = overlay();
const panel = el('div', 'position:fixed;right:16px;top:16px;max-width:320px;max-height:70vh;overflow:auto;background:#fff;color:#000;border:1px solid #888;border-radius:10px;padding:10px 12px;font:15px/1.8 sans-serif;box-shadow:0 4px 20px rgba(0,0,0,.3)');
for (const r of results) {
  const row = el('div', 'cursor:pointer', r);
  row.title = 'クリックでコピー';
  row.addEventListener('click', async () => {
    await copy(r);
    toast('コピーしました');
  });
  panel.append(row);
}
const close = el('button', 'margin-top:6px;cursor:pointer', '閉じる');
panel.append(close);
root.append(panel);
const stop = () => {
  removeEventListener('keydown', onKey, true);
  host.remove();
  delete window.__bmConvStop;
};
const onKey = e => {
  if (e.key === 'Escape') stop();
};
close.addEventListener('click', stop);
addEventListener('keydown', onKey, true);
window.__bmConvStop = stop;
