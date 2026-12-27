// @name UUIDを作る
// @category 開発・変換
// @desc UUID v4 をまとめて作ってコピー
const p = panel('uuid', 'UUIDを作る', 340);
if (!p) return;
const uuid = () => {
  const b = crypto.getRandomValues(new Uint8Array(16));
  b[6] = b[6] & 15 | 64;
  b[8] = b[8] & 63 | 128;
  const h = [...b].map(x => x.toString(16).padStart(2, '0')).join('');
  return [h.slice(0, 8), h.slice(8, 12), h.slice(12, 16), h.slice(16, 20), h.slice(20)].join('-');
};
const out = area('', '', 110);
const make = n => { out.value = Array.from({ length: n }, uuid).join('\n'); };
make(1);
p.body.append(out, button('1個', () => make(1)), button('10個', () => make(10)), copyButton('コピー', () => out.value));
