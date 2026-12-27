// @name 指差し英会話
// @category 旅行・おでかけ
// @desc 旅先で使う英語を、表示して読み上げる
const p = panel('pointtalk', '指差し英会話', 340);
if (!p) return;
const view = el('div', 'font:bold 24px/1.4 sans-serif;margin-top:8px;min-height:36px');
for (const [ja, en] of [['これをください', "I'll have this, please."], ['いくらですか', 'How much is this?'], ['トイレはどこですか', 'Where is the restroom?'], ['駅はどこですか', 'Where is the station?'], ['カードは使えますか', 'Can I pay by card?'], ['お会計をお願いします', 'Check, please.'], ['もう一度お願いします', 'Could you say that again?'], ['ゆっくり話してください', 'Please speak slowly.'], ['写真を撮ってもいいですか', 'May I take a picture?'], ['予約しています', 'I have a reservation.'], ['助けてください', 'Please help me.'], ['具合が悪いです', "I don't feel well."]]) p.body.append(button(ja, () => {
  view.textContent = en;
  say(en, 0.85);
}));
p.body.append(view);
