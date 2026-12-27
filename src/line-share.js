// @name LINEで送る
// @category 送る
// @desc このページを LINE の共有画面に渡す（送信は自分で押す）
window.open('https://social-plugins.line.me/lineit/share?url=' + encodeURIComponent(location.href), '_blank', 'noopener');
