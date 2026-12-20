/* V5.1 additive skin. Retain existing router, IDs, selection and media lifecycle. */
(()=>{
const notes={map:['포트폴리오','세계관, 캐릭터, 퀘스트, 경험을 설계하는 내러티브 기획 포트폴리오'],identity:['핵심 역량','신규 창작부터 세계관 확장까지 플레이어를 설득하는 힘을 갖춘 기획자'],philosophy:['기획 관점','기획자로서의 시야와 철학을 담은 네 가지 이야기'],works:['기획 역량','게임 제작과 개인 콘텐츠 설계'],who:['시나리오 설계','게임의 콘셉트와 진행에 맞춘 스크립트 작성 능력'],'who-design':['정보 공개 설계','단서 발견에서 최종 판단으로'],cats:['콘셉트 설계','캐릭터 설정을 플레이로 연결짓다'],'cats-play':['경험 분석','플레이테스트에서 발견하고 보완'],dawn:['캐릭터 설계','세계를 살아가는 캐릭터로 플레이어에게 현장감을 불어넣다'],'dawn-quests':['퀘스트 설계','세 번의 만남으로 관계 변화를 설계'],dungeon:['IP 해석','원작의 서사를 시스템과 퀘스트로'],tarot:['인물 분석','질문에서 인물의 내면과 서사를 설계'],bot:['캐릭터 설계','하나의 세계에 기반한 다양한 집단과 캐릭터 설계'],story:['인물·사건 설계','캐릭터의 욕망과 관계를 이야기의 분기점과 새 사건으로 잇다'],professional:['실무 기획','요구사항을 기능 명세와 개발 협업으로'],player:['유저 경험 분석','플레이 경험을 기획의 관점으로'],'player-social':['협업·진행','게임에 기반한 여러 경험과 공동 서사 운영'],archive:['자료 보관','기획서 · 원안 · 창작 기록']};
const MEMO_BREAK={map:'세계관, 캐릭터, 퀘스트, 경험을',identity:'신규 창작부터 세계관 확장까지',philosophy:'기획자로서의 시야와 철학을 담은',works:'게임 제작과',who:'게임의 컨셉과 진행에','who-design':'단서 발견에서',cats:'캐릭터 설정을','cats-play':'플레이테스트에서',dawn:'세계를 살아가는 캐릭터로','dawn-quests':'세 번의 만남으로',dungeon:'원작의 서사를',tarot:'질문에서',bot:'하나의 세계에 기반한',story:'캐릭터의 욕망과 관계를',professional:'요구사항을',player:'플레이 경험을','player-social':'게임에 기반한 여러 경험과',archive:'기획서 · 원안 ·'};
document.body.classList.add('book-v51');
for(const [id,[label,copy]] of Object.entries(notes)){
 const page=document.getElementById(id),ribbon=page?.querySelector('.book-ribbon');if(!ribbon||ribbon.parentElement.classList.contains('v51-titleband'))continue;
 const band=document.createElement('div');band.className='v51-titleband';ribbon.before(band);band.append(ribbon);const note=document.createElement('aside');note.className='v51-memo';note.setAttribute('aria-label',label);const k=document.createElement('span');k.className='v51-memo-kicker';k.textContent=label;const t=document.createElement('strong');const b=MEMO_BREAK[id];if(b&&copy.startsWith(b)){const a=document.createElement('span'),c=document.createElement('span');a.className=c.className='v51-memo-line';a.textContent=b;c.textContent=copy.slice(b.length).trim();t.append(a,' ',c);if(id==='philosophy'&&b.endsWith(' 철학을 담은')){a.textContent=b.slice(0,-7)+' ';const m=document.createElement('span');m.className='v56-memo-mid';m.textContent='철학을 담은';a.append(m)}}else t.textContent=copy;if(copy.length>24)note.classList.add('v51-memo-long');note.append(k,t);band.append(note);
}
const rail = matchMedia('(min-width:901px)');
const tabs = [...document.querySelectorAll('.book-tab[data-book-group]')];
for (const tab of tabs) {
  if (!tab.hasAttribute('aria-label')) tab.setAttribute('aria-label',tab.textContent.trim().replace(/\s+/g,' '));
}
async function loadTabs() {
  if (!rail.matches) return;
  rail.removeEventListener('change',loadTabs);
  const decode = async (tab, state) => {
    const n = String(tab.dataset.bookGroup).padStart(2,'0');
    const image = new Image();
    image.src = 'assets/book51/toc-'+n+'-'+state+'.webp'+(n==='01'?'?v=20261215a':'');
    try {
      await image.decode();
      return 'url("'+image.src+'")';
    } catch { return null; }
  };
  const desktop = tabs.filter(tab=>tab.closest('.book-index'));
  await Promise.all(desktop.map(async tab=>{
    const normal = await decode(tab,'default');
    if (normal) tab.style.setProperty('--v51-normal',normal);
  }));
  for (const tab of desktop) {
    if (!tab.style.getPropertyValue('--v51-normal')) continue;
    tab.dataset.paperReady = '';
    for (const state of ['active','hover']) decode(tab,state).then(url=>{
      if (url) tab.style.setProperty('--v51-'+state,url);
    });
  }
}
rail.addEventListener('change',loadTabs);
loadTabs();
const mobile=document.querySelector('.book-mobile .book-chapters');if(mobile&&!mobile.parentElement.classList.contains('v51-mobile-index')){const wrap=document.createElement('div');wrap.className='v51-mobile-index';mobile.before(wrap);wrap.append(mobile);for(const [dir,label] of [[-1,'앞 목차 보기'],[1,'뒤 목차 보기']]){const b=document.createElement('button');b.type='button';b.className='v51-index-arrow';b.setAttribute('aria-label',label);b.textContent=dir<0?'‹':'›';b.addEventListener('click',()=>mobile.scrollBy({left:dir*220,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));if(dir<0)wrap.prepend(b);else wrap.append(b);}}
})();
/* Mobile Dawn: retain every analysis paragraph, exchange only the display slot. */
(()=>{const s=document.querySelector('#dawn'),intro=s?.querySelector('.dawnintro');if(!intro||s.querySelector('.v51-dawn-tabs'))return;const tabs=document.createElement('div');tabs.className='v51-dawn-tabs';tabs.setAttribute('role','group');tabs.setAttribute('aria-label','황금의 유산 전시 내용');s.dataset.v51Dawn='npc';for(const [key,label] of [['npc','인물 전시'],['analysis','유저 경험 분석']]){const b=document.createElement('button');b.type='button';b.textContent=label;b.dataset.v51DawnTab=key;b.setAttribute('aria-pressed',String(key==='npc'));b.addEventListener('click',()=>{s.dataset.v51Dawn=key;tabs.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));});tabs.append(b);}intro.before(tabs);
})();
(()=>{const s=document.querySelector('#dawn');const tabs=s?.querySelector('.v51-dawn-tabs'),scope=s?.querySelector('.head .meta b');if(tabs&&scope&&!s.querySelector('.v51-dawn-scope')){const p=document.createElement('p');p.className='v51-dawn-scope';p.textContent=scope.textContent;tabs.before(p);}})();
