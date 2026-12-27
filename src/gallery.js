// @name 画像だけ見る
// @category 画像・動画
// @desc ページの画像を大きく並べる
const urls = [...new Set([...document.images].filter(i => i.naturalWidth >= 200).map(i => i.currentSrc || i.src))];
if (!urls.length) return toast('大きめの画像がありません');
const s = session('gallery');
if (!s) return;
const wall = el('div', 'position:fixed;inset:0;overflow:auto;background:#111;padding:48px 12px 12px;display:flex;flex-wrap:wrap;gap:8px;align-content:flex-start;justify-content:center');
for (const u of urls) {
  const img = el('img', 'height:240px;max-width:100%;object-fit:contain;cursor:zoom-in;background:#222');
  img.src = u;
  img.addEventListener('click', () => window.open(u, '_blank', 'noopener'));
  wall.append(img);
}
const close = button('閉じる（' + urls.length + ' 枚）', s.stop);
close.style.cssText += ';position:fixed;right:16px;top:10px';
s.root.append(wall, close);
