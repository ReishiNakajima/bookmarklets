// @name 追跡なしURL
// @category コピー
// @desc utm_ などの追跡用の文字を外した URL をコピー
const u = new URL(location.href);
const before = u.href;
for (const k of [...u.searchParams.keys()]) if (/^(utm_|mc_|_hs)|^(fbclid|gclid|dclid|yclid|msclkid|igshid|twclid|ref_src|ref_url|_ga|_gl|spm|scm)$/i.test(k)) u.searchParams.delete(k);
const amazon = /(^|\.)amazon\.(co\.jp|com)$/.test(u.hostname) && u.pathname.match(/\/(?:dp|gp\/product)\/([A-Z0-9]{10})/);
const out = amazon ? u.origin + '/dp/' + amazon[1] : u.href;
await copy(out);
toast((out === before ? '追跡用の文字はありませんでした。URL をコピーしました' : '短くしてコピーしました') + '\n' + out.slice(0, 120));
