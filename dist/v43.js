// Chapter movement and local reading use independent state, even for direct links.
const main = document.querySelector('main');
const chapters = [...main.children];
const ids = chapters.map(chapter => chapter.id);
const links = [...document.querySelectorAll('.chapter-links a')];
const groups = ['map', ...links.map(link => link.hash.slice(1))];
const groupLabels = ['월드맵', ...links.map(link => link.textContent.trim())];
const stageLabels = {
  works: '대표작 허브',
  who: 'Who Am I 개요',
  'who-design': '단서 공개 설계',
  cats: '야옹이는 못말려!',
  'cats-play': '플레이 경험',
  dawn: '황금의 유산',
  'dawn-quests': '연계 퀘스트',
  dungeon: '던전밥',
  tarot: '타로 창작',
  bot: '콘셉트 봇',
  story: '창작 캐릭터 및 스토리',
  player: '게임 분석',
  'player-social': '레이드 및 TRPG'
};
const labels = chapters.map(chapter => stageLabels[chapter.id] ?? groupLabels[groups.indexOf(chapter.id)]);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const fine = matchMedia('(hover: hover) and (pointer: fine)');
const back = document.querySelector('[data-stage-back]');
const next = document.querySelector('[data-stage-next]');
const position = document.querySelector('[data-stage-position]');
const readerActions = new Map();
let active = 0;
const openingPosition = document.querySelector('[data-v44-position]');
let frame = 0;

function pause(container) {
  container.querySelectorAll('video').forEach(video => video.pause());
}

for (const reader of document.querySelectorAll('[data-reader]')) {
  const tabs = [...reader.querySelector(':scope > .reading-options').children];
  const slot = reader.querySelector(':scope > .reading-slot');
  const panels = [...slot.children];
  const nav = reader.querySelector(':scope > .reading-nav');
  slot.tabIndex = 0;
  const previous = nav.querySelector('[data-read-back]');
  const following = nav.querySelector('[data-read-next]');
  const position = nav.querySelector('[data-read-position]');
  const preview = reader.hasAttribute('data-reader-preview');
  const offsets = [];
  let current = -1;
  let pinned = 0;
  let touch;

  function show(index, pin = false) {
    if (pin) pinned = index;
    if (index !== current) {
      if (current !== -1) {
        const scroller = slot.closest('.reading-slot:not(.reading-slot .reading-slot)');
        if (scroller === slot) offsets[current] = slot.scrollTop;
        pause(panels[current]);
      }
      current = index;
      panels.forEach((panel, i) => panel.hidden = i !== index);
      slot.scrollTop = offsets[index] ?? 0;
    }
    tabs.forEach((tab, i) => tab.setAttribute('aria-pressed', String(i === current)));
    previous.textContent = index ? '‹ ' + tabs[index - 1].textContent : '‹ 이전';
    following.textContent = index < tabs.length - 1 ? tabs[index + 1].textContent + ' ›' : '다음 ›';
    previous.setAttribute('aria-disabled', String(index === 0));
    following.setAttribute('aria-disabled', String(index === tabs.length - 1));
    position.textContent = (index + 1) + ' / ' + tabs.length + ' · ' + tabs[index].textContent;
  }

  function step(direction) {
    const target = current + direction;
    if (target >= 0 && target < tabs.length) show(target, true);
  }

  tabs.forEach((tab, index) => {
    readerActions.set(panels[index], () => show(index, true));
    tab.addEventListener('click', () => show(index === pinned && preview ? 0 : index, true));
    tab.addEventListener('pointerenter', event => {
      if (preview && fine.matches && event.pointerType === 'mouse') show(index);
    });
  });
  reader.addEventListener('pointerleave', event => {
    if (preview && event.pointerType === 'mouse' && !slot.contains(document.activeElement)) show(pinned);
  });
  reader.addEventListener('keydown', event => {
    if (event.target.closest('[data-reader]') !== reader) return;
    if (event.key === 'Escape' && preview) {
      if (slot.contains(document.activeElement)) tabs[current].focus({preventScroll:true});
      show(0, true);
      event.stopPropagation();
    }
    if (['ArrowLeft', 'ArrowRight'].includes(event.key) && tabs.includes(event.target)) {
      event.preventDefault();
      step(event.key === 'ArrowLeft' ? -1 : 1);
      tabs[current].focus({preventScroll:true});
    }
  });
  slot.addEventListener('touchstart', event => {
    if (event.target.closest('[data-reader]') !== reader) return;
    if (event.touches.length !== 1 || event.target.closest('video, a, button, input, textarea, select')) return;
    const {clientX,clientY} = event.touches[0];
    touch = [clientX,clientY];
  }, {passive:true});
  slot.addEventListener('touchcancel', () => touch = null, {passive:true});
  slot.addEventListener('touchend', event => {
    if (!touch) return;
    const {clientX,clientY} = event.changedTouches[0];
    const dx = clientX - touch[0];
    if (Math.abs(dx) > 65 && Math.abs(dx) > 1.5 * Math.abs(clientY - touch[1])) step(dx < 0 ? 1 : -1);
    touch = null;
  }, {passive:true});
  previous.addEventListener('click', () => step(-1));
  following.addEventListener('click', () => step(1));
  nav.hidden = false;
  show(0, true);
}

