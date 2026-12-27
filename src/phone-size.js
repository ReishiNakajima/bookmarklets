// @name スマホの幅で開く
// @category 開発・調査
// @desc 今のページを小さな窓で開いて表示を確かめる
const p = panel('phonesize', 'この幅で開く', 260);
if (!p) return;
for (const [name, w, h] of [['スマホ小 360', 360, 740], ['スマホ 390', 390, 844], ['タブレット 768', 768, 1024], ['ノート 1280', 1280, 800]]) p.body.append(button(name, () => window.open(location.href, '_blank', 'popup,width=' + w + ',height=' + h)));
