const find = (selector, parent = document) => parent.querySelector(selector);
const narrow = matchMedia('(max-width:800px)');

function make(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

const mapSub = find('#map .map-sub');
const quick = make('a', '대표작 바로 보기 →', 'refine-quick');
quick.href = '#works';
find('#map .r-works').append(quick);
const mapHint = mapSub.querySelector('span');
if (mapHint) {
  const defaultHint = mapHint.textContent;
  mapHint.classList.add('refine-map-preview');
  find('#map .start').before(mapHint);
  document.querySelectorAll('#map .atlas a').forEach(link => {
    const label = link.getAttribute('aria-label') || link.textContent.trim();
    const preview = () => { mapHint.textContent = label; };
    const reset = () => { mapHint.textContent = defaultHint; };
    link.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') preview(); });
    link.addEventListener('pointerleave', reset);
    link.addEventListener('focus', preview);
    link.addEventListener('blur', reset);
  });
}

const records = [
  ['여섯 조사 공간의 단서 공개 설계', '#who-design'],
  ['발각 후 도주 어려움 → 회피 기능·조작 개선', '#cats-play'],
  ['신규 NPC 2종과 연계 퀘스트 3편', '#dawn-quests'],
  ['생존 루틴과 서사적 보상의 연결', '#dungeon']
];
const works = find('#works');
const summaries = [...works.querySelectorAll('.work-summary')];
const note = find('.hub-note', works);
const slot = document.createComment('대표작 근거');
find('.hub-groups', works).after(slot);
slot.after(note);
const evidenceTitle = make('strong');
const evidenceCopy = make('span');
const evidenceLink = make('a', '사례 보기 →', 'refine-secondary');
const noteText = make('div');
noteText.append(evidenceTitle, evidenceCopy);
note.removeAttribute('aria-live');
note.replaceChildren(noteText, evidenceLink);

const sheet = make('dialog', '', 'refine-dialog');
const sheetTitle = make('h2', '대표작의 기획 근거');
sheetTitle.id = 'refine-evidence-title';
sheet.setAttribute('aria-labelledby', sheetTitle.id);
const close = make('button', '닫기 ×', 'refine-secondary');
close.type = 'button';
sheet.append(sheetTitle, close);
document.body.append(sheet);

let pinned = 0;
let opener = null;
const titleButtons = summaries.map(summary => {
  const heading = find('h2', summary);
  const name = heading.textContent.trim();
  const button = make('button', '', 'refine-work-title');
  button.type = 'button';
  button.dataset.name = name;
  button.setAttribute('aria-label', name + ' 기획 근거 보기');
  const marker = make('span', '⌄');
  marker.setAttribute('aria-hidden', 'true');
  button.append(name, marker);
  heading.replaceChildren(button);
  return button;
});

function showEvidence(index) {
  const [copy, target] = records[index];
  evidenceTitle.textContent = titleButtons[index].dataset.name;
  evidenceCopy.textContent = copy;
  evidenceLink.href = target;
  titleButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
}
summaries.forEach((summary, index) => {
  const button = titleButtons[index];
  summary.addEventListener('pointerenter', event => {
    if (!narrow.matches && event.pointerType === 'mouse') showEvidence(index);
  });
  summary.addEventListener('pointerleave', () => { if (!sheet.open) showEvidence(pinned); });
  summary.addEventListener('focusin', () => { if (!narrow.matches) showEvidence(index); });
  summary.addEventListener('focusout', event => {
    if (!summary.contains(event.relatedTarget) && !sheet.open) showEvidence(pinned);
  });
  button.addEventListener('click', () => {
    pinned = index;
    showEvidence(index);
    if (narrow.matches) {
      opener = button;
      sheet.append(note);
      sheet.showModal();
      close.focus();
    }
  });
});
let followingEvidence = false;
close.addEventListener('click', () => sheet.close());
sheet.addEventListener('close', () => {
  slot.after(note);
  if (!followingEvidence) opener?.focus({preventScroll:true});
  followingEvidence = false;
  opener = null;
});
evidenceLink.addEventListener('click', () => {
  if (sheet.open) {
    followingEvidence = true;
    sheet.close();
  }
});
window.addEventListener('popstate', () => { if (sheet.open) sheet.close(); });
narrow.addEventListener('change', () => { if (sheet.open) sheet.close(); });
showEvidence(0);

const mobileClaims = [
  ['#who .right-copy .claim', '#who .who-head'],
  ['#cats .catsclaim h2', '#cats .head'],
  ['#cats-play .cat-grid h2', '#cats-play .scene-head']
];
for (const [selector, destination] of mobileClaims) {
  const claim = find(selector);
  if (!claim) continue;
  const origin = document.createComment('핵심 문구 원위치');
  claim.before(origin);
  claim.classList.add('refine-claim');
  const position = () => narrow.matches ? find(destination).after(claim) : origin.after(claim);
  narrow.addEventListener('change', position);
  position();
}

const bot = find('#bot');
const botLayout = find('.bot-layout', bot);
const botCopy = find('.bot-copy', bot);
const accounts = find('.account-options', bot);
const botClaim = find(':scope > p', botCopy);
botClaim.classList.add('refine-bot-claim');
botLayout.before(botClaim, accounts);
const botStage = find('.bot-stage', bot);
const panes = [find('.chat', bot), find('.feed', bot), botCopy];
const controls = make('div', '', 'refine-bot-views');
controls.setAttribute('role', 'group');
controls.setAttribute('aria-label', '기록 표시 방식');
const options = ['대화 기록','SNS 기록','기획 근거'].map((label, index) => {
  const button = make('button', label, 'refine-secondary');
  button.type = 'button';
  button.addEventListener('click', () => showBotView(index));
  controls.append(button);
  return button;
});
function showBotView(index) {
  options.forEach((button, i) => {
    button.setAttribute('aria-pressed', String(i === index));
    panes[i].classList.toggle('refine-bot-inactive', i !== index);
    if (i === index) panes[i].scrollTop = 0;
  });
  botStage.dataset.view = String(index);
}
botStage.before(controls);
showBotView(0);

const endingButtons = [...document.querySelectorAll('#who-design [data-ending]')];
for (const button of endingButtons) {
  button.addEventListener('click', () => {
    for (const control of endingButtons) {
      const selected = control === button;
      control.setAttribute('aria-pressed', String(selected));
      find('[data-ending-copy="' + control.dataset.ending + '"]').hidden = !selected;
    }
  });
}
const relationship = find('#story .relationship');
const diagram = find('svg', relationship);
const originalEdge = find('path', diagram);
originalEdge.remove();
const svgNs = 'http://www.w3.org/2000/svg';
for (const [index, from, to] of [[0,'240 34','72 140'],[1,'72 140','408 140'],[2,'408 140','240 34']]) {
  const edge = document.createElementNS(svgNs, 'path');
  edge.setAttribute('d', 'M' + from + ' L' + to);
  edge.setAttribute('class', 'refine-edge edge-' + index);
  diagram.prepend(edge);
}

for (const dots of document.querySelectorAll('#player-social .party .dots')) {
  dots.replaceChildren(...Array.from({length:8}, () => make('i')));
  dots.setAttribute('aria-hidden', 'true');
}

const raid = find('#player-social .raid-area');
const raidNote = find('#raid-note', raid);
const defaultRaidNote = raidNote.textContent;
const raidTopics = [
  '일정 예외를 조율했습니다.',
  '직업·포지션을 조율했습니다.',
  '공략과 전투 기술을 조율했습니다.',
  'Discord와 카카오톡에서 피드백을 받았습니다.'
];
const partyButtons = [...raid.querySelectorAll('[data-party]')];
const raidTags = [...raid.querySelector('.tags').children];
const raidButtons = raidTags.map((tag, index) => {
  const button = make('button', tag.textContent, 'refine-secondary');
  button.type = 'button';
  button.setAttribute('aria-pressed', 'false');
  button.addEventListener('click', () => {
    const selected = button.getAttribute('aria-pressed') !== 'true';
    for (const control of [...partyButtons, ...raidButtons]) {
      control.setAttribute('aria-pressed', String(selected && control === button));
      control.classList.toggle('active', selected && control === button);
    }
    raidNote.textContent = selected ? raidTopics[index] : defaultRaidNote;
  });
  tag.replaceWith(button);
  return button;
});
partyButtons.forEach(button => button.addEventListener('click', () => {
  raidButtons.forEach(control => control.setAttribute('aria-pressed', 'false'));
}));

const identityMain = find('#identity .identity-main');
const identityNav = find('.identity-nav', identityMain);
const identityContent = find('.identity-content', identityMain);
function orderIdentity() {
  if (narrow.matches) identityContent.after(identityNav);
  else identityContent.before(identityNav);
}
narrow.addEventListener('change', orderIdentity);
orderIdentity();


// Switch the displayed groups without changing the original exhibit links.
function addExhibitSwitch(host, labels, groups, name) {
  const controls = make('div', '', 'exhibit-switch');
  controls.setAttribute('role', 'group');
  controls.setAttribute('aria-label', name);
  const buttons = labels.map(label => make('button', label));
  function select(index) {
    groups.forEach((nodes, group) => {
      buttons[group].setAttribute('aria-pressed', String(index === group));
      nodes.forEach(node => node.classList.toggle('exhibit-inactive', index !== group));
    });
  }
  buttons.forEach((button, index) => {
    button.type = 'button';
    button.addEventListener('click', () => select(index));
    controls.append(button);
  });
  host.after(controls);
  select(0);
  return select;
}

addExhibitSwitch(find('#works .scene-head'), ['대표작 (4)', '추가 기획 제안 (2)'], [
  [find('#works .hub-groups'), note],
  [find('#works .archive-label'), find('#works .supp-grid')],
], '대표작과 추가 기획 제안');

addExhibitSwitch(find('#dungeon .scene-head'), ['생존 루틴', '서사와 공략 수첩'], [
  [find('#dungeon .dungeon-left')],
  [find('#dungeon .dungeon-right')],
], '던전밥 전시 보기');

function addTeamSwitch(scene, labels, panels) {
  const section = find('#' + scene);
  section.classList.add('team-handoff');
  return addExhibitSwitch(find(':scope > :is(.who-head,.head,.scene-head)', section), labels,
    panels.map(selectors => selectors.map(selector => find(selector, section)).filter(Boolean)), labels.join(' · '));
}

addTeamSwitch('who', ['감정선·시연', '기획 설계', '제작 여정'], [
  ['.who-grid > .vn'], ['.who-grid > .right-copy'], [':scope > .fold'],
]);
const selectWhoDesign = addTeamSwitch('who-design', ['조사 공간', '설계 기록'], [
  ['.clue-grid > :first-child'], ['.clue-grid > :last-child'],
]);
find('#inspect-photo').addEventListener('click', () => {
  if (narrow.matches) {
    selectWhoDesign(1);
    find('#who-design .exhibit-switch [aria-pressed=true]').focus({preventScroll:true});
  }
});
addTeamSwitch('cats', ['게임 전시', '콘셉트 비교', '제작 여정'], [
  ['.catslayout > :first-child'], ['.catslayout > .catsclaim'], [':scope > .timeline'],
]);
addTeamSwitch('cats-play', ['게임 모드', '테스트·개선', '개인 기여'], [
  ['.cat-grid > :first-child'],
  ['.cat-evidence > .kicker', '.cat-evidence > h2', '.experience-steps', '.evidence-note', '.improvements'],
  ['.contrib-title', '.contrib-grid', '.cat-evidence > .team-line', '.cat-evidence > .caption'],
]);

// Keep existing listeners on the exhibit nodes while changing their layout.
const atlas = find('#map .atlas');
const atlasStage = make('div', '', 'atlas-stage');
atlas.before(atlasStage);
atlasStage.append(atlas);
const mapStart = find('#map .start');
const mapFooter = make('div', '', 'map-footer');
mapStart.after(mapFooter);
mapFooter.append(...[mapHint, mapStart].filter(Boolean));

for (const section of document.querySelectorAll('#main > section[data-v44]')) {
  section.classList.add('polish-stage');
}
for (const cover of works.querySelectorAll('.work-card > a, .work-pair > article > a, a.work-cover, a.cover-btn')) {
  const label = cover.querySelector('.polish-cover-action') ?? make('span', '전시 보기 ↗', 'polish-cover-action');
  label.setAttribute('aria-hidden', 'true');
  if (!label.parentNode) cover.append(label);
}
for (const button of titleButtons) button.lastElementChild.textContent = '근거 ⌄';

function addRecordTabs(id, hostSelector, labels, selectors, allWidths = false) {
  const section = find('#' + id);
  const host = find(hostSelector, section);
  const panels = selectors.map(selector => find(selector, section));
  const switcher = make('div', '', 'polish-tabs');
  if (allWidths) switcher.classList.add('archive-tabs');
  switcher.setAttribute('role', 'group');
  switcher.setAttribute('aria-label', labels.join(' · '));
  const tabs = labels.map((label, index) => {
    const button = make('button', label);
    button.type = 'button';
    button.addEventListener('click', () => select(index));
    switcher.append(button);
    return button;
  });
  function select(index) {
    for (let i = 0; i < tabs.length; i++) {
      const selected = index === i;
      tabs[i].setAttribute('aria-pressed', String(selected));
      panels[i].dataset.polishPane = id;
      panels[i].dataset.polishActive = String(selected);
    }
    panels[index].scrollTop = 0;
    if (host.contains(panels[index])) host.scrollTop = 0;
  }
  host.before(switcher);
  select(0);
}

addRecordTabs('tarot', '.tarot-layout', ['일곱 가지 시점', '카드 해석'], ['.tarot-left', '.reading-table']);
addRecordTabs('story', '.story-layout', ['캐릭터·관계', '사건과 설계'], ['.cast-stage', '.story-copy']);
addRecordTabs('professional', '.work-grid', ['프로젝트 7종', '대표 업무 사례'], ['.project-sheet', '.work-case']);
addRecordTabs('player', '.game-grid', ['게임 분석', 'MMORPG 경험'], ['.analysis-area', '.mmo']);
addRecordTabs('player-social', '.social-grid', ['레이드 운영', 'TRPG'], ['.raid-area', '.trpg-area']);
addRecordTabs('archive', '.library', ['대표작', '추가 제안', '창작 노트', '경험·지원'], [
  '.featured', '.shelf-middle > :first-child', '.shelf-middle > :last-child', '.shelf-bottom'
], true);

const designScene = find('#who-design');
const designDocs = find('.docs', designScene);
const designGrid = find('.clue-grid', designScene);
designGrid.after(designDocs);