for (const diagram of document.querySelectorAll('[data-hotspots]')) {
  const targets = [...diagram.querySelectorAll('[data-point]')];
  const descriptions = [...diagram.querySelectorAll('[data-point-text]')];
  targets.forEach(button => button.addEventListener('click', () => {
    targets.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    descriptions.forEach(item => item.hidden = item.dataset.pointText !== button.dataset.point);
  }));
}

const imageDialog = document.querySelector('.stage-image-dialog');
for (const button of document.querySelectorAll('.case-material button[data-zoom]')) {
  button.addEventListener('click', () => {
    const image = button.closest('figure')?.querySelector('img');
    if (!image) return;
    const preview = imageDialog.querySelector('img');
    preview.src = image.currentSrc || image.src;
    preview.alt = image.alt;
    imageDialog.showModal();
  });
}
imageDialog.addEventListener('close', () => imageDialog.querySelector('img').removeAttribute('src'));

for (const filter of document.querySelectorAll('[data-game-filter]')) {
  const rows = [...filter.closest('.case-material').querySelectorAll('tbody tr')];
  filter.addEventListener('input', () => {
    const terms = filter.value.trim().toLocaleLowerCase().split(/\s+/);
    rows.forEach(row => {
      const copy = row.textContent.toLocaleLowerCase();
      row.hidden = !terms.every(term => copy.includes(term));
    });
  });
}

