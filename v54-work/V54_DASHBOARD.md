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
| 공개 검수 배포 | PENDING | 별도 Site, main 변경 없음 |
| 전체 페이지 공통 적용 | NOT_RUN | 사용자 방향 선택 승인 대기 |
| TRPG 역량 원문 복원 | NOT_RUN | 04 단계 대기 |
| 모든 게임/PDF/영상/외부 자료/기기별 회귀 QA | NOT_RUN | 05에서 실시 |

### 02 추가 관찰
- 비교 UI에서 실제 1363px 화면, 820px 세로 폭, 390px 모바일 폭을 확인. 이는 브라우저 내 폭 비교이며 실제 태블릿/모바일 하드웨어 QA는 05 대기.
- 프로필의 강조 메모가 두 번째 탭을 일부 가리는 기존 현상은 1200px 이상에서 탭 패딩을 조정. 820/390px의 역할 두 줄을 분리하고 601~900px의 사진을 기존 비율로 표시.
- 원본 1,352개 파일의 SHA256 대조: 기존 원본 중 index.html 한 파일(비교 스크립트 참조)만 변경, 누락 없음.
- 외부 웹폰트 로딩 중일 때 첫 초기화가 다소 지연될 수 있음; 모바일 네트워크 안정성은 03/05에서 확인.
