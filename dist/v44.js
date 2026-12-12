const identity = document.querySelector('.v44-identity');
const philosophy = document.querySelector('.v44-philosophy');
const {identity: profile, essays} = JSON.parse(document.querySelector('#v44-data').textContent);
const reduced = matchMedia('(prefers-reduced-motion:reduce)');
const skillLinks = [
  [['황금의 유산','#dawn'],['창작 캐릭터','#story']],
  [['Who Am I','#who-design'],['던전밥','#dungeon']],
  [['야옹이는 못말려!','#cats'],['실무 경험','#professional']]
];
identity.querySelectorAll('.skill-row').forEach((row, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'skill-detail-trigger';
  button.dataset.info = 'skill-' + index;
  button.textContent = '›';
  button.setAttribute('aria-label', row.querySelector('b')?.textContent + ' 근거 보기');
  row.append(button);
});
const triggers = [...identity.querySelectorAll('[data-info]')];
const paper = identity.querySelector('.identity-paper');
const overview = identity.querySelector('.skill-overview');
const stand = paper.parentElement;
const paperBody = paper.querySelector('.paper-body');
const paperTitle = paper.querySelector('h3');
const cards = [...philosophy.querySelectorAll('.thought')];
const reader = philosophy.querySelector('.reader');
const readerBody = reader.querySelector('.reader-body');
const essayLinks = [...philosophy.querySelectorAll('[data-v44-essay]')];
const essaySteps = [...reader.querySelectorAll('[data-essay-step]')];

let infoKey = null, infoPin = false, infoTrigger = null;
let example = null, examplePin = false;
let essayIndex = 0, returnFocus = null, returnScroll = 0;

function restoreFocus(node) {
  node?.focus({preventScroll:true});
}

const flat = [
  {opacity:1, transform:'perspective(1000px) rotateX(0) translateY(0)'},
  {opacity:0, transform:'perspective(1000px) rotateX(-18deg) translateY(-6px)'}
];

const folds = new WeakMap();
function fold(node, open, finish = () => {}, instant = false) {
  const revision = (folds.get(node) ?? 0) + 1;
  folds.set(node,revision);
  node.getAnimations().forEach(animation => animation.cancel());
  node.setAttribute('aria-hidden', String(!open));
  node.inert = !open;
  if (open) node.hidden = false;
  function settle() {
    if (folds.get(node) !== revision) return;
    if (!open) node.hidden = true;
    finish();
  }
  if (reduced.matches || instant) { settle(); return; }
  node.animate(open ? [...flat].reverse() : flat, {
    duration:open ? 260 : 200, easing:'ease-out', fill:'none'
  }).finished.then(settle).catch(() => {});
}

function openInfo(trigger, pin = false) {
  const key = trigger.dataset.info;
  if (key === infoKey && (pin ? infoPin : true)) {
    if (pin) closeInfo(true);
    return;
  }
  const sameInfo = key === infoKey;
  infoKey = key;
  infoPin = pin;
  infoTrigger = trigger;
  const skill = key.startsWith('skill-') ? Number(key.slice(6)) : null;
  const [title, details] = skill === null
    ? profile[key]
    : [['세계관과 인물','이야기와 경험','구현과 협업'][skill], profile.skills[1].slice(2 * skill, 2 * skill + 2)];
  paperTitle.textContent = title;
  paperBody.dataset.type = key;
  paperBody.replaceChildren(...details.map(([heading, summary]) => {
    const detail = document.createElement('div');
    const label = document.createElement('b');
    const copy = document.createElement('p');
    detail.className = 'detail';
    label.textContent = heading;
    copy.textContent = summary;
    detail.append(label, copy);
    return detail;
  }));
  if (skill !== null) {
    const links = document.createElement('div');
    links.className = 'paper-links';
    for (const [label, href] of skillLinks[skill]) {
      const link = document.createElement('a');
      link.className = 'v44-case-link';
      link.href = href;
      link.textContent = label;
      links.append(link);
    }
    paperBody.append(links);
  }
  if (key === 'career') {
    const relevant = document.createElement('a');
    relevant.className = 'v44-case-link';
    relevant.href = '#professional';
    relevant.textContent = '실무와 개발 협업';
    paperBody.firstElementChild.append(relevant);
  }
  const compact = innerWidth <= 900 || matchMedia('(orientation:portrait)').matches;
  if (compact) {
    const anchor = trigger.classList.contains('metric') ? trigger.closest('.metrics') : trigger.closest('.skill-overview') || trigger;
    anchor.after(paper);
    overview.style.visibility = '';
  } else {
    stand.append(paper);
    overview.style.visibility = 'hidden';
  }
  triggers.forEach(item => item.setAttribute('aria-expanded', String(item.dataset.info === key)));
  if (!sameInfo || paper.hidden) fold(paper, true);
  if (compact && pin) paper.scrollIntoView({block:'nearest',behavior:'instant'});
}

function closeInfo(restore = false, instant = false) {
  if (!infoKey) return;
  const trigger = infoTrigger;
  infoPin = false;
  infoKey = null;
  infoTrigger = null;
  triggers.forEach(item => item.setAttribute('aria-expanded','false'));
  overview.style.visibility = '';
  if (restore) restoreFocus(trigger);
  fold(paper,false,() => {
    if (!restore || !trigger || innerWidth > 900) return;
    trigger.scrollIntoView({block:'nearest',behavior:'instant'});
  },instant);
}

