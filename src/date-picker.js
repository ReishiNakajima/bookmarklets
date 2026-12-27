// @name 日程候補づくり
// @category 仕事・日程
// @desc 時刻をボタンで選んでカレンダーの日を押すと「1/5(火) 14:00〜15:00」の一覧ができる（土日祝は色分け）
const p = panel('slots', '日程候補づくり', 360);
if (!p) return;
const pad = n => String(n).padStart(2, '0');
const hm = m => Math.floor(m / 60) + ':' + pad(m % 60);
// 選んだ長さと時刻は、このサイトに覚えておく
let opt = { len: 60, on: ['840'] };
try {
  opt = { ...opt, ...JSON.parse(localStorage.getItem('bm-slots') || '{}') };
} catch (e) {}
const save = () => {
  try {
    localStorage.setItem('bm-slots', JSON.stringify(opt));
  } catch (e) {}
};
// 選択中の時刻。「840」は開始が14:00、「780-1020」は範囲を指定したもの
const range = key => {
  const [a, b] = String(key).split('-').map(Number);
  return [a, b || a + opt.len];
};
const label = key => range(key).map(hm).join('〜');
const chip = (text, on, click) => {
  const b = el('button', 'padding:3px 0;cursor:pointer;border-radius:6px;font:13px sans-serif;border:1px solid ' + (on ? '#1a66d6;background:#1a66d6;color:#fff' : '#bbb;background:#fff;color:#000'), text);
  b.type = 'button';
  b.addEventListener('click', click);
  return b;
};
const row = cols => el('div', 'display:grid;grid-template-columns:repeat(' + cols + ',1fr);gap:3px;margin:3px 0 6px');
const toggle = key => {
  opt.on = opt.on.includes(key) ? opt.on.filter(x => x !== key) : opt.on.concat(key);
  save();
  drawTimes();
};
const times = el('div');
const drawTimes = () => {
  const lengths = row(5);
  for (const [name, m] of [['30分', 30], ['45分', 45], ['1時間', 60], ['1.5時間', 90], ['2時間', 120]]) lengths.append(chip(name, opt.len === m, () => {
    opt.len = m;
    save();
    drawTimes();
  }));
  const starts = row(6);
  for (let m = 540; m <= 1110; m += 30) starts.append(chip(hm(m), opt.on.includes(String(m)), () => toggle(String(m))));
  const wide = row(3);
  for (const [name, key] of [['午前 9〜12時', '540-720'], ['午後 13〜17時', '780-1020'], ['終日 9〜18時', '540-1080']]) wide.append(chip(name, opt.on.includes(key), () => toggle(key)));
  const extra = row(3);
  for (const key of opt.on) {
    const [a, b] = String(key).split('-').map(Number);
    if ((b && !['540-720', '780-1020', '540-1080'].includes(key)) || (!b && (a < 540 || a > 1110 || a % 30))) extra.append(chip(label(key) + ' ×', true, () => toggle(key)));
  }
  times.replaceChildren(el('div', 'font-size:12px', '長さ'), lengths, el('div', 'font-size:12px', '開始時刻（いくつでも選べます）'), starts, wide, extra);
};
// 「18」「1830」「18:30」「18-20」「18:30〜20:00」を読む
const readTime = t => {
  const m = t.match(/^(\d{1,2})(?::?(\d{2}))?$/);
  return m && +m[1] < 24 && +(m[2] || 0) < 60 ? +m[1] * 60 + +(m[2] || 0) : null;
};
const free = field('ほかの時刻：1830 や 18-20 で Enter', '');
free.addEventListener('keydown', e => {
  e.stopPropagation();
  if (e.key !== 'Enter') return;
  const parts = free.value.normalize('NFKC').replace(/時半/g, ':30').replace(/時/g, '').split(/[-〜~−ー]|から/).map(x => x.trim()).filter(Boolean);
  const [a, b] = parts.map(readTime);
  if (a === null || a === undefined || (parts.length > 1 && !(b > a))) return toast('時刻を読めません（例：1830、18-20）');
  const key = parts.length > 1 ? a + '-' + b : String(a);
  if (!opt.on.includes(key)) toggle(key);
  free.value = '';
});

// 日ごとの候補。キーは日付の時刻値
const picked = new Map();
const out = area('時刻を選んで、下のカレンダーの日を押してください', '', 120);
const write = () => {
  out.value = [...picked].sort((a, b) => a[0] - b[0]).map(([t, set]) => '・' + dayLabel(new Date(t)) + ' ' + [...set].sort((a, b) => parseInt(a, 10) - parseInt(b, 10)).join('、')).join('\n');
};
const grid = el('div');
const today = new Date(new Date().toDateString());
let month = new Date(today.getFullYear(), today.getMonth(), 1);
const draw = () => {
  const y = month.getFullYear();
  const m = month.getMonth();
  const table = row(7);
  for (const w of '日月火水木金土') table.append(el('div', 'font-size:12px;text-align:center', w));
  for (let i = 0; i < month.getDay(); i++) table.append(el('div'));
  for (let d = 1; d <= new Date(y, m + 1, 0).getDate(); d++) {
    const day = new Date(y, m, d);
    const on = picked.has(day.getTime());
    const b = chip(String(d), on, () => {
      if (!opt.on.length) return toast('先に時刻を選んでください');
      const set = picked.get(day.getTime()) || new Set();
      const wanted = opt.on.map(label);
      // 選んでいる時刻がすべて入っている日をもう一度押すと外す
      if (wanted.every(x => set.has(x))) wanted.forEach(x => set.delete(x));
      else wanted.forEach(x => set.add(x));
      if (set.size) picked.set(day.getTime(), set);
      else picked.delete(day.getTime());
      write();
      draw();
    });
    if (!on && isOff(day)) b.style.background = '#ffe0e0';
    if (day < today) b.style.opacity = '.35';
    b.title = holidays(y).get(m + 1 + '/' + d) || '';
    table.append(b);
  }
  grid.replaceChildren(button('‹ 前の月', () => { month = new Date(y, m - 1, 1); draw(); }), el('b', 'margin:0 8px', y + '年' + (m + 1) + '月'), button('次の月 ›', () => { month = new Date(y, m + 1, 1); draw(); }), table);
};
drawTimes();
draw();
p.body.append(times, free, el('div', 'height:8px'), grid, out, button('全部消す', () => { picked.clear(); write(); draw(); }), copyButton('コピー', () => out.value), copyButton('お伺い文ごとコピー', () => '下記の日程でご都合はいかがでしょうか。\n' + out.value + '\nよろしくお願いいたします。'));
