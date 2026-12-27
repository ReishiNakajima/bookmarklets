// @name 逆さま
// @category 演出
// @desc ページがくるっと回る。もう一度押すと戻る
const s = session('flip');
if (!s) return;
s.onStop(restyle(document.body, { transition: 'transform 1s', transform: 'rotate(180deg)', 'transform-origin': '50% ' + (scrollY + innerHeight / 2) + 'px' }));
toast('もう一度押すか Esc で戻ります');
