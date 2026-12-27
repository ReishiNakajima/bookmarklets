// @name 数字の合計
// @category 数字と時間
// @desc 選んだ範囲の数字を拾って、合計・平均・件数を出す（クリックでコピー）
function numbers(raw) {
  // 全角を半角に、桁区切りのカンマを外し、▲△ はマイナスとして扱う
  const s = raw.normalize('NFKC').replace(/(\d),(?=\d{3})/g, '$1').replace(/[▲△−]\s*(?=\d)/g, '-');
  return (s.match(/(?<![\d.])-?\d+(?:\.\d+)?/g) || []).map(Number);
}

// ---- 実行
const s = session('sum');
if (!s) return;
const list = numbers(getSelection().toString());
if (!list.length) {
  s.stop();
  toast('数字を含む範囲を選んでから押してください');
  return;
}
const sum = list.reduce((a, b) => a + b, 0);
const fmt = n => (Math.round(n * 1000) / 1000).toLocaleString('ja-JP');
const panel = el('div', 'position:fixed;right:16px;top:16px;width:300px;max-height:80vh;overflow:auto;box-sizing:border-box;background:#fff;color:#000;border:1px solid #888;border-radius:10px;padding:10px 12px;font:14px/1.7 sans-serif;box-shadow:0 4px 20px rgba(0,0,0,.3)');
for (const [label, value] of [['合計', sum], ['平均', sum / list.length], ['件数', list.length], ['最大', Math.max(...list)], ['最小', Math.min(...list)]]) {
  const row = el('div', 'display:flex;justify-content:space-between;cursor:pointer');
  row.append(el('span', '', label), el('b', '', fmt(value)));
  row.addEventListener('click', async () => {
    await copy(String(Math.round(value * 1000) / 1000));
    toast(label + 'をコピーしました');
  });
  panel.append(row);
}
panel.append(el('div', 'font-size:12px;color:#666;word-break:break-all', '拾った数字：' + list.slice(0, 30).map(fmt).join(' / ') + (list.length > 30 ? ' …' : '')), button('閉じる', s.stop));
s.root.append(panel);
