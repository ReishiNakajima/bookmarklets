// @name 猫の散歩
// @category あそび
// @desc 猫がページの下端を散歩する。ときどき座る・毛づくろい・昼寝。つつくと鳴く（もう一度押すか Esc で帰る）
const s = session('catwalk');
if (!s) return;
const NS = 'http://www.w3.org/2000/svg';
const node = (parent, tag, attrs) => {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  parent.appendChild(e);
  return e;
};
// 毛色は茶トラ・キジ・サバ・黒から。[地の色, しま, 腹, 奥側の脚, 目]
const COATS = [
  ['#e0954a', '#b4682a', '#f8dfbd', '#bd7a3a', '#5d7a1f'],
  ['#8d7356', '#544231', '#d9c8ae', '#6f5a43', '#8a9a2b'],
  ['#9aa0a6', '#5f666e', '#dfe2e5', '#7b8188', '#c2a11e'],
  ['#2f2f33', '#1d1d20', '#45454b', '#222226', '#e3b21c'],
];
const [FUR, STRIPE, BELLY, FAR, EYE] = COATS[Math.floor(Math.random() * COATS.length)];
const SCALE = 0.72;
const svg = document.createElementNS(NS, 'svg');
svg.setAttribute('viewBox', '0 0 200 130');
svg.style.cssText = 'position:fixed;left:0;bottom:0;width:' + 200 * SCALE + 'px;height:' + 130 * SCALE + 'px;overflow:visible;pointer-events:none';
const voice = el('div', 'position:fixed;left:0;bottom:92px;font:bold 15px sans-serif;color:#000;background:#fff;border:1px solid #888;border-radius:10px;padding:1px 10px;white-space:nowrap;pointer-events:none;display:none');
const hit = el('div', 'position:fixed;left:0;bottom:0;width:110px;height:70px;cursor:pointer');
s.root.append(svg, voice, hit);

