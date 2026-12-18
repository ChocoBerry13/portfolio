/* V5.4: approved C typography by default; explicit baseline/A/B/C retain historical comparison. */
(() => {
  const params = new URLSearchParams(location.search);
  const variant = params.get('v54');
  const comparison = ['baseline','a','b','c'].includes(variant);
  const final = !comparison;
  const valid = final || ['a','b','c'].includes(variant);
  const root = document.documentElement;
  const style = (url, parent = document.head) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet'; link.href = url;
    parent.append(link); return link;
  };
  if (valid) {
    root.dataset.v54 = final ? 'c' : variant;
    if (final) root.dataset.v54Final = '';
    style('assets/fonts/pretendard/pretendardvariable-dynamic-subset.css');
    if (variant === 'a') style('https://hangeul.pstatic.net/hangeul_static/css/maru-buri.css');
    if (variant === 'b') style('https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@400;600&display=swap');
    style('v54-preview.css');
    if (final) { style('v54-head.css?v=54-07'); style('v54-editorial.css?v=54-07'); style('v54-hand.css?v=54-07'); }
    if (final && params.get('head') === 'eb') root.dataset.v54Headw = 'eb';
    const font = params.get('font');
    if (final && ['pre','nsq','neo'].includes(font)) { root.dataset.v54Font = font; style('v54-font-compare.css'); }
  }
  const trpg = params.get('record') === 'trpg' && location.hash === '#player-social';
  if (!valid && !trpg) return;
  let attempts = 0;
  const install = () => {
    const host = document.querySelector('#player-social > .folio-host');
    const shadow = host?.shadowRoot;
    if (!shadow || !shadow.querySelector('.folio[data-work="player-social"]')) {
      if (++attempts < 120) setTimeout(install, 50);
      return;
    }
    if (valid && !shadow.querySelector('link[data-v54-shadow]')) {
      const link = style('v54-preview-shadow.css', shadow);
      link.dataset.v54Shadow = '';
    }
    if (trpg) {
      const tab = shadow.querySelector(final ? '.tab[data-tab="0"]' : '.tab[data-tab="1"]');
      if (tab && tab.getAttribute('aria-selected') !== 'true') tab.click();
    }
  };
  install();
})();
