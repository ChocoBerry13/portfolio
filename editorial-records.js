import { works } from './editorial-records-data.js';
import { selectRecordEmotion } from './who-exhibit.js';

const aliases = {'who-design': ['who', 1], 'cats-play': ['cats', 1], 'dawn-quests': ['dawn', 2]};
export const legacyChapters = new Set(Object.keys(aliases));
export function lookupRecord(hash) {
  if (Object.hasOwn(aliases, hash)) return aliases[hash];
  for (const work of works) {
    const index = work.tabs.findIndex(tab => tab.slug === hash);
    if (index >= 0 || work.key === hash) return [work.key, Math.max(index, 0)];
  }
  return null;
}

const one = (root, selector) => root.querySelector(selector);
const all = (root, selector) => [...root.querySelectorAll(selector)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
function node(tag, classes, text) {
  const element = document.createElement(tag);
  if (classes) element.className = classes;
  if (text) element.textContent = text;
  return element;
}

function button(text) {
  const element = node('button', 'action', text);
  element.type = 'button';
  return element;
}

function mount(work, configure) {
  const scene = document.getElementById(work.key);
  const band = one(scene, '.v51-titleband');
  if (band && band.parentElement !== scene) scene.prepend(band);
  const old = [...scene.children].filter(child => child !== band);
  const root = node('div', 'edition-records');
  root.dataset.work = work.key;
  const spread = node('div', 'spread-main');
  const fixed = node('div', 'fixed');
  const h1 = node('h1', '', work.name);
  h1.id = 'record-title-' + work.key;
  scene.setAttribute('aria-labelledby', h1.id);
  const photo = node('figure', 'photo');
  const image = node('img');
  image.src = work.image;
  image.alt = work.alt;
  photo.append(image, node('figcaption', '', work.alt));
  const features = node('div', 'features feature-slip');
  features.style.setProperty('--feature-count', work.features.length);
  for (const [title, copy] of work.features) {
    const feature = node('div');
    feature.append(node('b', '', title), node('span', '', copy));
    features.append(feature);
  }
  const links = node('div', 'links record-materials');
  fixed.append(node('span', 'index-tag', work.type), h1, node('div', 'role', work.role),
    photo, node('p', 'intro intro-slip', work.intro), features, links);
  const side = node('div', 'record-side');
  const label = node('div', 'record-label');
  const preview = node('span', 'record-preview');
  label.append(node('strong', '', '기획 기록'), preview);
  const tabs = node('nav', 'tabs');
  tabs.setAttribute('aria-label', work.name + ' 기록철');
  tabs.setAttribute('role', 'tablist');
  const paper = node('div', 'record-paper');
  const stack = node('div', 'paper-stack');
  stack.setAttribute('aria-hidden', 'true');
  stack.append(node('i'), node('i'), node('i'));
  const controls = [];
  const panels = work.tabs.map(({claim, label, slug, body}, index) => {
    const tab = node('a', 'tab');
    tab.href = '#' + slug;
    tab.id = 'record-tab-' + slug;
    tab.dataset.recordTab = index;
    tab.setAttribute('role', 'tab');
    tab.append(node('span', 'tab-no', '0' + (index + 1)), node('span', '', label));
    const panel = node('article', 'record-inner');
    panel.id = 'record-' + slug;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    tab.setAttribute('aria-controls', panel.id);
    const content = node('div', 'record-content');
    const template = node('template');
    template.innerHTML = body;
    content.append(template.content);
    panel.append(node('h2', '', claim), content);
    controls.push(tab);
    tabs.append(tab);
    return panel;
  });
  const nav = node('div', 'record-nav bp-turn');
  const previous = button('');
  const next = button('');
  const count = node('span', 'record-count');
  nav.append(previous, count, next);
  paper.append(stack, ...panels, nav);
  side.append(label, tabs, paper);
  spread.append(fixed, side);
  root.append(spread);
  scene.append(root);
  const reset = configure(scene, panels, links) ?? (() => {});
  old.forEach(child => { if (child.parentElement === scene) child.remove(); });
  scene.classList.remove('team-handoff');
  scene.classList.add('editorial-ready', 'has-records', 'polish-stage');

  let current = -1;
  function show(index) {
    if (current === index) return;
    const last = current;
    current = index;
    panels.forEach((panel, i) => {
      panel.hidden = i !== index;
      controls[i].tabIndex = i === index ? 0 : -1;
      controls[i].setAttribute('aria-selected', String(i === index));
    });
    preview.textContent = work.tabs[index].preview;
    previous.disabled = index === 0;
    next.disabled = index === panels.length - 1;
    // 하단 넘김 (사용자 의견 2026-12-14): 상단 탭과 겹치는 버튼 대신 '이전 장' 글자 링크 · 진행 점 · '다음 장' 책 모서리
    previous.replaceChildren(node('small', '', `‹ 기록 ${index}/${work.tabs.length}`), node('b', '', work.tabs[index - 1]?.label ?? ''));
    next.replaceChildren(node('small', '', `기록 ${index + 2}/${work.tabs.length}`), node('b', '', work.tabs[index + 1]?.label ?? ''), node('i', '', '›'));
    count.replaceChildren(...panels.map((_, i) => node('i', i === index ? 'on' : '')), node('span', 'sr-only', (index + 1) + ' / ' + panels.length));
    reset();
    paper.getAnimations({subtree: true}).forEach(animation => animation.cancel());
    paper.classList.remove('stack-motion');
    if (!reduced.matches && last >= 0) {
      const direction = Math.sign(index - last);
      paper.style.setProperty('--turn-dir', direction);
      void stack.offsetWidth;
      paper.classList.add('stack-motion');
      panels[index].animate([{opacity: .5, transform: matchMedia('(max-width:600px)').matches ? 'none' : `translateX(${12 * direction}px) rotate(${.6 * direction}deg)`},
        {opacity: 1, transform: 'none'}], {duration: matchMedia('(max-width:600px)').matches?160:320, easing: 'ease-out'});
    }
  }

  function navigate(index) {
    controls[index].click();
    controls[index].focus({preventScroll: true});
  }
  previous.addEventListener('click', () => navigate(current - 1));
  next.addEventListener('click', () => navigate(current + 1));
  controls.forEach((tab, index) => {
    for (const event of ['pointerenter', 'focus']) tab.addEventListener(event, () => { preview.textContent = work.tabs[index].preview; });
    for (const event of ['pointerleave', 'blur']) tab.addEventListener(event, () => { preview.textContent = work.tabs[current].preview; });
    tab.addEventListener('keydown', event => {
      const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
      if (!step && !['Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      navigate(event.key === 'Home' ? 0 : event.key === 'End' ? controls.length - 1 : (index + step + controls.length) % controls.length);
    });
  });
  document.addEventListener('portfolio:record-route', ({detail}) => {
    if (detail.chapter === work.key) show(detail.index);
  });
  document.addEventListener('portfolio:stage-leave', ({detail}) => {
    if (detail === work.key) reset();
  });
  show(0);
}

function materials(target, entries) {
  for (const [element, text] of entries) {
    element.className = element.matches('a') ? 'doc record-action' : 'action record-action';
    element.textContent = text;
    target.append(element);
  }
}

function appendOriginal(panel, title, ...elements) {
  const details = node('details', 'record-original');
  details.append(node('summary', '', title), ...elements);
  one(panel, '.record-content').append(details);
}

function selection(panel, group, changed = () => {}) {
  const controls = all(panel, `[data-group="${group}"] button[data-choice], [data-choice-group="${group}"]`);
  const panels = all(panel, `[data-panel="${group}"]`);
  let index = 0;
  function select(value) {
    index = value;
    panels.forEach(item => { item.hidden = Number(item.dataset.index) !== value; });
    controls.forEach(control => control.setAttribute('aria-pressed', String(Number(control.dataset.choice) === value)));
    changed(value, panels.find(item => Number(item.dataset.index) === value));
  }
  controls.forEach(control => control.addEventListener('click', () => select(Number(control.dataset.choice))));
  select(0);
  return {select, current: () => index};
}

function mountSeal(section, onToggle = () => {}) {
  const cover = one(section, '.seal-cover');
  const content = one(section, '.seal-content');
  const close = one(section, '.seal-close');
  const openers = all(cover, 'button');
  const images = all(content, 'img').map(image => [image, image.getAttribute('src')]);
  let opener;
  function set(open) {
    section.dataset.sealed = String(!open);
    cover.hidden = open;
    content.hidden = !open;
    openers.forEach(control => control.setAttribute('aria-expanded', String(open)));
    images.forEach(([image, src]) => { if (open && src) image.src = src; else image.removeAttribute('src'); });
    onToggle(open);
  }
  openers.forEach(control => control.addEventListener('click', () => {
    opener = control;
    set(true);
    if (!reduced.matches) {
      for (const item of [node('div', 'stamp seal-release', '비공개!'),
        node('span', 'seal-sticker seal-release', '눌러서 내용을 확인하세요')]) {
        item.setAttribute('aria-hidden', 'true');
        section.append(item);
        item.addEventListener('animationend', () => item.remove(), {once: true});
      }
    }
    close.focus({preventScroll: true});
  }));
  close.addEventListener('click', () => { set(false); opener?.focus({preventScroll: true}); });
  set(false);
  return () => {
    all(section, '.seal-release').forEach(item => item.remove());
    set(false);
  };
}

function configureWho(scene, [emotion, clue, writing], links) {
  const design = document.getElementById('who-design');
  materials(links, [
    [one(scene, '[data-video="opening"]'), '오프닝 영상'],
    [one(scene, '.game-access'), '게임 직접 플레이'],
    [one(scene, '[data-pdf="who-plan"]'), '기획서 PDF'],
    [one(scene, '[data-pdf="who-script"]'), '대본 PDF']
  ]);
  one(clue, '[data-command="video-investigation"]').replaceWith(one(design, '[data-video="investigation"]'));
  const screen = one(scene, '#dialogue-next');
  const caption = one(scene, '.vn-cap');
  const note = one(scene, '.investigation-note');
  const capText = caption.firstElementChild;
  if (capText && capText.textContent.startsWith('실제 게임 대사 ')) {
    const rest = capText.textContent.slice('실제 게임 대사 '.length);
    capText.replaceChildren(node('b', 'source-label'), ' ', node('span', 'source-rest'));
    capText.firstChild.textContent = '실제 게임 대사';
    capText.lastChild.textContent = rest;
    capText.classList.add('source-tag');
  }
  one(note, '#emotion-spoiler').inert = true;
  const native = node('div', 'record-native-who');
  native.append(screen, caption, note);
  one(emotion, '[data-index="0"]').replaceChildren(native);
  const resetJudgment = mountSeal(one(emotion, '.inline-seal'), open => selectRecordEmotion(2, open));
  const current = selection(emotion, 'emotion', (index, panel) => {
    resetJudgment();
    if (index === 2) {
      const sealed = one(panel, '.seal-content');
      [...sealed.children].slice(1).forEach(item => { if (item !== native) item.remove(); });
      sealed.append(native);
    } else panel.replaceChildren(native);
    selectRecordEmotion(index, false);
  });
  screen.onclick = () => {
    const index = (current.current() + 1) % 3;
    current.select(index);
    one(emotion, `[data-choice="${index}"]`).focus({preventScroll: true});
  };
  const roomImages = all(clue, '.sensitive img').map(image => [image, image.getAttribute('src')]);
  const toggle = one(clue, '[data-command="reveal-rooms"]');
  // 후반 객실 가림: 안내 문구 옆 열기/닫기 스위치로 이동 (사용자 요청 2026-12-14)
  const roomNote = one(clue, '.room-strip + small') || one(clue, ':scope small');
  if (roomNote) {
    const row = node('div', 'room-note-row');
    roomNote.replaceWith(row);
    toggle.classList.add('room-switch');
    toggle.replaceChildren(node('span', 'room-switch-label', '후반 객실'), node('span', 'room-switch-track'), node('span', 'room-switch-state', '닫힘'));
    toggle.setAttribute('aria-label', '후반 객실 가림 열기/닫기');
    row.append(roomNote, toggle);
  }
  function rooms(open) {
    const state = one(toggle, '.room-switch-state');
    if (state) state.textContent = open ? '열림' : '닫힘';
    one(clue, '.room-strip').classList.toggle('reveal', open);
    toggle.setAttribute('aria-pressed', String(open));
    roomImages.forEach(([image, src]) => {
      image.hidden = !open;
      if (open) image.src = src;
      else image.removeAttribute('src');
    });
  }
  const groups = selection(clue, 'clue', () => rooms(false));
  toggle.onclick = () => rooms(toggle.getAttribute('aria-pressed') !== 'true');
  const investigation = one(clue, '#clue-overview');
  const ending = one(clue, '#clue-ending');
  const showEnding = one(investigation, '[data-command="ending"]');
  const back = one(ending, '[data-command="back-clue"]');
  const resetEnding = mountSeal(one(ending, '.inline-seal'));
  function swap(open) {
    resetEnding();
    rooms(false);
    investigation.hidden = open;
    ending.hidden = !open;
  }
  showEnding.onclick = () => { swap(true); back.focus({preventScroll: true}); };
  back.onclick = () => { swap(false); showEnding.focus({preventScroll: true}); };
  const comparison = one(design, '.refine-ending');
  if (comparison) one(ending, '.change').replaceWith(comparison);
  /* 2026-12-14 사용자 요청: 부록 '원본 조사 설계 기록' 삭제 */
  appendOriginal(writing, '날짜별 원본 기록', one(scene, '.fold'));
  return () => { current.select(0); groups.select(0); swap(false); };
}

function configureCats(scene, [transition, delivery], links) {
  materials(links, [[one(scene, '[data-video="intro"]'), '대표 시연 영상']]);
  appendOriginal(transition, '초기 콘셉트와 최종 콘셉트 원본 기록', one(scene, '.catsclaim p'),
    one(scene, '.catsclaim .compare'), one(scene, '#concept-note'));
  selection(delivery, 'production');
  appendOriginal(delivery, '제작 단계별 원본 기록', one(scene, '.timeline'), one(scene, ':scope > .links .caption'));
  const withdrawn = document.getElementById('cats-play');
  withdrawn.replaceChildren(one(withdrawn, '.v51-titleband'));
}

function configureDawn(scene, [analysis, npc, route], links) {
  const quest = document.getElementById('dawn-quests');
  materials(links, [[one(scene, '[data-pdf="dawn"]'), '기획서 PDF']]);
  const legacy = all(scene, '[data-character]');
  const observations = one(scene, '.dawnintro');
  for (const control of all(observations, 'button')) control.replaceWith(...control.childNodes);
  // 재설계(사용자 승인 2026-12-14): 원문 접기를 없애고 원문의 연출(팝업북 무대·퀘스트 팻말)을 본편으로 올림
  const holder = node('div', 'dawn-legacy-holder');
  holder.hidden = true;
  holder.append(observations, one(scene, '#character-note'));
  scene.append(holder);
  const stage = one(scene, '.vn');
  stage.classList.add('dawn-popup');
  one(npc, '.record-content').prepend(stage);
  // 팝업북 무대 재구성 (사용자 요청 2026-12-14): 양쪽 상반신 + 인물별 말풍선·역할 명패
  all(stage, '.standing').forEach((standing, i) => {
    const side = i ? 'r' : 'l';
    standing.classList.add('dawn-cutout');
    const panel = all(npc, '[data-panel="npc"]')[i];
    const speech = panel && one(panel, '.speech');
    const bubble = node('div', `dawn-bubble dawn-bubble-${side}`);
    if (speech) bubble.append(node('b', '', one(speech, 'b').textContent), node('span', '', one(speech, 'p').textContent));
    const plate = node('div', `dawn-plate dawn-plate-${side}`);
    const tag = one(stage, `.vntag.${side}`);
    plate.append(node('b', '', one(panel, '.npc-name').textContent), node('small', '', tag ? tag.textContent : ''));
    if (tag) tag.remove();
    bubble.setAttribute('aria-hidden', 'true');
    plate.setAttribute('aria-hidden', 'true');
    stage.append(bubble, plate);
  });
  // 퀘스트 의뢰 창 (사용자 요청 2026-12-14): 아래로 펼치던 설명 카드 대신, 머리 위 퀘스트 표식 → 무대 위 의뢰 창
  const accept = one(stage, '.quest-accept');
  const panels = all(npc, '[data-panel="npc"]');
  const cutouts = all(stage, '.dawn-cutout');
  const qmarkSvg = '<svg viewBox="0 0 40 48" aria-hidden="true"><path d="M20 2C9.5 2 3 9.6 3 19c0 11 10.5 17.6 17 27 6.5-9.4 17-16 17-27C37 9.6 30.5 2 20 2z" fill="#f4c64e" stroke="#6b3d10" stroke-width="2.4"/><path d="M20 6.5c-7.6 0-12.6 5.6-12.6 12.6 0 7.8 7 13 12.6 20.2 5.6-7.2 12.6-12.4 12.6-20.2 0-7-5-12.6-12.6-12.6z" fill="#fff3c4" opacity=".55"/><rect x="17" y="9.5" width="6" height="15" rx="3" fill="#7a2c12"/><circle cx="20" cy="30" r="3.4" fill="#7a2c12"/></svg>';
  const win = node('section', 'dawn-quest-window');
  win.setAttribute('role', 'dialog');
  win.setAttribute('aria-label', '인물 의뢰');
  win.hidden = true;
  stage.append(win);
  let openIndex = -1;
  const narrowQuest = matchMedia('(max-width: 600px)');
  const compactQuest = matchMedia('(max-width: 1199px), (max-height: 820px)');
  function closeQuest() {
    win.hidden = true; openIndex = -1;
    stage.classList.remove('quest-open', 'quest-open-l', 'quest-open-r');
    accept.setAttribute('aria-expanded', 'false');
  }
  function openQuest(i) {
    const panel = panels[i];
    if (!panel) return;
    cutouts[i] && cutouts[i].click();
    // 배치 참고: 사용자가 준 퀘스트 창 시트(표식 → 이름 → 장면 → 개요 → 할 일). 프레임 그림은 쓰지 않고 CSS로 직접 구성
    const head = node('header', 'dqw-head');
    const mark = node('span', 'dqw-mark'); mark.innerHTML = qmarkSvg;
    const titles = node('div', 'dqw-titles');
    titles.append(node('h4', '', one(panel, '.npc-name').textContent));
    head.append(mark, node('span', 'dqw-lv', 'NPC'), titles);
    const shot = node('figure', 'dqw-shot');
    // 의뢰 장면 사진 (사용자 지정 2026-12-14): 챠이챠 = 연왕궁, 칼라 = 시장 거리. 원 저작권 © SQUARE ENIX
    const shots = [['assets/quest-frame/stage-chaicha.webp', '연왕궁 전경', '50% 30%'], ['assets/quest-frame/stage-kala.webp', '도시 시장 거리', '50% 55%']];
    if (shots[i]) { const img = document.createElement('img'); img.src = shots[i][0]; img.alt = shots[i][1]; img.style.objectPosition = shots[i][2]; shot.append(img); }
    const intro = node('div', 'dqw-sec');
    intro.append(node('b', 'dqw-label dqw-i-book', '개요'), node('p', '', one(panel, '.npc-intro').textContent));
    const rows = node('div', 'dqw-rows');
    all(panel, '.field-notes .notes > article').forEach(article => {
      const row = node('div', 'dqw-row');
      const label = article.firstElementChild;
      row.append(node('b', 'dqw-label', label ? label.textContent : ''), node('p', '', [...article.children].slice(1).map(x => x.textContent).join(' ')));
      rows.append(row);
    });
    const todo = node('div', 'dqw-sec');
    todo.append(node('b', 'dqw-label dqw-i-todo', '기획 포인트'), rows);
    const note = one(panel, '.portrait-leaf > small');
    const foot = node('footer', 'dqw-foot');
    const go = node('button', 'dqw-btn dqw-accept', '수락 · 연계 퀘스트 보기');
    go.type = 'button';
    go.onclick = () => { closeQuest(); const tab = all(scene, '[role="tab"]')[2]; if (tab) tab.click(); };
    const close = node('button', 'dqw-btn dqw-close', '닫기');
    close.type = 'button';
    close.onclick = () => { closeQuest(); accept.focus({preventScroll: true}); };
    foot.append(go, close);
    const credit = node('small', 'dqw-credit', '장면 사진 © SQUARE ENIX');
    // 퀘스트 목적 (기존 연계 퀘스트 제목 재사용): 챠이챠 = 2화, 칼라 = 1화 첫 의뢰
    const goalSrc = [[1, '2화 의뢰'], [0, '1화 의뢰']][i];
    const goalPanel = goalSrc && all(route, '[data-panel="quest"]')[goalSrc[0]];
    const goalTitle = goalPanel && one(goalPanel, '.travel-entry h3');
    const goal = node('div', 'dqw-goal');
    if (goalTitle) goal.append(node('span', 'dqw-goal-label', '목적 · ' + goalSrc[1]), node('strong', '', goalTitle.textContent));
    // 왜 (사용자 기준 2026-12-14: 무엇만큼 왜가 중요): 경험 분석의 발견 쪽지와 연결
    const slipEl = all(analysis, '.observation-slip')[i];
    const why = one(stage, '.dqw-why');
    if (slipEl && why) {
      why.replaceChildren(node('span', 'dqw-why-label', '왜 · ' + (one(slipEl, '.eyebrow')?.textContent || '')), node('b', '', one(slipEl, 'h3').textContent), node('i', '', '분석 보기 ›'));
      why.onclick = () => { one(scene, '[data-record-tab="0"]').click(); setTimeout(() => { slipEl.scrollIntoView({block: 'center', behavior: 'smooth'}); slipEl.click(); }, 80); };
    }
    win.replaceChildren(head, ...(goal.firstChild ? [goal] : []), ...(shot.firstChild ? [shot] : []), intro, todo, ...(note ? [node('small', 'dqw-note', note.textContent)] : []), foot, credit);
    win.style.cssText = '';
    win.hidden = false; openIndex = i;
    const journalMode = stage.classList.contains('dawn-journal');
    if (journalMode && !compactQuest.matches) stage.append(win);
    else if (journalMode) { stage.after(win); win.classList.add('dqw-flow'); }
    else if (narrowQuest.matches) stage.after(win);
    else if (compactQuest.matches) {
      stage.after(win);
      const box = win.offsetParent || stage.parentElement;
      const inset = stage.offsetWidth * .03;
      const jr = journalMode && one(stage, '.dqj');
      win.style.top = (stage.offsetTop + (jr ? jr.offsetTop + jr.offsetHeight + 36 : 8)) + 'px';
      win.style.setProperty('width', Math.round(stage.offsetWidth * (journalMode ? .76 : .8)) + 'px', 'important');
      if (i === 0 || journalMode) win.style.right = (box.clientWidth - stage.offsetLeft - stage.offsetWidth + inset) + 'px';
      else win.style.left = (stage.offsetLeft + inset) + 'px';
    } else stage.append(win);
    stage.classList.add('quest-open');
    stage.classList.toggle('quest-open-l', i === 1);
    stage.classList.toggle('quest-open-r', i === 0);
    accept.setAttribute('aria-expanded', 'true');
    if (!stage.classList.contains('dawn-journal')) go.focus({preventScroll: true});
  }
  cutouts.forEach((cutout, i) => {
    const mark = node('button', `dawn-qmark dawn-qmark-${i ? 'r' : 'l'}`);
    mark.type = 'button';
    mark.innerHTML = qmarkSvg;
    mark.setAttribute('aria-label', one(panels[i], '.npc-name').textContent + ' 의뢰 보기');
    mark.onclick = event => { event.stopPropagation(); openIndex === i ? closeQuest() : openQuest(i); };
    stage.append(mark);
    // 사용자가 직접 누른 클릭만 의뢰 창을 바꿈 (프로그램 클릭끼리 서로 다시 여는 순환 방지, 2026-12-14)
    cutout.addEventListener('click', event => { if (event.isTrusted && openIndex >= 0 && openIndex !== i) setTimeout(() => openQuest(i)); });
  });
  win.addEventListener('keydown', event => { if (event.key === 'Escape') { closeQuest(); accept.focus({preventScroll: true}); } });
  accept.setAttribute('role', 'button');
  accept.setAttribute('aria-expanded', 'false');
  accept.textContent = '의뢰 받기 ›';
  accept.addEventListener('click', event => {
    event.preventDefault();
    if (openIndex >= 0) { closeQuest(); return; }
    const active = cutouts.findIndex(c => c.classList.contains('active'));
    openQuest(active < 0 ? 0 : active);
  });
  // 인물 설계 재구성 (사용자 결정 2026-12-14: 시안 A 무대 + B 퀘스트 일지 조합)
  // 왼쪽 퀘스트 일지(의뢰 2건) → 가운데 고른 인물 → 오른쪽 의뢰 창(항상 펼침). 무대 배경은 인물의 장소(연왕궁/시장 거리)
  stage.classList.add('dawn-journal');
  const journal = node('nav', 'dqj');
  journal.setAttribute('aria-label', '퀘스트 일지');
  journal.append(node('b', 'dqj-title', '퀘스트 일지'));
  const entries = panels.map((panel, i) => {
    const entry = node('button', 'dqj-entry');
    entry.type = 'button';
    const ico = node('span', 'dqj-ico'); ico.innerHTML = qmarkSvg;
    const text = node('span', 'dqj-text');
    const plate = one(stage, `.dawn-plate-${i ? 'r' : 'l'} small`);
    text.append(node('b', '', one(panel, '.npc-name').textContent), node('small', '', plate ? plate.textContent : ''));
    entry.append(ico, text);
    entry.onclick = () => showJournal(i);
    journal.append(entry);
    return entry;
  });
  // 순서 (사용자 요청 2026-12-14): 연계 퀘스트 1·2화 순서에 맞춰 칼라를 먼저, 시종장을 다음에 표시
  if (entries[1]) journal.insertBefore(entries[1], entries[0]);
  journal.append(node('small', 'dqj-hint', '의뢰를 골라 인물과 장소 바꾸기'));
  const whyCard = node('button', 'dqw-why'); whyCard.type = 'button'; journal.append(whyCard);
  stage.prepend(journal);
  let showJournal = function (i) {
    stage.classList.toggle('q-0', i === 0);
    stage.classList.toggle('q-1', i === 1);
    entries.forEach((entry, k) => { entry.setAttribute('aria-pressed', String(k === i)); });
    openQuest(i);
  };
  // 게임 대화 연출 (사용자 방향 2026-12-14): 인물 머리 위 말풍선 → 대사 넘김 → 마지막에 봉인 "!" → 의뢰서. 대사는 기획서 원문만 사용
  const routePanels = all(route, '[data-panel="quest"]');
  const episodeNames = all(route, '.choices[data-group="quest"] button').map(x => x.textContent.trim());
  const npcLine = i => { const sp = one(panels[i], '.speech p'); return sp ? sp.textContent : ''; };
  const scripts = [
    [['', npcLine(0)]],
    routePanels.map((panel, k) => [`${k + 1}화 · ${episodeNames[k] || ''}`, one(panel, '.speech p')?.textContent || '']).filter(x => x[1])
  ];
  const say = node('button', 'dqj-say');
  say.type = 'button';
  const sayName = node('b', 'dqj-say-name'), sayEp = node('small', 'dqj-say-ep'), sayLine = node('span', 'dqj-say-line'), sayNext = node('i', 'dqj-say-next');
  say.append(sayName, sayEp, sayLine, sayNext);
  stage.append(say);
  const ledge = node('div', 'dqj-ledge'); ledge.setAttribute('aria-hidden', 'true'); stage.append(ledge);
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let who = 0, step = 0, typing = 0;
  function speak() {
    const lines = scripts[who] || [];
    const [ep, raw] = lines[step] || ["", ""]; const text = raw.replace(/^[“"]+|[”"]+$/g, "");
    sayName.textContent = one(panels[who], '.npc-name').textContent;
    sayEp.textContent = ep; sayEp.hidden = !ep;
    const last = step >= lines.length - 1;
    say.classList.toggle('is-last', last);
    sayNext.textContent = last ? '!' : '▼';
    say.setAttribute('aria-label', `${sayName.textContent}의 대사: ${text}. ${last ? '의뢰서 보기' : '다음 대사'}`);
    clearInterval(typing);
    if (calm.matches) sayLine.textContent = `“${text}”`;
    else { let n = 0; sayLine.textContent = '“'; typing = setInterval(() => { n += 1; sayLine.textContent = `“${text.slice(0, n)}${n >= text.length ? '”' : ''}`; if (n >= text.length) clearInterval(typing); }, 38); }
    if (last) { win.classList.remove('dqw-ping'); void win.offsetWidth; win.classList.add('dqw-ping'); }
  }
  say.onclick = () => {
    const lines = scripts[who] || [];
    if (step < lines.length - 1) { step += 1; speak(); }
    else { const go = one(win, '.dqw-accept'); win.classList.remove('dqw-ping'); void win.offsetWidth; win.classList.add('dqw-ping'); if (compactQuest.matches) win.scrollIntoView({behavior: calm.matches ? 'auto' : 'smooth', block: 'nearest'}); go && go.focus({preventScroll: true}); }
  };
  const baseShow = showJournal;
  showJournal = i => {
    baseShow(i);
    who = i; step = 0; speak();
    const cut = cutouts[i];
    if (cut && !calm.matches) { cut.classList.remove('dqj-pop'); void cut.offsetWidth; cut.classList.add('dqj-pop'); }
  };
  entries.forEach((entry, i) => { entry.onclick = () => showJournal(i); });
  showJournal(cutouts.length > 1 ? 1 : 0);
  // 01 NPC 카드 재구성 (사용자 문구 2026-12-14): 보완법 → 역할 한 줄 → 신규 NPC·이름·특징
  const npcTraits = ['건국왕의 오른팔이자 왕궁 실무자', '도시의 주민 · 소문으로 들은 모험가에게 먼저 다가감'];
  const npcRoles = ['세계의 규칙을 이해시키는 인물', '플레이어와 세계를 연결하는 인물'];
  all(analysis, '.npc-ticket').forEach((ticket, i) => {
    const box = one(ticket, ':scope > div');
    const name = one(box, 'h3').textContent;
    const fix = node('div', 'npc-fix');
    fix.append(node('span', 'npc-fix-label', '보완법'), node('strong', 'npc-fix-role', npcRoles[i]));
    const who = node('div', 'npc-who');
    who.append(node('span', 'eyebrow', '신규 NPC'), node('b', 'npc-who-name', name), node('small', 'npc-who-trait', npcTraits[i]));
    box.replaceChildren(fix, who);
  });
  // 01 조사 일지: 쪽지를 누르면 연결된 NPC 카드 강조
  all(analysis, '.analysis-link').forEach(link => {
    const slip = one(link, '.observation-slip');
    const ticket = one(link, '.npc-ticket');
    slip.tabIndex = 0;
    slip.setAttribute('role', 'button');
    slip.setAttribute('aria-label', one(slip, 'h3').textContent + ' · 대응 인물 보기');
    const flash = () => { all(analysis, '.analysis-link').forEach(item => item.classList.toggle('is-linked', item === link)); ticket.classList.remove('bp-ink'); void ticket.offsetWidth; ticket.classList.add('bp-ink'); };
    slip.addEventListener('click', flash);
    slip.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); flash(); } });
  });
  const people = selection(npc, 'npc', index => legacy[index].dispatchEvent(new Event('click')));
  legacy.forEach((control, index) => control.addEventListener('click', event => { if (event.isTrusted) people.select(index); }));
  // 첫 화면은 칼라 (사용자 요청 2026-12-14). 기존 선택 초기화(시종장)를 덮어씀
  // 인물 컷아웃의 지연 열기(setTimeout)가 끝난 뒤 칼라로 맞춤
  if (cutouts.length > 1) setTimeout(() => showJournal(1));
  all(analysis, '[data-command^="npc-"]').forEach(control => {
    control.onclick = () => {
      one(scene, '[data-record-tab="1"]').click();
      people.select(Number(control.dataset.command.split('-')[1]));
      showJournal(Number(control.dataset.command.split('-')[1]));
      one(scene, '[data-record-tab="1"]').focus({preventScroll: true});
    };
  });
  const path = one(quest, '#questpath');
  path.classList.add('dawn-road');
  one(route, '.record-content').prepend(path);
  holder.append(one(quest, '.questdetail'));
  all(route, '[data-panel="quest"]').forEach(panel => {
    const slot = node('div', 'dawn-quest-extra');
    one(panel, '.travel-entry > div:first-child').append(slot);
  });
  const stops = all(route, '.route-stop');
  let syncing = false;
  const quests = selection(route, 'quest', index => {
    stops.forEach((stop, i) => stop.classList.toggle('current', i === index));
    syncing = true;
    path.children[index].dispatchEvent(new Event('click'));
    syncing = false;
    const panel = all(route, '[data-panel="quest"]').find(item => Number(item.dataset.index) === index);
    const slot = panel && one(panel, '.dawn-quest-extra');
    const body = one(scene.ownerDocument, '#quest-body');
    if (slot && body && !slot.childElementCount) {
      const desc = one(body, ':scope > p');
      const flow = one(body, '.designflow');
      if (desc) slot.append(node('p', 'dawn-quest-desc', desc.textContent));
      if (flow) slot.append(flow.cloneNode(true));
    }
  });
  // 세로 여정 일지 (사용자 결정 2026-12-14): 세 만남을 위에서 아래로 한 길에 모두 표시
  route.classList.add('dawn-journey');
  const labels = [...path.querySelectorAll('.questpoint')].map(p => [one(p, 'b')?.textContent || '', one(p, 'em, small')?.textContent || '']);
  const flowSteps = ['본편 해금', '인접 동선', '상호작용'];
  const questBeats = [
    {type: '물건 찾기형 동행', steps: [['탐색', '현장에서 발견', '가면을 쓴 칼라', '정박 선착장에서 첫 만남'], ['동행·대화', '함께 찾는 물건', '잃어버린 안경', '동행하며 접근 이유를 들음'], ['관계', '마지막에 남는 관계', '툴라이올라의 첫 인연', '다시 찾아와 달라는 인사']]},
    {type: '왕궁 방문형 동행', steps: [['탐색', '정원에서 재회', '칼라의 본모습', '챙 넓은 모자와 안경'], ['동행·대화', '왕궁에서 넘겨받는 안내', '챠이챠의 손님맞이', '분주한 왕궁의 속사정'], ['관계', '마지막에 남는 관계', '왕궁이 환영하는 손님', '우크라마트와의 접견']]},
    {type: '도시순회형 동행', steps: [['탐색', '현장에서 확인', '수복 지점 약 세 곳', '도시와 주민의 회복'], ['동행·대화', '짧게 듣는 회고', '챠이챠의 기억', '굴루쟈쟈와 조라쟈'], ['관계', '마지막에 남는 감정', '칼라의 감사', '앞으로 살아갈 도시']]}
  ];
  all(route, '[data-panel="quest"]').forEach(panel => {
    const i = Number(panel.dataset.index);
    const entry = one(panel, '.travel-entry');
    if (!entry) return;
    const post = node('div', 'dj-post');
    post.append(node('span', 'dj-no', String(i + 1).padStart(2, '0')), node('b', '', labels[i]?.[0] || ''), node('small', '', labels[i]?.[1] || ''));
    panel.prepend(post);
    // 회차별 순서 (기획서 26~28쪽 원문): 탐색 → 동행·대화 → 관계
    const beat = questBeats[i];
    if (beat) {
      const box = node('div', 'dj-beats');
      box.append(node('span', 'dj-type', beat.type));
      const ol = node('ol', 'dj-beat-list');
      beat.steps.forEach(([kind, cue, title, sub]) => {
        const li = node('li', 'dj-beat');
        li.dataset.kind = kind;
        li.append(node('span', 'dj-beat-kind', kind), node('small', 'dj-beat-cue', cue), node('b', '', title), node('small', 'dj-beat-sub', sub));
        ol.append(li);
      });
      box.append(ol, node('small', 'dj-beat-src', `기획서 ${26 + i}쪽 순서`));
      entry.after(box);
    }
    if (i < 2) { const way = node('div', 'dj-way'); way.append(node('span', '', flowSteps.join(' → ') + ' → 다음 만남')); panel.append(way); }
    else panel.append(node('div', 'dj-stamp', '관계 완성'));
    const extra = one(panel, '.dawn-quest-extra');
    if (extra) {
      const more = node('details', 'dj-more'); more.append(node('summary', '', '자세히'));
      extra.replaceWith(more); more.append(extra);
    }
  });
  quests.select = (orig => index => orig(index))(quests.select);
  const guide = node('nav', 'dj-guide'); guide.setAttribute('aria-label', '세 만남 바로 가기');
  all(route, '[data-panel="quest"]').forEach(panel => {
    const i = Number(panel.dataset.index);
    const b = node('button', '', String(i + 1).padStart(2, '0') + ' ' + (labels[i]?.[0] || ''));
    b.type = 'button';
    b.onclick = () => { const box = panel.closest('.record-content'); if (box && box.scrollHeight > box.clientHeight) box.scrollTo({top: panel.offsetTop - box.offsetTop - 6, behavior: 'smooth'}); else panel.scrollIntoView({behavior: 'smooth', block: 'start'}); };
    guide.append(b);
  });
  const firstQuest = one(route, '[data-panel="quest"]');
  if (firstQuest) firstQuest.before(guide);
  all(route, '[data-panel="quest"]').forEach(panel => { panel.hidden = false; new MutationObserver(() => { if (panel.hidden) panel.hidden = false; }).observe(panel, {attributes: true, attributeFilter: ['hidden']}); });
  path.addEventListener('click', event => {
    const point = event.target.closest('.questpoint');
    if (point && !syncing) quests.select([...path.children].indexOf(point));
  });
}