function selectWork(work) {
  const set = work.closest('[data-workset]');
  for (const item of set.querySelectorAll('.work-slot > .exhibit')) {
    item.hidden = item !== work;
    if (item.hidden) pause(item);
  }
  for (const link of set.querySelectorAll('.gallery a')) {
    if (link.hash === '#' + work.id) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
}

document.querySelectorAll('[data-workset]').forEach(set => selectWork(set.querySelector('.exhibit')));

function update(index) {
  const old = active;
  active = index;
  const group = chapters[index].dataset.stageGroup ?? ids[index];
  const number = String(groups.indexOf(group)).padStart(2,'0');
  document.documentElement.dataset.v44Current = ids[index];
  openingPosition.textContent = number + ' · ' + labels[index];
  position.textContent = index ? number + ' / 07' : '';
  back.querySelector('b').textContent = labels[index - 1] ?? '탐사 시작';
  next.querySelector('b').textContent = labels[index + 1] ?? labels[0];
  back.disabled = index === 0;
  if (ids[index] === 'who' || ids[index] === 'who-design') {
    const part = ids[index] === 'who' ? '1·2' : '2·2';
    openingPosition.textContent = '03-A · Who Am I / ' + part;
  }
  const parts = {cats:'03-B · 야옹이는 못말려! / 1·2','cats-play':'03-B · 야옹이는 못말려! / 2·2',
    dawn:'03-C · 황금의 유산 / 1·2','dawn-quests':'03-C · 황금의 유산 / 2·2',
    dungeon:'03-D · 던전밥',
    tarot:'04-A · 타로 창작',bot:'04-B · 콘셉트 봇',story:'04-C · 창작 캐릭터 및 스토리',
    player:'06 · 게임 경험 / 1·2','player-social':'06 · 게임 경험 / 2·2'};
  if (parts[ids[index]]) openingPosition.textContent = parts[ids[index]];
  links.forEach(link => {
    if (link.hash === '#' + group) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  if (old !== index) {
    chapters[old].classList.remove('stage-current');
    pause(chapters[old]);
    document.dispatchEvent(new CustomEvent('portfolio:stage-leave',{detail:ids[old]}));
  }
  chapters[index].classList.add('stage-current');
  if (old !== index) document.dispatchEvent(new CustomEvent('portfolio:stage-enter',{detail:ids[index]}));
}

function updateFromScroll() {
  frame = 0;
  if (document.querySelector('dialog[open]')) return;
  const top = innerHeight * .38;
  const index = Math.max(0, chapters.findLastIndex(chapter => chapter.getBoundingClientRect().top <= top));
  if (index !== active) update(index);
}
function queueUpdate() {
  if (!frame) frame = requestAnimationFrame(updateFromScroll);
}

function featuredRoute(hash) {
  if (hash === 'creative') return 'tarot';
  if (/^professional-pages-page-\d+$/.test(hash)) return 'professional';
  if (/^player-page-\d+$/.test(hash)) return /^player-page-[13]$/.test(hash) ? 'player-social' : 'player';
  const creativePage = /^(tarot|bot|story)-page-\d+$/.exec(hash);
  if (creativePage) return creativePage[1];
  if (hash === 'works-remaining' || hash === 'cats-concept') return 'cats';
  if (hash === 'dawn-characters') return 'dawn';
  const legacy = /^(cats|dawn)-page-(\d+)$/.exec(hash);
  if (!legacy) return hash;
  const [,work,page] = legacy;
  if (work === 'cats') return Number(page) > 1 ? 'cats-play' : 'cats';
  return Number(page) > 1 ? 'dawn-quests' : 'dawn';
}

function resolve(hash) {
  const legacy = /^(profile|perspectives)-page-(\d+)$/.exec(hash);
  const key = legacy?.[1] === 'profile' ? 'identity' : 'philosophy';
  const collaboration = hash === 'case-perspectives-collaboration';
  if (legacy || collaboration) {
    const index = ids.indexOf(key);
    return {target:chapters[index],index,openingPage:collaboration ? 4 : Number(legacy[2])};
  }
  const targetId = /^who-page-[0-5]$/.test(hash)
    ? (['who-page-4','who-page-5'].includes(hash) ? 'who-design' : 'who')
    : featuredRoute(hash);
  const target = document.getElementById(targetId || 'map');
  const chapter = target?.closest('main > section');
  return chapter ? {target, index:ids.indexOf(chapter.id)} : null;
}

const siteHead = document.querySelector('.site-head');
const journey = document.querySelector('.v45-journey');
function measureChrome() {
  const style = document.documentElement.style;
  const bottom = journey.getBoundingClientRect().height + 'px';
  style.setProperty('--pp-top', siteHead.getBoundingClientRect().height + 'px');
  style.setProperty('--pp-bottom', bottom);
  document.body.style.setProperty('--journey-clearance', bottom);
}
const chromeObserver = new ResizeObserver(measureChrome);
chromeObserver.observe(siteHead);
chromeObserver.observe(journey);

let smoothDestination = null;
function releaseDestination() {
  smoothDestination = null;
}
function settleDestination() {
  if (!smoothDestination) return;
  const destination = smoothDestination;
  releaseDestination();
  const headerBottom = document.querySelector('.site-head').getBoundingClientRect().bottom;
  if (Math.abs(destination.getBoundingClientRect().top - headerBottom) > 2) {
    destination.scrollIntoView({behavior:'instant', block:'start'});
  }
}

function navigate(hash,{save = false, animate = true, focus = true} = {}) {
  const route = resolve(hash);
  if (!route) return false;
  const {target,index,openingPage} = route;
  const work = target.closest('.work-slot > .exhibit');
  if (work) selectWork(work);
  const pages = [];
  for (let page = target.closest('[data-reading-page]'); page; page = page.parentElement.closest('[data-reading-page]')) {
    pages.unshift(page);
  }
  pages.forEach(page => readerActions.get(page)?.());
  if (save && location.hash !== '#' + hash) history.pushState(null,'','#'+hash);
  update(index);
  measureChrome();
  const destination = pages.length ? target : chapters[index];
  const smooth = animate && !reduced.matches;
  smoothDestination = smooth ? destination : null;
  destination.scrollIntoView({behavior:smooth ? 'smooth' : 'instant', block:'start'});
  if (focus) chapters[index].querySelector('h1,h2')?.focus({preventScroll:true});
  if (openingPage !== undefined) {
    if (openingPage >= 5 && ids[index] === 'philosophy') destination.scrollIntoView({behavior:'instant'});
    document.dispatchEvent(new CustomEvent('portfolio:opening-route',{detail:{key:ids[index],index:openingPage}}));
  }
  queueUpdate();
  return true;
}

back.addEventListener('click', () => {
  if (active) navigate(ids[active - 1],{save:true});
});
next.addEventListener('click', () => navigate(ids[(active + 1) % chapters.length],{save:true}));
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  if (navigate(link.hash.slice(1),{save:true})) event.preventDefault();
});
window.addEventListener('popstate', () => navigate(location.hash.slice(1)));
window.addEventListener('scroll',queueUpdate,{passive:true});
window.addEventListener('scrollend',settleDestination);
for (const input of ['wheel','pointerdown','touchstart']) {
  window.addEventListener(input,releaseDestination,{passive:true});
}
window.addEventListener('keydown', event => {
  if (['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' '].includes(event.key)) releaseDestination();
});
window.addEventListener('resize',queueUpdate);
document.documentElement.classList.add('stage-enabled');
update(0);
measureChrome();
if (location.hash) requestAnimationFrame(() => navigate(location.hash.slice(1),{animate:false,focus:false}));
queueUpdate();
