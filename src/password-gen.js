// @name パスワード生成
// @category セキュリティ
// @desc 強いパスワードを作ってコピー・入力欄に入れる（保存も送信もしない）
if (window.__bmPwStop) {
  window.__bmPwStop();
  return;
}
const SETS = [
  ['英大文字', 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'],
  ['英小文字', 'abcdefghijklmnopqrstuvwxyz'],
  ['数字', '0123456789'],
  ['記号', '!@#$%^&*-_=+?'],
];
const CONFUSING = /[Il1O0o|]/g;
// 剰余の偏りが出ないように、余りの範囲の値は引き直す
const rand = n => {
  const a = new Uint32Array(1);
  const limit = Math.floor(0x100000000 / n) * n;
  do crypto.getRandomValues(a);
  while (a[0] >= limit);
  return a[0] % n;
};
const generate = (length, sets) => {
  const all = sets.join('');
  let s;
  // 選んだ種類がすべて1文字以上入るまで作り直す
  do s = Array.from({ length }, () => all[rand(all.length)]).join('');
  while (!sets.every(set => [...s].some(c => set.includes(c))));
  return s;
};

// ---- 実行
// 入力欄は先に控える（パネルを操作するとフォーカスが移る）
const fields = [...document.querySelectorAll('input[type=password]')].filter(i => !i.disabled && !i.readOnly && i.offsetParent !== null && i.autocomplete !== 'current-password');
const active = document.activeElement;
const targets = active && active.tagName === 'INPUT' && active.type === 'password' && !fields.includes(active) ? [active] : fields.filter(i => !i.value);

const host = el('div', 'all:initial;position:fixed;left:0;top:0;z-index:2147483647');
// ページ側のスクリプトから中身をたどれないように closed にする
const root = host.attachShadow({ mode: 'closed' });
document.documentElement.appendChild(host);
const panel = el('div', 'position:fixed;right:16px;top:16px;width:300px;box-sizing:border-box;background:#fff;color:#000;border:1px solid #888;border-radius:10px;padding:12px;font:13px/1.8 sans-serif;box-shadow:0 4px 20px rgba(0,0,0,.3)');
const out = el('input', 'width:100%;box-sizing:border-box;font:16px/1.6 monospace;padding:4px 6px;border:1px solid #aaa;border-radius:6px;background:#fff;color:#000');
out.readOnly = true;

const length = el('input', 'width:64px;margin-left:6px');
length.type = 'number';
length.min = 8;
length.max = 64;
length.value = 16;
const lengthRow = el('label', 'display:block;margin-top:6px', '文字数');
lengthRow.append(length);

const check = (label, on) => {
  const row = el('label', 'display:inline-block;margin-right:10px;cursor:pointer');
  const box = el('input', 'margin:0 3px 0 0;vertical-align:-2px');
  box.type = 'checkbox';
  box.checked = on;
  row.append(box, label);
  return { row, box };
};
const kinds = SETS.map(([label]) => check(label, true));
const plain = check('紛らわしい字（l 1 I O 0 など）を除く', true);

const make = () => {
  const n = Math.min(64, Math.max(8, Math.floor(+length.value) || 16));
  const sets = SETS.filter((_, i) => kinds[i].box.checked).map(([, set]) => plain.box.checked ? set.replace(CONFUSING, '') : set);
  out.value = sets.length ? generate(n, sets) : '';
};

const button = (label, onClick) => {
  const b = el('button', 'margin:8px 6px 0 0;padding:4px 10px;cursor:pointer;border:1px solid #888;border-radius:6px;background:#f4f4f4;color:#000;font:13px sans-serif', label);
  b.type = 'button';
  b.addEventListener('click', onClick);
  return b;
};
const buttons = el('div');
buttons.append(
  button('コピー', async () => {
    if (!out.value) return;
    await copy(out.value);
    toast('パスワードをコピーしました');
  }),
  button('作り直す', make),
);
if (targets.length) {
  buttons.append(button('入力欄に入れる', () => {
    if (!out.value) return;
    // React などにも変更が伝わるように、本来の setter で書き込んでイベントを出す
    const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
    for (const i of targets) {
      set.call(i, out.value);
      i.dispatchEvent(new Event('input', { bubbles: true }));
      i.dispatchEvent(new Event('change', { bubbles: true }));
    }
    toast(targets.length + ' か所に入れました。コピーして控えてください');
  }));
}
const stop = () => {
  removeEventListener('keydown', onKey, true);
  host.remove();
  delete window.__bmPwStop;
};
const onKey = e => {
  if (e.key === 'Escape') stop();
};
buttons.append(button('閉じる', stop));

const options = el('div', 'margin-top:4px');
options.append(...kinds.map(k => k.row), plain.row);
panel.append(out, lengthRow, options, buttons);
root.append(panel);
for (const input of [length, ...kinds.map(k => k.box), plain.box]) input.addEventListener('change', make);
addEventListener('keydown', onKey, true);
window.__bmPwStop = stop;
make();