function configureDungeon(scene, [routine, story, cases], links) {
  // 기획 원안 버튼은 노출하지 않음 (사용자 결정 2026-12-14). 원안 파일·경로는 보존.
  materials(links, [[one(scene, '[data-pdf="dungeon"]'), '제안서 PDF']]);
  const proposal = one(links, '[data-pdf="dungeon"]');
  proposal.classList.add('bp-doc-hero');
  proposal.replaceChildren(node('span', 'bp-doc-hero-kicker', '최종 제안서'), node('b', '', '제안서 원본 보기'), node('small', '', 'PDF'), node('i', '', '↗'));
  proposal.setAttribute('aria-label', '던전밥 제안서 원본 PDF 보기');
  links.classList.add('bp-doc-hero-wrap');
  const hud = node('div', 'record-native-hud');
  hud.append(one(scene, '.game-hud'), one(scene, '#loop-caption'));
  const steps = all(scene, '[data-loop]');
  selection(routine, 'loop', (index, panel) => {
    panel.replaceChildren(hud);
    steps[index].dispatchEvent(new Event('click'));
  });
  one(story, '.record-content').append(one(scene, '.system-duo'));
  appendOriginal(story, '원안과 시각 자료 출처', one(scene, '.docbar small'), one(scene, '.dungeon-right .scope'));
  const reset = mountSeal(one(cases, '.inline-seal'));
  selection(cases, 'case', reset);
  for (const strip of all(cases, '.case-triptych')) {
    const cards = [...strip.children];
    cards.forEach(card => {
      const control = button('기록 선택');
      control.setAttribute('aria-pressed', 'false');
      control.onclick = () => cards.forEach(item => {
        item.classList.toggle('record-case-selected', item === card);
        one(item, 'button')?.setAttribute('aria-pressed', String(item === card));
      });
      card.append(control);
    });
  }
  return reset;
}

window.addEventListener('DOMContentLoaded', () => {
  for (const [index, configure] of [configureWho, configureCats, configureDawn, configureDungeon].entries()) {
    mount(works[index], configure);
  }
});
