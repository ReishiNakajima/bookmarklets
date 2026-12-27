// @name 定型文
// @category 文章の仕事
// @desc よく使う文を選んで、入力中の欄に入れる（欄がなければコピー）
// よく使う文はここを書き換えて node build.mjs。{今日} は日付に置き換わる
const PHRASES = [
  'いつもお世話になっております。',
  'お疲れさまです。',
  '承知いたしました。',
  '確認いたします。少々お待ちください。',
  'ご確認のほど、よろしくお願いいたします。',
  'お手数をおかけしますが、よろしくお願いいたします。',
  '返信が遅くなり、申し訳ございません。',
  '{今日}時点の状況を共有します。',
];
// パネルを操作すると入力欄からフォーカスが外れるので、先に控える
const active = document.activeElement;
const target = active && (active.isContentEditable || active.tagName === 'TEXTAREA' || (active.tagName === 'INPUT' && /^(text|search|email|url|tel|)$/.test(active.getAttribute('type') || ''))) ? active : null;
const s = session('phrases');
if (!s) return;
const d = new Date();
const today = (d.getMonth() + 1) + '月' + d.getDate() + '日';
const panel = el('div', 'position:fixed;right:16px;top:16px;width:300px;max-height:80vh;overflow:auto;box-sizing:border-box;background:#fff;color:#000;border:1px solid #888;border-radius:10px;padding:10px 12px;font:14px/1.7 sans-serif;box-shadow:0 4px 20px rgba(0,0,0,.3)');
panel.append(el('div', 'font-weight:bold', target ? 'クリックで入力欄に入れる' : 'クリックでコピー'));
for (const phrase of PHRASES) {
  const text = phrase.replace('{今日}', today);
  const row = el('div', 'padding:4px 0;border-bottom:1px solid #eee;cursor:pointer', text);
  row.addEventListener('mousedown', e => e.preventDefault());
  row.addEventListener('click', async () => {
    s.stop();
    if (target && target.isConnected) {
      target.focus();
      if (document.execCommand('insertText', false, text)) return;
    }
    await copy(text);
    toast('コピーしました');
  });
  panel.append(row);
}
panel.append(button('閉じる', s.stop));
s.root.append(panel);
