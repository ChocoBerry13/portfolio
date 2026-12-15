// Reveal at glyph boundaries without editing the live text or moving the layout.
const running = new WeakMap();
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const segments = typeof Intl.Segmenter === 'function'
  ? new Intl.Segmenter('ko', {granularity:'grapheme'}) : null;

export function typeText(el, delay = 0) {
  if (!el) return;
  running.get(el)?.cancel();
  if (reduced.matches || !el.animate || !el.offsetWidth || el.childElementCount ||
      !el.textContent.trim() || el.closest('button, a, [hidden], [aria-hidden="true"]')) return;
  const text = el.textContent;
  if (text.length > 350 || el.childNodes.length !== 1) return;
  const bounds = el.getBoundingClientRect();
  const range = document.createRange();
  const glyphs = segments ? segments.segment(text) : Array.from(text);
  const frames = [];
  let offset = 0;
  for (const glyph of glyphs) {
    const part = glyph.segment ?? glyph;
    range.setStart(el.firstChild, offset);
    offset += part.length;
    range.setEnd(el.firstChild, offset);
    if (!part.trim()) continue;
    const rect = range.getBoundingClientRect();
    if (!rect.width) continue;
    const x = rect.right - bounds.left;
    const y = rect.top - bounds.top;
    const end = rect.bottom - bounds.top;
    frames.push({clipPath:'polygon(-2px -2px, 100% -2px, 100% '+y+'px, '+x+'px '+y+'px, '+x+'px '+end+'px, -2px '+end+'px)'});
  }
  if (frames.length < 2) return;
  const animation = el.animate(frames, {
    id:'record-typing', duration: Math.min(640, Math.max(210, frames.length * 19)),
    delay, fill:'backwards', easing:'steps(' + (frames.length - 1) + ', end)'
  });
  running.set(el, animation);
}

export function typeRecord(panel) {
  typeText(panel.querySelector(':scope > h2'));
  const lead = [...panel.querySelectorAll('.record-content p')].find(p =>
    p.offsetWidth && !p.childElementCount && p.textContent.length > 10 &&
    !p.closest('button,a,.speech,.dqj-say,[aria-live],.seal-content,dialog'));
  typeText(lead, 90);
}
