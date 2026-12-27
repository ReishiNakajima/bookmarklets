// @name 煽り表示チェック
// @category 買い物
// @desc 「残りわずか」「今だけ」など急がせる言葉に印を付ける
const s = session('hype');
if (!s) return;
const re = /残り\s*(わずか|\d+\s*(点|個|席|室|名))|今だけ|本日限り|期間限定|タイムセール|お急ぎ|あと\s*\d+\s*(時間|分)|\d+\s*人が(見て|検討)|売り切れ間近|先着|ラスト\s*\d+|実質無料|初回限定/;
const hits = [...document.body.querySelectorAll('*')].filter(e => [...e.childNodes].some(n => n.nodeType === 3 && re.test(n.nodeValue)));
hits.forEach(e => s.onStop(restyle(e, { outline: '3px dashed #ff8f00' })));
toast(hits.length ? '急がせる表示が ' + hits.length + ' か所。一晩置いても大丈夫か考えましょう' : '急がせる言葉は見つかりません');
