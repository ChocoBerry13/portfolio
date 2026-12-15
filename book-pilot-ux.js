// V5.3 사용성 보정 (사용자 요청 2026-12-13)
// 1) 대표작 목차: 제목 버튼뿐 아니라 행 전체를 눌러도 오른쪽 전시가 바뀌게 함
// 2) 위 내용과 겹치는 '원본 기록' 접기 영역 숨김(삭제가 아니라 숨김, 내용은 DOM에 유지)
(() => {
  const HIDE = ['초기 콘셉트와 최종 콘셉트 원본 기록', '제작 단계별 원본 기록', '날짜별 원본 기록'];

  document.addEventListener('click', event => {
    const row = event.target.closest('#works article');
    if (!row || event.target.closest('a, button')) return;
    const pick = row.querySelector(':scope button');
    if (pick) pick.click();
  });

  const hideDup = () => {
    document.querySelectorAll('#cats details.record-original, #who details.record-original').forEach(d => {
      const t = d.querySelector('summary')?.textContent.trim() || '';
      if (HIDE.some(h => t.includes(h))) d.hidden = true;
    });
  };
  let q = 0;
  new MutationObserver(() => { if (!q) q = requestAnimationFrame(() => { q = 0; hideDup(); }); }).observe(document.documentElement, { childList: true, subtree: true });
  hideDup();
})();
