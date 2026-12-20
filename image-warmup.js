/* V5.5 이미지 순차 미리 받기: 첫 화면 로딩이 끝난 뒤, 나중에 받기(lazy)로 미뤄둔 이미지를
   문서 순서(쪽 순서)대로 2장씩 백그라운드에서 받아 둔다. 데이터 절약 모드에서는 동작하지 않는다. */
(function () {
  var c = navigator.connection;
  if (c && (c.saveData || /(^|-)2g$/.test(c.effectiveType || ''))) return;
  var PARALLEL = 2;
  function collect() {
    var out = [];
    (function walk(root) {
      var els = root.querySelectorAll('*');
      for (var i = 0; i < els.length; i++) {
        var e = els[i];
        if (e.shadowRoot) walk(e.shadowRoot);
        if (e.tagName === 'IMG' && e.loading === 'lazy' && !e.complete) out.push(e);
      }
    })(document);
    return out;
  }
  function run() {
    var queue = collect(), active = 0;
    function finish() { active--; idle(next); }
    function next() {
      while (active < PARALLEL && queue.length) {
        var img = queue.shift();
        if (img.complete) continue;
        active++;
        img.addEventListener('load', finish, { once: true });
        img.addEventListener('error', finish, { once: true });
        img.loading = 'eager';
      }
      if (!queue.length && active === 0 && !run.rescanned) { run.rescanned = true; setTimeout(function () { queue = collect(); next(); }, 3000); }
    }
    next();
  }
  function idle(fn) { (window.requestIdleCallback || function (f) { return setTimeout(f, 50); })(fn, { timeout: 1500 }); }
  function start() { setTimeout(function () { idle(run); }, 800); }
  if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
})();
