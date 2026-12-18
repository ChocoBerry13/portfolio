# V5.4 Typography & Editorial Refinement — 작업 대시보드

## 기준 / 보호
- 2026-12-18, main 및 마지막 Pages deployment: e21da1ddbf2866112647a630d8320dea44ce9ccb (성공 run 49452805689).
- 원격 백업: backup/v53-before-v54-e21da1d. 작업 브랜치: work/v54-typography-editorial.
- 고정 커밋 GitHub ZIP 원본 검사 성공. 배경·그림·모든 자산·콘텐츠·라우터·상호작용 유지.
- Handoff ZIP의 SHA256SUMS 전부 일치. V51/V52 이전 지침을 사전 참고했으며 병합/복원/자동 패치하지 않음. A51/B29/C08 원본 추적표 변경 없음.
- 원본 운영 페이지 흐름: #identity, #works, #player-social > TRPG 실제 화면 확인.

## 02 비교 시안
- v54-preview.css: 3개 대표 화면 중 일반 DOM 프로필·대표작의 폰트/시각적 위계/여백. A/B/C 공통 여백, 각기 다른 제목 서체.
- v54-preview-shadow.css: #player-social의 기존 Shadow DOM에만 폰트·간격.
- v54-preview.js: ?v54=a/b/c에서만 로드, 비교 전용 record=trpg로 기존 탭 선택; 기본 URL 무변경.
- v54-review.html: 기존 포트폴리오 외부의 비교 전용 도구, 화면/서체/폭 선택과 전체 화면 링크.
- index.html: 비교 스크립트 1개 참조만 추가, 조건 미선택 시 기존 페이지 유지.
- 동일한 텍스트와 기존 이미지 3종, 클릭, 버튼 및 링크를 유지. TRPG 원문 복원은 04에서 수행하며 비교 중 텍스트는 변경하지 않음.
- A: MaruBuri (Naver 공식 웹 배포), B: Noto Serif KR (Google Fonts), C: Pretendard Variable. 공통 본문 Pretendard 가변 dynamic subset v1.3.9, 비교 선택 시만 로딩. A/B 각 서체 한 조합씩 로드.
- 라이선스 확인: https://hangeul.naver.com/maruproject_11 , https://github.com/orioncactus/pretendard/blob/main/LICENSE , https://github.com/google/fonts/blob/main/ofl/notoserifkr/OFL.txt. 외부 웹font 로딩은 검수 환경에서 확인, 03에서 안정성 재검토.

