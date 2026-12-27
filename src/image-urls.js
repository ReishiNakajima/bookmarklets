// @name 画像URL一覧
// @category コピー
// @desc 大きめの画像の URL を並べてコピー
const urls = [...new Set([...document.images].filter(i => i.naturalWidth >= 100 && i.naturalHeight >= 100).map(i => i.currentSrc || i.src).filter(u => /^https?:/.test(u)))];
if (!urls.length) return toast('大きめの画像が見つかりません');
await copy(urls.join('\n'));
toast(urls.length + ' 件の画像 URL をコピーしました');
