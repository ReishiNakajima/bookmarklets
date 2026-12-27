// @name エンコード変換
// @category 開発・変換
// @desc URL・Base64・Unicodeエスケープを相互に変換
const p = panel('encode', 'エンコード変換', 440);
if (!p) return;
const input = area('元の文字', getSelection().toString(), 90);
const out = area('結果', '', 90);
const conv = (label, f) => button(label, () => {
  try {
    out.value = f(input.value);
  } catch (e) {
    out.value = '変換できません';
  }
});
const toB64 = t => btoa(String.fromCharCode(...new TextEncoder().encode(t)));
const fromB64 = t => new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(atob(t.trim().replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)));
p.body.append(input, conv('URL化', encodeURIComponent), conv('URL戻し', decodeURIComponent), conv('Base64化', toB64), conv('Base64戻し', fromB64), conv('\\u化', t => t.replace(/[^\x20-\x7e]/g, c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'))), conv('\\u戻し', t => t.replace(/\\u([0-9a-fA-F]{4})/g, (m, h) => String.fromCharCode(parseInt(h, 16)))), out, copyButton('コピー', () => out.value));
