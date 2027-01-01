'use strict';
(function () {
  const routes = ['index', 'support', 'terms', 'privacy'];
  const page = document.documentElement.dataset.page;
  if (!routes.includes(page)) return;
  const options = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'];
  const resolve = lang => {
    const code = String(lang).replaceAll('_', '-').toLowerCase();
    if (/^(zh|yue|cmn)(-|$)/.test(code)) {
      if (code.includes('-hans')) return 'zh';
      return code.startsWith('yue') || /-(hant|hk|mo|tw)(-|$)/.test(code) ? 'tw' : 'zh';
    }
    const short = code.split('-')[0];
    if (['ja', 'ko', 'en'].includes(short)) return short;
  };
  const locale = options.map(resolve).find(Boolean) || 'en';
  location.replace(page + '-' + locale + '.html' + location.hash);
})();
