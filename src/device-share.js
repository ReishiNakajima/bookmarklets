// @name 端末の共有
// @category 送る
// @desc OS の共有画面を出す（使えなければコピー）
if (navigator.share) {
  try {
    await navigator.share({ title: document.title, url: location.href });
    return;
  } catch (e) {
    if (e.name === 'AbortError') return;
  }
}
await copy(document.title + '\n' + location.href);
toast('共有画面が使えないので、コピーしました');
