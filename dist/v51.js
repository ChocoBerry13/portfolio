/* V5.1 additive skin. Retain existing router, IDs, selection and media lifecycle. */
(()=>{
const notes={map:['포트폴리오','세계관 · 시나리오 · 캐릭터 · 퀘스트'],identity:['핵심 역량','세계와 인물의 욕망을 감정·선택으로 연결'],philosophy:['기획 관점','플레이어가 경험할 이야기의 방향을 설계'],works:['기획 역량','게임 제작과 개인 콘텐츠 설계'],who:['시나리오 설계','정보와 감정선을 연결하는 라이팅'],'who-design':['정보 공개 설계','단서 발견에서 최종 판단으로'],cats:['콘셉트 설계','캐릭터 설정을 플레이 행동으로'],'cats-play':['경험 분석','플레이테스트에서 발견하고 보완'],dawn:['캐릭터 설계','세계의 맥락을 주민의 역할과 관계로'],'dawn-quests':['퀘스트 설계','세 번의 만남으로 관계 변화를 설계'],dungeon:['IP 해석','원작의 서사를 반복 행동과 규칙으로'],tarot:['인물 분석','질문에서 인물의 내면과 서사를 설계'],bot:['캐릭터 라이팅','같은 세계의 서로 다른 목소리'],story:['인물·사건 설계','욕망과 관계를 선택 및 사건으로'],professional:['실무 기획','요구사항을 기능 명세와 개발 협업으로'],player:['유저 경험 분석','플레이 경험을 기획의 관점으로'],'player-social':['협업·진행','역할 조율과 공동 서사 운영'],archive:['자료 보관','기획서 · 원안 · 창작 기록']};
document.body.classList.add('book-v51');
for(const [id,[label,copy]] of Object.entries(notes)){
 const page=document.getElementById(id),ribbon=page?.querySelector('.book-ribbon');if(!ribbon||ribbon.parentElement.classList.contains('v51-titleband'))continue;
 const band=document.createElement('div');band.className='v51-titleband';ribbon.before(band);band.append(ribbon);const note=document.createElement('aside');note.className='v51-memo';note.setAttribute('aria-label',label);const k=document.createElement('span');k.className='v51-memo-kicker';k.textContent=label;const t=document.createElement('strong');t.textContent=copy;note.append(k,t);band.append(note);
}
document.querySelectorAll('.book-tab[data-book-group]').forEach(a=>{const n=String(a.dataset.bookGroup).padStart(2,'0');if(!a.hasAttribute('aria-label'))a.setAttribute('aria-label',a.textContent.trim().replace(/\s+/g,' '));for(const [v,state] of [['normal','default'],['hover','hover'],['active','active']])a.style.setProperty('--v51-'+v,`url("assets/book51/toc-${n}-${state}.webp")`);});
const mobile=document.querySelector('.book-mobile .book-chapters');if(mobile&&!mobile.parentElement.classList.contains('v51-mobile-index')){const wrap=document.createElement('div');wrap.className='v51-mobile-index';mobile.before(wrap);wrap.append(mobile);for(const [dir,label] of [[-1,'앞 목차 보기'],[1,'뒤 목차 보기']]){const b=document.createElement('button');b.type='button';b.className='v51-index-arrow';b.setAttribute('aria-label',label);b.textContent=dir<0?'‹':'›';b.addEventListener('click',()=>mobile.scrollBy({left:dir*220,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));if(dir<0)wrap.prepend(b);else wrap.append(b);}}
})();
/* Mobile Dawn: retain every analysis paragraph, exchange only the display slot. */
(()=>{const s=document.querySelector('#dawn'),intro=s?.querySelector('.dawnintro');if(!intro||s.querySelector('.v51-dawn-tabs'))return;const tabs=document.createElement('div');tabs.className='v51-dawn-tabs';tabs.setAttribute('role','group');tabs.setAttribute('aria-label','황금의 유산 전시 내용');s.dataset.v51Dawn='npc';for(const [key,label] of [['npc','인물 전시'],['analysis','유저 경험 분석']]){const b=document.createElement('button');b.type='button';b.textContent=label;b.dataset.v51DawnTab=key;b.setAttribute('aria-pressed',String(key==='npc'));b.addEventListener('click',()=>{s.dataset.v51Dawn=key;tabs.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));});tabs.append(b);}intro.before(tabs);
// On the mobile works overview, put source descriptions of the selected work in the common evidence area, rather than stacking all four.
// Operating V5.0 already owns the evidence dialog and its selection state.
const works=document.querySelector('#works'), groups=works?.querySelector('.hub-groups');
if(groups&&!works.querySelector('.v51-work-source')){
 const slot=document.createElement('div');slot.className='v51-work-source';slot.setAttribute('aria-live','polite');groups.after(slot);
 const sync=()=>{const a=works.querySelector('.work-summary:has(.refine-work-title[aria-pressed="true"])');if(!a)return;
 const lines=[...a.querySelectorAll(':scope > p,:scope > small,:scope > .meta')].map(x=>x.textContent.trim());
 slot.textContent=lines.join(' · ');works.classList.add('v51-work-source-ready');};
 new MutationObserver(sync).observe(works,{subtree:true,attributes:true,attributeFilter:['aria-pressed']});sync();
}

})();
(()=>{const s=document.querySelector('#dawn');const tabs=s?.querySelector('.v51-dawn-tabs'),scope=s?.querySelector('.head .meta b');if(tabs&&scope&&!s.querySelector('.v51-dawn-scope')){const p=document.createElement('p');p.className='v51-dawn-scope';p.textContent=scope.textContent;tabs.before(p);}})();
