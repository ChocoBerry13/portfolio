# V53 책 연출 시범 검수 보고 (2026-12-13)

- 기준: `work/v52-video-editorial` d723f64 (bundle 복원, status 빈 상태 확인)
- 작업 브랜치: `work/v53-book-pilot` (로컬 전용, origin push URL 차단, 원격 push·배포 없음)
- 환경: Windows 11, Chrome 헤드리스(CDP, `capture.mjs`), 로컬 `py -m http.server` 8080(후)·8081(전, d723f64 worktree). DPR 1
- 범위: PC(901px 이상) #works 차례 형식, #dungeon 요리책 + 모험 일지 형식, #player-social 원문 버튼 삭제
- 재현: `py -m http.server 8080 --bind 127.0.0.1 --directory dist` 후 `node qa/v53-book-pilot/capture.mjs <출력> [URL]`. `VIEWPORTS=390x844,768x1024` 지정 가능

## 변경 파일

| 파일 | 내용 |
|---|---|
| dist/experience-notes.js | #player-social `공동 플레이 원문` 버튼 제거(데이터·모달 코드 보존). 실무 원문 유지 |
| dist/editorial-03.js | mountWorks: 차례 행에 점선 리더·쪽번호 링크(bookPages 순서)·팀/개인 배지, 우면 도판(선택 작품 표지)·전시 보기 링크 추가 |
| dist/book-pilot.css | 신규. 901px 이상에서만 #works·#dungeon 연출, 900px 이하는 추가 요소 숨김 |
| dist/index.html | book-pilot.css를 마지막 로드 |

## 검수 결과

| ID | 장면/뷰포트/상태 | 관찰·원인 | 우선순위 | 개선 제안 | 변경 파일 | 실제 증거 | 판정 | 남은 사항 |
|---|---|---|---|---|---|---|---|---|
| P-01 | #player·#player-social 전 탭 | 원문 모달 삭제 전 사실 대조. 손실은 `약 19,264시간` 환산 표기 1건 | P0 | 버튼만 제거 | experience-notes.js | FACT_CHECK_social_source.md | PASS | 19,264시간 각주 복원 여부, 실무 원문 삭제 범위는 사용자 결정 |
| W-01 | #works 1280×800·1440×900·1920×1080 | 차례 좌면 + 도판 우면. 1차 시안 1280×800 높이 넘침(종이 593px) 확인 후 행 압축으로 해소 | P1 | 펼침면 좌 차례·우 도판 | editorial-03.js, book-pilot.css | after/1280-works.jpg, sheets/02 | PASS | 행 썸네일은 이전 카드보다 작음(100px). 대신 우면 도판 확대 |
| W-02 | #works 선택 3번째 작품 | 근거 선택 시 도판·사례 보기·전시 보기 링크 동기 변경 | P0 | - | editorial-03.js | 브라우저 실행: #dawn-quests·#dawn 반영, aria-pressed true | PASS | - |
| W-03 | #works 쪽번호 링크 | 05·07·09·11 → #who·#cats·#dawn·#dungeon, 뒤로가기 #works 복귀 | P0 | - | editorial-03.js | 브라우저 실행 기록 | PASS | 키보드 포커스 순서 실사용 확인 NOT_RUN |
| D-01 | #dungeon 3탭 × 3폭 | 좌면 레시피 카드(재료표·부록 A/B), 우면 일지 괘선, 공략 사례 주방 메모 | P1 | - | book-pilot.css | after/*dungeon*.jpg, sheets/03·04 | PASS | 좌면 카드 하단 여백 잔존(1280·1440) |
| D-02 | #dungeon 스포일러 봉인 | 호버 시 비공개 유지, 클릭 시 해제, 기록 재선택 시 재봉인 | P0 | - | 변경 없음(CSS만) | 브라우저 실행 기록 | PASS | - |
| D-03 | #dungeon PDF 연결 | href 2건 기존과 동일 | P0 | - | 변경 없음 | DOM 확인 | PASS | PDF 실제 로드(G6)는 NOT_RUN |
| T-01 | 문구 보존 | #dungeon 3탭 텍스트 전후 일치. #works는 추가분만(쪽번호 4, 배지 4, 전시 보기 1). #player-social은 원문 버튼 문구만 감소 | P0 | - | - | before/after *.txt 비교 | PASS | 추가 문구는 사용자 확인 필요 |
| R-01 | 390×844·768×1024 동일 6상태 | 900px 이하 무변경 목표. 390 캡처 6건 바이트 일치. 768은 works·dungeon·cases 일치, story는 애니메이션 시점 차이(육안 동일), player-social은 의도된 버튼 제거 | P0 | - | - | before-narrow/after-narrow | PASS | 601~900 다른 폭 NOT_RUN |
| C-01 | 콘솔·가로 넘침 | 36건 전부 가로 넘침 0. 오류는 favicon 404(전후 동일)만 | P5 | - | - | report.json | PASS | - |
| N-01 | 공개 URL·실기기 | 배포 금지 범위 | - | - | - | - | NOT_RUN | 승인 후 |
| N-02 | 1024×768·1652×815·2048×1008 | 미실행 | P2 | - | - | - | NOT_RUN | 확산 전 확인 |

## 기존 결함(이번 변경과 무관)

- #dungeon 하단 이전 버튼 `FF14 : 황금의 유산` 문구가 버튼 폭 초과(전후 동일).
- 1920×1080에서 책 하단 대여백(G4, 전후 동일).

## 롤백

`git revert` 또는 `dist/book-pilot.css` 링크 제거(연출만 해제). 원문 버튼은 experience-notes.js 한 줄 복원.