const limb = (parent, color, width) => ({
  line: node(parent, 'path', { fill: 'none', stroke: color, 'stroke-width': width, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
  paw: node(parent, 'ellipse', { rx: 7, ry: 4.5, fill: color === FAR ? FAR : BELLY }),
});
const head = parent => {
  const g = node(parent, 'g', {});
  node(g, 'path', { d: 'M-13,-8 L-12,-30 L1,-17 Z', fill: FUR });
  node(g, 'path', { d: 'M3,-17 L15,-29 L16,-7 Z', fill: FUR });
  node(g, 'path', { d: 'M-10,-13 L-9.5,-24 L-3,-17 Z', fill: '#e8a0a0' });
  node(g, 'ellipse', { cx: 0, cy: 0, rx: 19, ry: 17, fill: FUR });
  node(g, 'path', { d: 'M-4,-17 L-2,-8 M3,-17 L3,-9 M10,-14 L8,-7', stroke: STRIPE, 'stroke-width': 2.5, 'stroke-linecap': 'round' });
  node(g, 'ellipse', { cx: 11, cy: 7, rx: 10, ry: 7, fill: BELLY });
  const eye = node(g, 'ellipse', { cx: 7, cy: -3, rx: 3.4, ry: 4, fill: EYE });
  const pupil = node(g, 'ellipse', { cx: 7.8, cy: -3, rx: 1.2, ry: 3.4, fill: '#111' });
  const lid = node(g, 'path', { d: 'M3,-3 Q7,1 11,-3', fill: 'none', stroke: '#222', 'stroke-width': 1.6, display: 'none' });
  node(g, 'path', { d: 'M17,2 l4,0 l-2,3 Z', fill: '#d9767c' });
  node(g, 'path', { d: 'M19,5 q-1,4 -5,3', fill: 'none', stroke: '#6b4a3a', 'stroke-width': 1 });
  node(g, 'path', { d: 'M14,6 L32,3 M14,8 L31,10 M13,10 L27,16', stroke: '#8a8a8a', 'stroke-width': 0.8 });
  return {
    g,
    close: shut => {
      lid.setAttribute('display', shut ? 'inline' : 'none');
      for (const e of [eye, pupil]) e.setAttribute('display', shut ? 'none' : 'inline');
    },
  };
};
const tailPath = parent => node(parent, 'path', { fill: 'none', stroke: FUR, 'stroke-width': 9, 'stroke-linecap': 'round' });
node(svg, 'ellipse', { cx: 98, cy: 127, rx: 62, ry: 4, fill: 'rgba(0,0,0,.18)' });

// 歩く姿（右向き）
const walk = node(svg, 'g', {});
const farLegs = node(walk, 'g', {});
const body = node(walk, 'g', {});
const tail = tailPath(body);
node(body, 'path', { d: 'M46,76 C46,56 68,54 92,58 C112,60 122,52 138,58 C152,66 150,86 134,90 C112,96 92,86 72,92 C56,96 46,90 46,76 Z', fill: FUR });
node(body, 'path', { d: 'M62,90 C80,86 108,96 134,88 C120,97 80,98 62,90 Z', fill: BELLY });
node(body, 'path', { d: 'M70,57 q4,10 0,18 M86,58 q4,11 0,19 M102,60 q4,10 0,17', fill: 'none', stroke: STRIPE, 'stroke-width': 4, 'stroke-linecap': 'round' });
node(body, 'path', { d: 'M130,64 L150,46 L164,58 L142,82 Z', fill: FUR });
const walkHead = head(body);
const nearLegs = node(walk, 'g', {});
// 脚の順番は 後ろ左 → 前左 → 後ろ右 → 前右。[付け根の x, 周期のずれ, 後ろ脚か, 奥側か]
const LEGS = [[66, 0, true, false], [132, 0.25, false, false], [74, 0.5, true, true], [140, 0.75, false, true]]
  .map(([x, shift, hind, far]) => ({ x, shift, hind, ...limb(far ? farLegs : nearLegs, far ? FAR : FUR, hind ? 11 : 9.5) }));
const STRIDE = 36;
const DUTY = 0.66;
const drawLegs = (phase, moving) => {
  for (const leg of LEGS) {
    const u = (phase + leg.shift) % 1;
    let fx = 0;
    let lift = 0;
    if (moving) {
      // 地面に着いている間は体と同じ速さで後ろへ、浮いている間は弧を描いて前へ
      if (u < DUTY) fx = STRIDE / 2 - STRIDE * u / DUTY;
      else {
        const v = (u - DUTY) / (1 - DUTY);
        fx = -STRIDE / 2 + STRIDE * v * v * (3 - 2 * v);
        lift = Math.sin(Math.PI * v) * 10;
      }
    }
    const hx = leg.x;
    const hy = 80;
    const px = hx + fx + (leg.hind ? -3 : 3);
    const py = 122 - lift;
    const a = 24;
    const b = 24;
    const d = Math.min(a + b - 0.1, Math.hypot(px - hx, py - hy));
    // 2本の骨の関節。後ろ脚は膝が前、前脚は肘が後ろに曲がる
    const angle = Math.atan2(py - hy, px - hx) + (leg.hind ? -1 : 1) * Math.acos((a * a + d * d - b * b) / (2 * a * d));
    const kx = hx + a * Math.cos(angle);
    const ky = hy + a * Math.sin(angle);
    leg.line.setAttribute('d', 'M' + hx + ',' + hy + ' L' + kx + ',' + ky + ' L' + px + ',' + py);
    leg.paw.setAttribute('cx', px + 3);
    leg.paw.setAttribute('cy', py + 1);
  }
};

// 座る姿
const sit = node(svg, 'g', {});
const sitTail = tailPath(sit);
node(sit, 'path', { d: 'M82,124 C66,112 70,88 92,76 C104,68 108,52 122,48 C140,50 144,70 140,88 L138,124 Z', fill: FUR });
node(sit, 'path', { d: 'M130,66 C142,76 140,96 134,110 C126,96 124,78 130,66 Z', fill: BELLY });
node(sit, 'path', { d: 'M92,82 q10,2 14,10 M86,95 q10,1 15,9', fill: 'none', stroke: STRIPE, 'stroke-width': 4, 'stroke-linecap': 'round' });
node(sit, 'ellipse', { cx: 98, cy: 108, rx: 19, ry: 16, fill: FUR, stroke: STRIPE, 'stroke-width': 1.5 });
node(sit, 'ellipse', { cx: 110, cy: 123, rx: 13, ry: 4.5, fill: BELLY });
node(sit, 'path', { d: 'M137,88 L138,121', stroke: FUR, 'stroke-width': 10, 'stroke-linecap': 'round' });
node(sit, 'ellipse', { cx: 142, cy: 123, rx: 8, ry: 4.5, fill: BELLY });
const paw = node(sit, 'path', { fill: 'none', stroke: FUR, 'stroke-width': 10, 'stroke-linecap': 'round' });
const sitHead = head(sit);

// 丸まって寝る姿
const nap = node(svg, 'g', {});
const napBody = node(nap, 'ellipse', { cx: 92, cy: 107, rx: 46, ry: 20, fill: FUR });
node(nap, 'path', { d: 'M70,90 q6,8 2,18 M90,87 q6,9 2,19 M110,90 q4,8 0,16', fill: 'none', stroke: STRIPE, 'stroke-width': 4, 'stroke-linecap': 'round' });
const napHead = head(nap);
napHead.g.setAttribute('transform', 'translate(132,108) rotate(14)');
napHead.close(true);
node(nap, 'path', { d: 'M52,112 C50,130 100,130 140,122', fill: 'none', stroke: FUR, 'stroke-width': 10, 'stroke-linecap': 'round' });

let state = 'walk';
let remain = 6;
let x = -200;
let dir = 1;
let phase = 0;
let talk = 0;
let last = 0;
let frame = 0;
const set = (next, seconds) => {
  state = next;
  remain = seconds;
};
const say = (text, seconds) => {
  voice.textContent = text;
  talk = seconds;
};
// 歩き終わったら座るか立ち止まる。座った後は毛づくろいや昼寝もする
const choose = () => {
  const r = Math.random();
  if (state === 'walk') return r < 0.5 ? set('stand', 1 + Math.random() * 2) : set('sit', 2 + Math.random() * 3);
  if (state === 'sit' && r < 0.45) return set('groom', 3 + Math.random() * 3);
  if ((state === 'sit' || state === 'groom') && r > 0.75) return set('nap', 8 + Math.random() * 10);
  set('walk', 5 + Math.random() * 9);
};
const tick = now => {
  const dt = Math.min(0.05, (now - last) / 1000 || 0);
  last = now;
  const t = now / 1000;
  remain -= dt;
  const width = 200 * SCALE;
  if (remain <= 0 && (state !== 'walk' || (x > 0 && x < innerWidth - width))) choose();
  if (state === 'walk') {
    const dx = 55 * dt;
    x += dir * dx;
    // 足が滑らないように、進んだ距離に合わせて脚を動かす
    phase = (phase + dx / SCALE / (STRIDE / DUTY)) % 1;
    if (x > innerWidth - width) dir = -1;
    if (x < 0 && dir < 0) dir = 1;
  }
  const moving = state === 'walk';
  walk.setAttribute('display', moving || state === 'stand' ? 'inline' : 'none');
  sit.setAttribute('display', state === 'sit' || state === 'groom' ? 'inline' : 'none');
  nap.setAttribute('display', state === 'nap' ? 'inline' : 'none');
  const blink = t % 4.3 < 0.15;
  if (moving || state === 'stand') {
    const bob = moving ? Math.sin(phase * Math.PI * 4) * 1.6 : 0;
    body.setAttribute('transform', 'translate(0,' + bob + ')');
    drawLegs(phase, moving);
    const sway = Math.sin(t * 2.2) * (moving ? 7 : 12);
    tail.setAttribute('d', 'M50,72 C26,66 ' + (24 + sway / 2) + ',42 ' + (32 + sway) + ',24');
    // 立ち止まると、あたりを見回す
    walkHead.g.setAttribute('transform', 'translate(162,' + (50 + bob * 0.5) + ') rotate(' + (moving ? 3 : Math.sin(t * 1.7) * 12) + ')');
    walkHead.close(blink);
  } else if (state !== 'nap') {
    const lick = state === 'groom' ? Math.sin(t * 9) : 0;
    sitTail.setAttribute('d', 'M88,120 C62,126 52,112 ' + (58 + Math.sin(t * 1.6) * 6) + ',98');
    paw.setAttribute('d', state === 'groom' ? 'M130,92 Q152,92 ' + (148 + lick * 2) + ',' + (64 + lick * 3) : 'M130,92 L129,121');
    sitHead.g.setAttribute('transform', state === 'groom' ? 'translate(134,' + (50 + lick * 2) + ') rotate(' + (24 + lick * 5) + ')' : 'translate(128,38) rotate(' + Math.sin(t * 0.9) * 6 + ')');
    sitHead.close(state === 'groom' || blink);
  } else {
    napBody.setAttribute('ry', 20 + Math.sin(t * 2) * 1.2);
    say('💤', 0.1);
  }
  talk -= dt;
  // 左向きのときは絵を裏返す
  svg.style.transform = 'translateX(' + x + 'px) scaleX(' + dir + ')';
  hit.style.left = x + 15 + 'px';
  voice.style.display = talk > 0 ? 'block' : 'none';
  voice.style.left = Math.max(0, x + (dir > 0 ? 100 : 0)) + 'px';
  frame = requestAnimationFrame(tick);
};
hit.addEventListener('click', () => {
  set('sit', 2.5);
  say('にゃー', 1.5);
});
frame = requestAnimationFrame(tick);
s.onStop(() => cancelAnimationFrame(frame));
