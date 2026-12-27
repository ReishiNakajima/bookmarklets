// @name 使っている技術
// @category 開発・調査
// @desc ページが使っていそうなライブラリや仕組みを推定
const has = sel => !!document.querySelector(sel);
const src = [...document.scripts].map(x => x.src).concat([...document.querySelectorAll('link[href]')].map(x => x.href)).join(' ');
const meta = document.querySelector('meta[name=generator]');
const checks = [['React', [...document.querySelectorAll('body, body *')].slice(0, 500).some(e => Object.keys(e).some(k => /^__react/.test(k)))], ['Next.js', !!window.__NEXT_DATA__ || has('#__next') || /\/_next\//.test(src)], ['Vue', !!window.__VUE__ || has('[data-v-app]')], ['Nuxt', !!window.__NUXT__], ['Angular', has('[ng-version]')], ['Svelte', has('[class*="svelte-"]')], ['jQuery ' + (window.jQuery ? window.jQuery.fn.jquery : ''), !!window.jQuery], ['WordPress', /wp-content|wp-includes/.test(src)], ['Shopify', !!window.Shopify], ['Bootstrap', /bootstrap/i.test(src)], ['Tailwind らしい class', has('[class*="md:"],[class*="lg:"]')], ['Google Analytics / タグ', !!(window.gtag || window.ga || window.dataLayer)], ['Service Worker', !!(navigator.serviceWorker && navigator.serviceWorker.controller)]];
const lines = checks.filter(x => x[1]).map(x => x[0]);
if (meta) lines.push('generator：' + meta.content);
listPanel('tech', '使っていそうな技術', lines, '目印が見つかりません');