## 검수 상태
| 항목 | 결과 | 근거 |
|---|---|---|
| main과 운영 배포 커밋 일치 | PASS | GitHub Pages 성공 run, 공개 실화면 정상 |
| 원본 복원용 원격 백업 | PASS | backup branch exact SHA |
| 3개 페이지 원래 화면 | PASS | 브라우저 실제 페이지/기록 탭 확인 |
| A/B/C 서체 구현 | PASS | 로컬 실제 브라우저 렌더 및 지정 글꼴 로딩 |
| TRPG Shadow DOM | PASS | 2번째 탭 직접 선택 및 폰트 변경 |
| 공개 검수 배포 | PASS | [검수 주소](https://narrative-portfolio-v54-review.risenthyme1.chatgpt.site/v54-review), 독립 공개 Site |
| 전체 페이지 공통 적용 | NOT_RUN | 사용자 방향 선택 승인 대기 |
| TRPG 역량 원문 복원 | NOT_RUN | 04 단계 대기 |
| 모든 게임/PDF/영상/외부 자료/기기별 회귀 QA | NOT_RUN | 05에서 실시 |

### 02 추가 관찰
- 비교 UI에서 실제 1363px 화면, 820px 세로 폭, 390px 모바일 폭을 확인. 이는 브라우저 내 폭 비교이며 실제 태블릿/모바일 하드웨어 QA는 05 대기.
- 프로필의 강조 메모가 두 번째 탭을 일부 가리는 기존 현상은 1200px 이상에서 탭 패딩을 조정. 820/390px의 역할 두 줄을 분리하고 601~900px의 사진을 기존 비율로 표시.
- 원본 1,352개 파일의 SHA256 대조: 기존 원본 중 index.html 한 파일(비교 스크립트 참조)만 변경, 누락 없음.
- 외부 웹폰트 로딩 중일 때 첫 초기화가 다소 지연될 수 있음; 모바일 네트워크 안정성은 03/05에서 확인.

## 02 공개 검수 배포 및 검증 (2026-12-18)
- 공개 검수: https://narrative-portfolio-v54-review.risenthyme1.chatgpt.site/v54-review (GitHub 별도 저장소 권한 미확보로 독립 Sites 활용). 운영 GitHub Pages 설정 무변경.
- 소스 정본: GitHub work/v54-typography-editorial, 비교 코드 커밋 162137537fad2ba399f941eacd00582df6b1eb37. 호스팅 전용 전체 스냅샷 커밋 09a2bf4e76e1b4c751a2df674494f8c2cd0cbce9, 공개 배포 succeeded.
- 공개 URL 실제 접속, B안 프로필·대표작·TRPG 이동 및 기록 이미지 확인, A/C TRPG 글꼴 로딩 확인 PASS. 820px C안 리본/메모는 전환 직후 잠시 미표시 상태였으나 로딩 완료 후 원본 장식 확인 PASS. 비교용 폭은 실제 기기 QA 대체 아님.
- 전후 실제 화면 12장 내부 증거 캡처 확보. 원본 3장과 A/B/C 9장. 원래 공개본의 화면과 비교용 호스팅 직접 검증을 구분함.
- 최종 main 비교: e21da1ddbf2866112647a630d8320dea44ce9ccb와 identical (0 changes). main/운영본 배포 변경 금지 유지.
- 전체 기기 회귀 검수, 게임/영상/PDF/외부 링크 작동 및 TRPG 원문 복원은 NOT_RUN. 03~06은 사용자 선정/승인 후 수행.

---

## Claude 승계 (2026-12-18, 기준 HEAD 17ceafc)

### 단계 상태
| 단계 | 상태 | 근거 |
|---|---|---|
| 02 비교 시안 | 유지 (GPT 보고값, 재실행 안 함) | `?v54=a/b/c/baseline` 경로 보존 |
| 03 글꼴·요약 비표시 | 완료 | Pretendard 기본 + 손글씨 역할 복원, `.record-preview` 72화면 전부 비표시 |
| 04 TRPG | 완료(재구성) | TRPG 01 탭·레이드 02 탭, 도식·아이콘·주사위, 1440×900 넘침 해소 |
| 05 전체 검수 | 완료(아래 NOT_RUN 제외) | 자동 순회 72화면 + 조작 검수 |
| 06 공개 반영 | 승인 대기 | main·Pages 무변경 |

### GPT 구현 확인 결과
| ID | 항목 | 판정 | 처리 |
|---|---|---|---|
| G1 | Pretendard 전체 적용 | PASS(적용) / FAIL(범위) | 유지, 손글씨 역할만 예외 복원 |
| G2 | 손글씨 예외 3곳 | FAIL | 실작동 1곳(프로필 인용). 기획 관점 슬로건 선택자 누락 → 복원 |
| G3 | 월드맵 이름 리본·낙서 | FAIL | 손글씨 복원으로 넘침·잘림 해소 |
| G4 | 대표작 안내 스티커 겹침 | FAIL | 손글씨 복원으로 V5.3 폭 회귀 |
| G5 | 요약 문구 비표시 | PASS | 유지(데이터·파란 라벨 보존) |
| G6 | TRPG 1440×900 넘침 | FAIL | 재배치 후 기록 하단 824px(<900) |
| G7 | TRPG 중복·글 벽 | FAIL | 도식·흐름 칩·중복 제거 |
| G9 | 글꼴 외부 CDN 의존 | 개선 | `assets/fonts/pretendard/`(OFL) 자체 보관 |

### Claude 변경 파일
- 신규: `v54-hand.css`, `v54-hand-shadow.css`(V5.3 원본에서 BP Hand 쓰던 선택자 자동 추출·복원, 크기는 V5.3 실측값), `v54-trpg.css`, `v54-font-compare.css`(비교 전용), `assets/fonts/pretendard/`, `assets/fonts/nanumsquare/`, `assets/fonts/nanumsquareneo/`, `fonts-source/`
- 수정: `experience-notes.js`(TRPG 탭 순서·trpg54·주사위·왼쪽 동기화), `v54-preview.js`(자체 글꼴·hand 로드·`?font=` 비교), `folio.js`(Shadow 시트 2개 추가, 캐시 54-05), `v54-editorial.css`·`v54-editorial-shadow.css`(제목 변수·메모 줄바꿈·15px 보정), `index.html`·`book-data.js`·`video-editorial.js`(목차 표기 TRPG·레이드)

### 05 검수 (환경: 로컬 http.server + Chrome headless/Playwright, 커밋 본 브랜치 최신)
| ID | 장면/뷰포트 | 결과 | 판정 |
|---|---|---|---|
| Q01 | 18개 해시 × 1920×1080·1366×768·768×1024·390×844 | 72화면 순회 | PASS |
| Q02 | 글꼴 | 로드 글꼴 BP Hand·Pretendard Variable, 손글씨 요소 V5.3 대조 일치(화살표 기호 일부 손글씨화는 허용) | PASS |
| Q03 | 요약 비표시 | 72화면 모두 표시 0 | PASS |
| Q04 | TRPG | 탭 2개 전환, 역할·구성·세션 선택, 주사위→세션 선택·구성 강조·왼쪽 사진 교체, 1440×900 넘침 없음 | PASS |
| Q05 | 월드맵 | 리본·낙서 잘림 해소 확인(1440) | PASS |
| Q06 | 자기소개·대표작 | 잘림 검출 0 | PASS |
| Q07 | 하단 넘김·외곽 목차 | 1440·390 모두 map→archive 15쪽 순서 정상, 목차 8개 이동 정상 | PASS |
| Q08 | 기획서 모아보기 | 서가 4칸(4·2·3·4권) 전환 | PASS |
| Q09 | PDF·영상·게임 | PDF 14종 200, 영상 2종 재생(currentTime 증가), 게임 링크 새 창 지정 확인 | PASS / 게임 외부 페이지 실행 NOT_RUN(컨테이너 망 차단) |
| Q10 | 모바일·태블릿 가로 넘침 | 0건 | PASS |
| Q11 | 콘솔 오류·404·깨진 이미지 | 0건 | PASS |
| Q12 | 탭 회귀 | 창작 3종·실무·게임 분석·TRPG 탭 h2 전환 정상 | PASS |
| - | 실기기(iOS Safari·Android) | 미실행 | NOT_RUN |
| - | 운영 주소 반영 | 승인 대기 | NOT_RUN |

증거: 프로젝트 파일 `v54-claude/qa/`(72장 + result.json), `v54-claude/trpg-*.png`, `v54-claude/font-compare/`.

### 글꼴 대조 시안(사용자 선택 대기)
`?font=nsq`(나눔스퀘어), `?font=neo`(나눔스퀘어 네오), `?font=mix`(제목만 네오). 기본 화면은 Pretendard 유지.

### D안 확정·공개 반영 (2026-12-18 사용자 승인)
- 제목(h1~h3) 나눔스퀘어 네오 Bold(700), 본문 Pretendard. `v54-head.css`(기본 로드). 비교 재현은 `?font=pre|nsq|neo`.
- 재검수: 72화면 콘솔 오류·404·가로 넘침·요약 노출·깨진 이미지·잘림 0건, 손글씨 요소 직전 커밋과 동일, TRPG 1440×900 기록 하단 824px. PASS.
- 공개 반영: main fast-forward(이전 main e21da1d는 backup/v53-before-v54-e21da1d로 보존).
