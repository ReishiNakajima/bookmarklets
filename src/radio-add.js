// @name 聴取ログに追加
// @category 私用
// @desc 表示中の番組ページの URL を聴取ログ（radio-mng）に追加する画面を開く
window.open('https://radio-mng.reishi-nakajima.workers.dev/?add=' + encodeURIComponent(location.href), 'radio-mng');
