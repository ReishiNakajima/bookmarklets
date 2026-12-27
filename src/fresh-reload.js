// @name キャッシュを避けて開く
// @category 開発・調査
// @desc URLに時刻を足して、新しい内容を読み込み直す
const u = new URL(location.href);
u.searchParams.set('_fresh', Date.now());
location.href = u.href;
