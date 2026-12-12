import { mountEditorialIdentity } from './editorial-identity.js';

const identity = document.querySelector('.v44-identity');
const philosophy = document.querySelector('.v44-philosophy');
const {identity: profile, essays} = JSON.parse(document.querySelector('#v44-data').textContent);
const reduced = matchMedia('(prefers-reduced-motion:reduce)');
const cards = [...philosophy.querySelectorAll('.thought')];
const reader = philosophy.querySelector('.reader');
const readerBody = reader.querySelector('.reader-body');
const essayLinks = [...philosophy.querySelectorAll('[data-v44-essay]')];
const essaySteps = [...reader.querySelectorAll('[data-essay-step]')];

let example = null, examplePin = false;
let essayIndex = 0, returnFocus = null, returnScroll = 0;
const readerHome = reader.parentElement;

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
  if (reader.parentElement !== readerHome) readerHome.append(reader);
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
  else return;
  event.preventDefault();
});

document.addEventListener('portfolio:stage-leave',event => {
  if (event.detail === 'philosophy' && !examplePin) {
    closeExample(false,true);
  }
});
document.addEventListener('portfolio:opening-route',event => {
  const {key,index} = event.detail;
  if (key === 'philosophy' && index >= 5) {
    const essay = Math.min(index - 5,3);
    essayLinks[essay].click();
  } else if (key === 'philosophy' && index > 0) openExample(cards[index - 1],true);
});

// Initialize after the existing refinement module has completed its DOM adjustments.
window.addEventListener('DOMContentLoaded', () => {
  mountEditorialIdentity(identity, profile, trigger => {
    returnFocus = trigger;
    returnScroll = scrollY;
    identity.append(reader);
    displayEssay(0);
  });
});