paper.id = 'v44-identity-paper';
for (const trigger of triggers) {
  trigger.setAttribute('aria-expanded','false');
  trigger.setAttribute('aria-controls',paper.id);
  trigger.addEventListener('click',() => openInfo(trigger,true));
}
paper.querySelector('.close-info').addEventListener('click',() => closeInfo(true));

const thoughtSelector = document.createElement('div');
thoughtSelector.className = 'exhibit-switch thought-selector';
thoughtSelector.hidden = true;
thoughtSelector.setAttribute('role', 'group');
thoughtSelector.setAttribute('aria-label', '기획 관점 사례 선택');
const thoughtButtons = cards.map(card => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = card.querySelector('.thought-media').getAttribute('aria-label').replace(/ 사례 펼치기$/, '');
  button.addEventListener('click', () => openExample(card, true));
  thoughtSelector.append(button);
  return button;
});
philosophy.querySelector('.thoughts').before(thoughtSelector);

function closeExample(restore = false, instant = false) {
  if (!example) return;
  const media = example.querySelector('.thought-media');
  const note = example.querySelector('.thought-reveal');
  example.classList.remove('thought-selected');
  philosophy.classList.remove('thought-is-selected');
  thoughtSelector.hidden = true;
  example = null;
  examplePin = false;
  media.setAttribute('aria-expanded','false');
  if (restore) restoreFocus(media);
  fold(note,false,() => {
    if (restore && innerWidth <= 900) media.scrollIntoView({block:'nearest',behavior:'instant'});
  },instant);
}

function openExample(card, pin = false) {
  if (example === card) {
    if (pin && examplePin) closeExample(true);
    else if (pin) examplePin = true;
    return;
  }
  closeExample(false,true);
  example = card;
  examplePin = pin;
  card.classList.add('thought-selected');
  philosophy.classList.add('thought-is-selected');
  thoughtSelector.hidden = false;
  thoughtButtons.forEach((button, index) => {
    button.setAttribute('aria-pressed', String(cards[index] === card));
  });
  card.querySelector('.thought-media').setAttribute('aria-expanded','true');
  fold(card.querySelector('.thought-reveal'),true);
}

for (const [index,card] of cards.entries()) {
  const media = card.querySelector('.thought-media');
  const note = card.querySelector('.thought-reveal');
  note.id = 'v44-note-' + index;
  media.setAttribute('aria-controls',note.id);
  media.addEventListener('click',() => openExample(card,true));
  media.addEventListener('keydown',event => {
    if (!['Enter',' '].includes(event.key)) return;
    event.preventDefault();
    openExample(card,true);
  });
  note.querySelector('.text-close').addEventListener('click',() => closeExample(true));
}

const essayEmphasis = [[1,3],[1,4],[6],[4]];

function displayEssay(index) {
  closeExample(false,true);
  essayIndex = index;
  const essay = essays[index];
  const title = document.createElement('h2');
  title.textContent = essay.title;
  readerBody.replaceChildren(title,...essay.paragraphs.map((paragraph, paragraphIndex) => {
    const node = document.createElement('p');
    node.textContent = paragraph;
    if (essayEmphasis[index].includes(paragraphIndex)) node.classList.add('essay-emphasis');
    return node;
  }));
  if (!reader.open) reader.showModal();
  readerBody.scrollTop = 0;
  reader.querySelector('.reader-bottom span').textContent = `${index + 1} / ${essays.length}`;
  essaySteps.forEach(button => {
    const next = index + Number(button.dataset.essayStep);
    button.disabled = next < 0 || next >= essays.length;
  });
  readerBody.focus({preventScroll:true});
}

reader.addEventListener('close', () => {
  returnFocus?.focus({preventScroll:true});
  window.scrollTo({top:returnScroll,behavior:'instant'});
  returnFocus = null;
});

for (const [index,button] of essayLinks.entries()) button.addEventListener('click',() => {
  returnFocus = button;
  returnScroll = scrollY;
  displayEssay(index);
});
essaySteps.forEach(button => button.addEventListener('click',() => displayEssay(essayIndex + Number(button.dataset.essayStep))));
reader.querySelector('.close-reader').addEventListener('click',() => reader.close());

document.addEventListener('keydown',event => {
  if (event.key !== 'Escape' || event.defaultPrevented) return;
  if (document.querySelector('dialog[open]')) return;
  if (example) closeExample(true);
  else if (infoKey) closeInfo(true);
  else return;
  event.preventDefault();
});

document.addEventListener('portfolio:stage-leave',event => {
  if (event.detail === 'identity' && !infoPin) closeInfo(false,true);
  if (event.detail === 'philosophy' && !examplePin) {
    closeExample(false,true);
  }
});
document.addEventListener('portfolio:opening-route',event => {
  const {key,index} = event.detail;
  if (key === 'identity' && index > 0) {
    const button = triggers.find(trigger => trigger.dataset.info === ['','education','career','skills','tools'][index]);
    if (button) openInfo(button,true);
  }
  if (key === 'philosophy' && index >= 5) {
    const essay = Math.min(index - 5,3);
    essayLinks[essay].click();
  } else if (key === 'philosophy' && index > 0) openExample(cards[index - 1],true);
});
