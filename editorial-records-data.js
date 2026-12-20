export const works = [
  {
    "name": "Who Am I",
    "key": "who",
    "type": "팀 프로젝트 작업물",
    "role": "메인 시나리오 라이터",
    "image": "assets/who-exhibit/play-0030s.webp",
    "alt": "게임 플레이 화면 캡쳐",
    "intro": "기억을 잃은 주인공이 낯선 호텔에서 사건을 조사하며\n진실을 찾아나가는 포인트 앤 클릭 미스터리 비주얼 노벨.",
    "features": [
      [
        "팀원 5인 | 작업기간 7일",
        "팀 프로젝트"
      ],
      [
        "약 3만 자",
        "시나리오 집필"
      ],
      [
        "정보와 감정을 전하는 라이팅",
        "누적된 경험이 플레이어의 엔딩을 정한다."
      ]
    ],
    "memo": "게임의 콘셉트와 진행에 맞춘 스크립트 작성 능력",
    "tabs": [
      {
        "label": "감정선",
        "slug": "who-emotion",
        "claim": "공감하게 하되, 판단은 플레이어에게 남긴다.",
        "body": "<div class=\"choices\" data-group=\"emotion\"><button aria-pressed=\"true\" data-choice=\"0\">추억</button><button aria-pressed=\"false\" data-choice=\"1\">공감</button><button aria-pressed=\"false\" data-choice=\"2\">판단</button></div><div data-index=\"0\" data-panel=\"emotion\"><div class=\"emotion-scene\"><div class=\"cast-scene\"><figure class=\"\"><img loading=lazy decoding=async alt=\"실제 게임 조사 배경\" class=\"\" src=\"assets/who-exhibit/emotion-calendar.webp\"/></figure><img loading=lazy decoding=async alt=\"주인공 원본 인물\" class=\"actor actor-left\" src=\"assets/who-exhibit/protagonist.webp\"/><img loading=lazy decoding=async alt=\"지배인 원본 인물\" class=\"actor actor-right\" src=\"assets/who-exhibit/manager.webp\"/></div><blockquote><b>지배인</b><p>제 딸아이였지요. 무등을 태워서 올려주니 정말이지 즐거워 하더군요.</p></blockquote><figcaption>실제 게임 조사 배경</figcaption></div><div class=\"note-small\"><p class=\"reply\">주인공 : 아뇨, 딸아이에게 어떤 아버지셨을지 상상이 갑니다.</p><p>크리스마스 장식에 관한 대화에서 딸과의 다정한 기억을 먼저 보여주어, 낯선 인물을 한 사람의 아버지로 이해하게 합니다.</p><small>script.rpy:858, 863</small></div></div><div data-index=\"1\" data-panel=\"emotion\" hidden=\"\"><div class=\"emotion-scene\"><div class=\"cast-scene\"><figure class=\"\"><img loading=lazy decoding=async alt=\"실제 게임 조사 배경\" class=\"\" src=\"assets/who-exhibit/emotion-phone-room.webp\"/></figure><img loading=lazy decoding=async alt=\"주인공 원본 인물\" class=\"actor actor-left\" src=\"assets/who-exhibit/protagonist.webp\"/><img loading=lazy decoding=async alt=\"지배인 원본 인물\" class=\"actor actor-right\" src=\"assets/who-exhibit/manager.webp\"/></div><blockquote><b>지배인</b><p>제가 딸애의 소식을 전해들은 것도 이런 전화를 통해서였으니, …</p></blockquote><figcaption>실제 게임 조사 배경</figcaption></div><div class=\"note-small\"><p class=\"reply\">주인공 : (전화를 받아 들었을 때, 격앙 되어있던 아내의 목소리.)</p><p>전화벨이 주인공에게도 아들의 사고 소식을 떠올리게 합니다. 같은 상실의 경험이 두 사람의 거리를 좁힙니다.</p><small>script.rpy:2077, 2084</small></div></div><div data-index=\"2\" data-panel=\"emotion\" hidden=\"\"><section class=\"inline-seal\" data-sealed=\"true\"><div class=\"seal-cover\"><span class=\"stamp\">비공개!</span><button aria-controls=\"seal-who\" aria-expanded=\"false\" class=\"seal-sticker\" data-command=\"seal-who\" type=\"button\">눌러서 내용을 확인하세요</button><h3>게임의 클라이막스 장면의 대사가 포함되어 있습니다.</h3><p>앞에서 형성한 공감이 마지막 판단에 어떤 영향을 주는지 확인할 수 있습니다.</p><button aria-controls=\"seal-who\" aria-expanded=\"false\" class=\"action seal-toggle\" data-command=\"seal-who\">내용 펼치기</button></div><div class=\"seal-content\" hidden=\"\" id=\"seal-who\"><div class=\"seal-head\"><span>플레이어의 경험이 완성되는 후반부</span><button aria-controls=\"seal-who\" aria-expanded=\"true\" class=\"action seal-close\" data-command=\"seal-who\">다시 숨기기</button></div><figure class=\"\"><img loading=lazy decoding=async alt=\"실제 게임 배경\" class=\"\" src=\"assets/who-exhibit/emotion-climax.webp\"/><figcaption>실제 게임 배경</figcaption></figure><blockquote><b>건축가</b><p>하지만 내게 돌아온 건, 아내와 딸이 건물의 붕괴 사고에 휘말렸다는 연락이었지요. 그 전화벨 소리는, 정말이지 잊을 수가 없어요….</p></blockquote><p>초반의 기억이 후반의 행동 동기로 이어집니다. 인물의 사정에 공감하는 것과 그 행동을 용인하는 것은 다르며, 최종 선택은 플레이어에게 남깁니다.</p></div></section></div>",
        "preview": ""
      },
      {
        "label": "시나리오 설계",
        "slug": "who-clue",
        "claim": "진행에 따른, 감정의 무게와 정보의 배치 설계",
        "body": "<div class=\"clue-view\" id=\"clue-overview\"><div class=\"room-strip\"><button aria-pressed=\"true\" class=\"room-set\" data-choice=\"0\" data-choice-group=\"clue\"><b>01 · 시간과 장소</b><span class=\"room-pair\"><figure class=\"polaroid\"><img loading=lazy decoding=async alt=\"WHEN · 시간\" class=\"\" src=\"assets/who-exhibit/room_lv1_When.webp\"/><figcaption>WHEN · 시간</figcaption></figure><figure class=\"polaroid\"><img loading=lazy decoding=async alt=\"WHERE · 장소\" class=\"\" src=\"assets/who-exhibit/room_lv2_Where.webp\"/><figcaption>WHERE · 장소</figcaption></figure></span></button><button aria-pressed=\"false\" class=\"room-set\" data-choice=\"1\" data-choice-group=\"clue\"><b>02 · 사건과 수단</b><span class=\"room-pair\"><figure class=\"polaroid sensitive\"><img loading=lazy decoding=async alt=\"WHAT · 사건\" class=\"\" src=\"assets/who-exhibit/room_lv3_What.webp\"/><figcaption>WHAT · 사건</figcaption><span aria-hidden=\"true\" class=\"room-seal-sticker\">비공개!</span></figure><figure class=\"polaroid sensitive\"><img loading=lazy decoding=async alt=\"HOW · 수단\" class=\"\" src=\"assets/who-exhibit/room_lv4_How.webp\"/><figcaption>HOW · 수단</figcaption><span aria-hidden=\"true\" class=\"room-seal-sticker\">비공개!</span></figure></span></button><button aria-pressed=\"false\" class=\"room-set\" data-choice=\"2\" data-choice-group=\"clue\"><b>03 · 동기와 정체</b><span class=\"room-pair\"><figure class=\"polaroid sensitive\"><img loading=lazy decoding=async alt=\"WHY · 동기\" class=\"\" src=\"assets/who-exhibit/room_lv5_Why.webp\"/><figcaption>WHY · 동기</figcaption><span aria-hidden=\"true\" class=\"room-seal-sticker\">비공개!</span></figure><figure class=\"polaroid sensitive\"><img loading=lazy decoding=async alt=\"WHO · 정체\" class=\"\" src=\"assets/who-exhibit/room_lv6_Who.webp\"/><figcaption>WHO · 정체</figcaption><span aria-hidden=\"true\" class=\"room-seal-sticker\">비공개!</span></figure></span></button></div><small>세 층 · 여섯 조사 공간 | 후반 객실은 기본 가림</small><div data-index=\"0\" data-panel=\"clue\"><div class=\"proof\"><span class=\"eyebrow\">기획 근거</span><h3>시간과 장소</h3><p>시간과 장소는 게임의 진실을 유추할 수 없는 가장 단편적인 정보입니다. 플레이어가 안내자인 '지배인'과의 라포를 쌓는 매개로 활용합니다.</p><small>기획서 2–3, 4–5p / 원래 조사 기록</small></div></div><div data-index=\"1\" data-panel=\"clue\" hidden=\"\"><div class=\"proof\"><span class=\"eyebrow\">기획 근거</span><h3>사건과 수단</h3><p>특정한 사건과 사건의 발생 원인을 제공하여 게임의 진실로 접근합니다. 플레이어가 '지배인'과 호텔의 존재, 자신의 자아에 의문을 갖도록 설계합니다.</p><small>기획서 2–3, 4–5p / 원래 조사 기록</small></div></div><div data-index=\"2\" data-panel=\"clue\" hidden=\"\"><div class=\"proof\"><span class=\"eyebrow\">기획 근거</span><h3>동기와 정체</h3><p>동기와 정체는 정보가 사건의 진실과 직결됩니다. 플레이어는 '지배인'의 이야기를 알게되며, 자신과 지배인의 정체를 마주합니다. 이후, 모든 사건에 대한 최종적인 판단을 내리게 됩니다.</p><small>기획서 2–3, 4–5p / 원래 조사 기록</small></div></div><div class=\"inline-actions\"><button class=\"action room-reveal\" data-command=\"reveal-rooms\">후반 객실 가림 전환<span class=\"room-reveal-sticker\">눌러서 내용을 확인하세요</span></button><button class=\"action\" data-command=\"video-investigation\">조사 영상</button><button class=\"action\" data-command=\"ending\">최종 판단 설계 펼치기</button></div></div><section class=\"ending-view\" hidden=\"\" id=\"clue-ending\"><div class=\"subrecord-head\"><button class=\"action\" data-command=\"back-clue\">〈 조사 기록</button><span>최종 판단 설계</span></div><div class=\"change\"><div><h3>초반 의도</h3><p>객실 별 플레이어가 선택한 아이템의 정답률로 엔딩 확정</p></div><span>↓</span><div class=\"final\"><h3>최종 설계</h3><p>최종 조사 후 플레이어의 선택지에 따라 엔딩 확정</p></div></div><p>사건의 진상을 인지하기 어려운 초반부 특성상, 초반부의 선택이 엔딩에 미치는 영향이 플레이어에게 부정적인 경험을 줄 가능성을 고려하여 모든 정보가 공개된 후 플레이어의 최종 선택에 따라 엔딩 분기가 나뉘도록 설계하였습니다.</p><section class=\"inline-seal\" data-sealed=\"true\"><div class=\"seal-cover compact\"><span class=\"stamp\">비공개!</span><button aria-controls=\"seal-ending\" aria-expanded=\"false\" class=\"seal-sticker\" data-command=\"seal-ending\" type=\"button\">눌러서 내용을 확인하세요</button><h3>봉인된 마지막 선택</h3><p>최종 선택지와 결말에는 스포일러가 포함됩니다.</p><button aria-controls=\"seal-ending\" aria-expanded=\"false\" class=\"action seal-toggle\" data-command=\"seal-ending\">내용 펼치기</button></div><div class=\"seal-content ending-content\" hidden=\"\" id=\"seal-ending\"><div class=\"seal-head\"><span>최종 선택 · 열람 중</span><button aria-controls=\"seal-ending\" aria-expanded=\"true\" class=\"action seal-close\" data-command=\"seal-ending\">다시 숨기기</button></div><figure class=\"\"><img loading=lazy decoding=async alt=\"게임의 최종 선택 화면\" class=\"\" src=\"assets/feedback-recovery/who-final-choice-reconstruction.webp\"/><figcaption>게임의 최종 선택 화면</figcaption></figure><p>두 인물에게 가족의 피해라는 공통 경험을 부여하고 서로 다른 행동 동기를 설계해, 마지막 대화에서 공감과 책임 추궁이 충돌하게 했습니다.<br/>플레이어는 공통 경험을 통해 지배인에 대한 이해를 확보합니다.<br/>따라서 최종선택에서 체포, 묵인, 판단 유보 중 하나의 선택지를 골라 서로 다른 엔딩을 확인할 수 있습니다.</p></div></section></section>",
        "preview": "여섯 조사 공간과 정보 공개 순서"
      },
      {
        "label": "제작 기록",
        "slug": "who-writing",
        "claim": "인물과 사건의 개연성을 보완하여 시나리오 완성",
        "body": "<div aria-label=\"제작 과정 연표\" class=\"chronicle\"><article class=\"chron-event left\"><div class=\"chron-date\">04.21</div><span aria-hidden=\"true\" class=\"chron-node\"></span><div class=\"chron-card\"><strong>PPT 탐색 프로토타입</strong><p>손잡이와 액자 조사 후 화면 복귀 흐름 구성.</p></div></article><article class=\"chron-event right\"><div class=\"chron-date\">04.22</div><span aria-hidden=\"true\" class=\"chron-node\"></span><div class=\"chron-card\"><strong>흐름도·씬/분기·양식</strong><p>선택지와 씬 구분을 위한 스크립트 정리 양식 제작.</p></div></article><article class=\"chron-event left\"><div class=\"chron-date\">04.23</div><span aria-hidden=\"true\" class=\"chron-node\"></span><div class=\"chron-card\"><strong>메인 라이터 전환 · VER.2</strong><p>팀 회의 후 역할 조정. 세계관·인물·기반 사건·핵심 아이템 보완 및 시나리오 VER.2 정리.</p></div></article><article class=\"chron-event right\"><div class=\"chron-date\">04.24</div><span aria-hidden=\"true\" class=\"chron-node\"></span><div class=\"chron-card\"><strong>VER.3 최종 대본 정리</strong><p>오프닝, 스테이지 1~3 및 엔딩 스크립트 수록.</p></div></article></div><div class=\"contribution-pair\"><article class=\"own\"><span class=\"contribution-label\">개인 작업</span><b>직접 기여</b><p>씬·선택지, 사건 개연성, 인물 동기·감정선, 정보 배치·전체 대본</p></article><article class=\"team\"><span class=\"contribution-label\">팀과의 협업</span><b>협업 범위</b><p>레벨디자인 담당자와 조율. 게임 구현은 개발팀 작업.</p></article></div><small class=\"policy-note\">기획 영역 AI 사용 금지 / 게임 구현에 한정하여 활용</small>",
        "preview": "역할 전환과 집필 과정"
      }
    ]
  },
  {
    "name": "야옹이는 못말려!",
    "key": "cats",
    "type": "팀 프로젝트 작업물",
    "role": "팀장 · 메인 콘셉트 및 게임 기획",
    "image": "assets/cats-exhibit/title.webp",
    "alt": "최종 콘셉트 일러스트 · 실제 팀 제작물",
    "intro": "말썽꾸러기 고양이와 수위가 건물 곳곳을 누비며 탐색하고 쫓고 도망치는 멀티플레이 게임.",
    "features": [
      [
        "2026.09.22–12.03",
        "기획 구상부터 개발까지"
      ],
      [
        "Unity · PC",
        "팀 제작"
      ],
      [
        "콘셉트와 제작",
        "세계관·아트·UI 방향 통합"
      ]
    ],
    "memo": "콘셉트 기획과 팀 제작을 연결",
    "tabs": [
      {
        "label": "콘셉트 전환",
        "slug": "cats-transition",
        "claim": "하나의 프로젝트 동안 이루어진 두 방식의 기획",
        "body": "<div class=\"compare-spread scrap-comparison\"><div class=\"compare-photo\"><figure class=\"polaroid taped\" data-caption=\"0\"><img loading=lazy decoding=async alt=\"초기 기획 : 도둑 난쟁이들\" class=\"\" src=\"assets/cats-exhibit/dwarves.webp\"/><figcaption>초기 기획 : 도둑 난쟁이들</figcaption></figure><h3 class=\"photo-heading\">역할에서 행동을 설계하다</h3><p>초기 티플링은 네 난쟁이의 전문 역할과 개인 목표를 바탕으로, 잠입·협력·경쟁·탈출의 행동 동기를 구성한 콘셉트입니다. 초기 콘셉트·시나리오·역할 및 목표 기획을 담당했습니다.</p></div><div class=\"bridge\"><span aria-hidden=\"true\" class=\"bridge-line\"></span><b>유지한<br/>핵심 재미</b><strong>탐색&ensp;발견<br/>추격&ensp;도주</strong><span aria-hidden=\"true\" class=\"bridge-line\"></span></div><div class=\"compare-photo\"><figure class=\"polaroid taped\" data-caption=\"1\"><img loading=lazy decoding=async alt=\"최종 기획 : 도둑고양이와 수위\" class=\"\" src=\"assets/cats-exhibit/cats-concept.webp\"/><figcaption>최종 기획 : 도둑고양이와 수위</figcaption></figure><h3 class=\"photo-heading\">행동에서 캐릭터를 이해하다</h3><p>물건을 찾는 고양이와 고양이를 찾는 수위의 목표를 대비시켜, 캐릭터의 역할이 곧 플레이 방식이 되도록 기획했습니다. 코믹하고 캐주얼한 콘셉트이므로 UI와 에셋을 활용하여 게임 분위기를 알맞게 제시했습니다.</p></div></div><div class=\"transition-note\"><h3>전환의 근거 · 팀의 공동 결정</h3><p>AI 수위와 상호작용, 탈출 도구 UI 문제로 한 판의 끝까지 검증하기 어려웠습니다. 4인에서 3인으로 재편. AI 감시·은닉·퍼즐·복합 탈출을 덜어내고 사람 수위와 필드 전리품을 중심으로 재설계했습니다. 팀의 공동 결정입니다.</p></div>",
        "preview": "초기 티플링과 최종 고양이 비교"
      },
      {
        "label": "제작 여정",
        "slug": "cats-delivery",
        "claim": "콘셉트·세계관·아트·UI 기획을 제작으로 연결.",
        "body": "<div class=\"delivery-evidence\"><section class=\"role-slip\"><h3>직접 기여</h3><div class=\"contributions\"><article><img loading=lazy decoding=async alt=\"\" class=\"\" src=\"assets/ui-palette.svg\"/><div><b>콘셉트 기획</b><small>세계관 · 캐릭터</small></div></article><article><img loading=lazy decoding=async alt=\"\" class=\"\" src=\"assets/ui-game.svg\"/><div><b>플레이 설계</b><small>규칙 · 게임 경험</small></div></article><article><img loading=lazy decoding=async alt=\"\" class=\"\" src=\"assets/ui-layout.svg\"/><div><b>UI/UX</b><small>HUD 기획 · 검수</small></div></article><article><img loading=lazy decoding=async alt=\"\" class=\"\" src=\"assets/ui-data.svg\"/><div><b>데이터 설계</b><small>게임 데이터 구조</small></div></article><article><img loading=lazy decoding=async alt=\"\" class=\"\" src=\"assets/ui-check.svg\"/><div><b>검수</b><small>기획·구현 차이 검수</small></div></article><article><img loading=lazy decoding=async alt=\"\" class=\"\" src=\"assets/ui-users.svg\"/><div><b>팀 운영</b><small>기획·제작 조율</small></div></article></div></section><section class=\"team-slip\"><h3>팀 제작 결과</h3><figure class=\"output-visual\"><img loading=lazy decoding=async alt=\"실제 게임 설정 화면\" src=\"assets/cats-exhibit/settings.webp\"/><figcaption>실제 게임 UI 화면 · 팀 제작 결과</figcaption></figure></section></div><section class=\"production-notebook\"><h3>제작 여정</h3><div aria-label=\"제작 여정 단계 선택\" class=\"production-rail\" data-group=\"production\"><button aria-pressed=\"true\" data-choice=\"0\"><span class=\"milestone\">초기</span><strong>역할·목표 설계</strong></button><button aria-pressed=\"false\" data-choice=\"1\"><span class=\"milestone\">1차</span><strong>개발 단계 검증</strong></button><button aria-pressed=\"false\" data-choice=\"2\"><span class=\"milestone\">재편</span><strong>콘셉트 전환</strong></button><button aria-pressed=\"false\" data-choice=\"3\"><span class=\"milestone\">완성</span><strong>최종 발표</strong></button></div><div class=\"production-detail\" data-index=\"0\" data-panel=\"production\"><b>역할·목표 설계</b><p>캐릭터 전문 역할과 개인 목표, 협력·경쟁, 잠입·탈출의 구조를 설계했습니다.</p></div><div class=\"production-detail\" data-index=\"1\" data-panel=\"production\" hidden=\"\"><b>개발 조건 검증</b><p>AI 수위와 상호작용, 탈출 도구 UI 문제로 한 판의 끝까지 검증하기 어려웠습니다.</p></div><div class=\"production-detail\" data-index=\"2\" data-panel=\"production\" hidden=\"\"><b>콘셉트 전환</b><p>4인에서 3인으로 재편. AI 감시·은닉·퍼즐·복합 탈출을 덜어내고 사람 수위와 필드 전리품을 중심으로 재설계했습니다. 팀의 공동 결정입니다.</p></div><div class=\"production-detail\" data-index=\"3\" data-panel=\"production\" hidden=\"\"><b>최종 발표</b><p>세계관·아트·UI 방향 통합, 기획·제작 조율. 최종 발표 및 팀 제작 결과.</p></div></section>",
        "preview": "담당 범위와 실제 제작 결과"
      }
    ]
  },
  {
    "name": "FF14 : 황금의 유산",
    "key": "dawn",
    "type": "캐릭터 및 퀘스트를 포함한 콘텐츠 기획안",
    "role": "유저 경험 분석에 기반한 캐릭터 및 퀘스트 기획",
    "image": "assets/feedback-recovery/dawn-cover-popup.webp",
    "alt": "신규 NPC 2 종 컨셉 일러스트",
    "intro": "FF14 황금의 유산 확장팩 기반. 플레이어에게 부재한 주인공으로서의 경험을 보완하는 신규 캐릭터 및 퀘스트 기획서",
    "features": [
      [
        "신규 NPC 2종",
        "세계관 속 자연스러운 인물 설계"
      ],
      [
        "연계 퀘스트 3편",
        "유저의 경험을 보완할 퀘스트 설계"
      ]
    ],
    "memo": "유저 경험 분석을 신규 콘텐츠로",
    "tabs": [
      {
        "label": "유저 경험 분석",
        "slug": "dawn-problems",
        "claim": "유저의 경험을 분석하고 보완할 방법을 찾다",
        "body": "<div class=\"diagnoses\"><article class=\"analysis-link\"><div class=\"observation-slip\"><span class=\"eyebrow\">발견한 경험 01</span><h3>새로운 국가와 문화에 대한 이해가 어렵다</h3><p>지역의 문화는 알게 되지만 여러 공동체가 공존하는 사회의 맥락은 체감하기 어렵다.</p></div><span class=\"arrow\">→</span><button aria-label=\"시종장 챠이챠 NPC 설계 보기\" class=\"solution npc-ticket\" data-command=\"npc-0\"><img loading=lazy decoding=async alt=\"시종장 챠이챠\" class=\"\" src=\"assets/feedback-recovery/stage06/chaicha-masked-sticker.webp\"/><div><span class=\"eyebrow\">신규 NPC 기획</span><h3>시종장 챠이챠</h3><p>세계의 정치, 문화, 구조를<br/>설명하는 인물</p></div></button></article><article class=\"analysis-link\"><div class=\"observation-slip\"><span class=\"eyebrow\">발견한 경험 02</span><h3>플레이어의 활약이 체감되지 않는다</h3><p>주연 인물을 돕는 여정에서 플레이어의 활약이 주민의 반응과 관계로 돌아오는 경험이 적다.</p></div><span class=\"arrow\">→</span><button aria-label=\"칼라 NPC 설계 보기\" class=\"solution npc-ticket\" data-command=\"npc-1\"><img loading=lazy decoding=async alt=\"칼라\" class=\"\" src=\"assets/feedback-recovery/stage06/kala-unmasked-sticker.webp\"/><div><span class=\"eyebrow\">신규 NPC 기획</span><h3>칼라</h3><p>플레이어의 행동을 인식하고,<br/>세계와 플레이어를 연결하는 인물</p></div></button></article></div>",
        "preview": ""
      },
      {
        "label": "NPC 설계",
        "slug": "dawn-chaicha",
        "claim": "세계 속에 자연스럽게 설계된 두 NPC",
        "body": "<div class=\"choices\" data-group=\"npc\"><button aria-pressed=\"true\" data-choice=\"0\">시종장 챠이챠</button><button aria-pressed=\"false\" data-choice=\"1\">칼라</button></div><div data-index=\"0\" data-panel=\"npc\"><div class=\"npc-layout field-guide\"><div class=\"portrait-leaf\"><div class=\"portrait-stage portrait-large\"><img loading=lazy decoding=async alt=\"원작 배경\" class=\"back\" src=\"assets/quest-frame/tuliyollal-card.webp\"/><img loading=lazy decoding=async alt=\"시종장 챠이챠\" class=\"character\" src=\"assets/feedback-recovery/stage06/chaicha-masked-sticker.webp\"/></div><div class=\"speech\"><b>시종장 챠이챠</b><p>“폐를 끼쳤군요, 되바라진 손녀가.”</p></div></div><div class=\"field-notes\"><h3 class=\"npc-name\">시종장 챠이챠</h3><p class=\"npc-intro\">건국왕의 오른팔이자 왕궁 실무자. 여러 종족이 한 나라를 운영하는 방식과 건국의 이상이 현재의 통치로 이어진 맥락을 설명합니다.</p><div class=\"notes\"><article><b>직책</b><p>건국왕의 오른팔이자 왕궁 실무자</p></article><article><b>기획 의도</b><p>왕국 고위직을 맡은 최약체 소인족을 제시하여 건국왕의 이상이 '다종족'이 참여하는 정치 구조를 만들었음을 보여줍니다.</p></article><article><b>연계 퀘스트</b><p>왕국에 방문한 플레이어를 안내하며, 국가의 역사를 전달합니다.</p></article></div></div></div></div><div data-index=\"1\" data-panel=\"npc\" hidden=\"\"><div class=\"npc-layout field-guide\"><div class=\"portrait-leaf\"><div class=\"portrait-stage portrait-large\"><img loading=lazy decoding=async alt=\"원작 배경\" class=\"back\" src=\"assets/quest-frame/tuliyollal-card.webp\"/><img loading=lazy decoding=async alt=\"칼라\" class=\"character\" src=\"assets/feedback-recovery/stage06/kala-unmasked-sticker.webp\"/></div><div class=\"speech\"><b>칼라</b><p>“세상에, ○○ 씨 아니에요?”</p></div></div><div class=\"field-notes\"><h3 class=\"npc-name\">칼라</h3><p class=\"npc-intro\">도시의 주민. 플레이어를 소문으로만 알던 주민이 세 번의 만남을 거쳐 친구가 되도록 설계해, 자신의 활약이 세계에 남는 경험을 의도했습니다.</p><div class=\"notes\"><article><b>인물 역할</b><p>도시의 주민이자 야심가. 플레이어와 직접적인 관계를 맺는 인물</p></article><article><b>기획 의도</b><p>플레이어의 행적을 인지하고 교류하는 대표자이자 마스코트. 이 세계와 플레이어의 거리감을 좁히는 연결고리 역할.</p></article><article><b>연계 퀘스트</b><p>플레이어가 낯선 외지인에서 환영받는 손님, 주민이 기억하는 조력자로 인지되는 경험 제공</p></article></div></div></div></div>",
        "preview": "챠이챠와 칼라의 역할·대사"
      },
      {
        "label": "연계 퀘스트",
        "slug": "dawn-route",
        "claim": "연계 퀘스트를 통한 관계와 경험의 심화",
        "body": "<div class=\"choices\" data-group=\"quest\"><button aria-pressed=\"true\" data-choice=\"0\">첫 만남</button><button aria-pressed=\"false\" data-choice=\"1\">다시 만난 도시</button><button aria-pressed=\"false\" data-choice=\"2\">친구가 된 모험가</button></div><div class=\"route-summary journey-route\"><span class=\"route-stop\" data-step=\"0\">낯선 외지인</span><i></i><span class=\"route-stop\" data-step=\"1\">환영받는 손님</span><i></i><span class=\"route-stop\" data-step=\"2\">친구</span></div><div data-index=\"0\" data-panel=\"quest\"><div class=\"npc-layout travel-entry\"><div><div class=\"portrait-stage short\"><img loading=lazy decoding=async alt=\"원작 배경\" class=\"back\" src=\"assets/quest-frame/tuliyollal-card.webp\"/><img loading=lazy decoding=async alt=\"칼라\" class=\"character\" src=\"assets/feedback-recovery/stage06/kala-masked-sticker.webp\"/><div class=\"speech\"><b>칼라</b><p>“그치만 소문의 용병이라고요.”</p></div></div><h3>잃어버린 안경을 찾아주는 동행</h3><p>“그치만 소문의 용병이라고요.”</p></div><div><span class=\"eyebrow\">초반 두 시련 완료 후 · 「옹기의 시련」 완료</span><div class=\"proof relationship-note\"><span class=\"eyebrow\">기획 근거</span><h3>관계의 변화</h3><p>낯선 외지인 → 다시 만날 사람</p><small>기획서 25~26, 29쪽</small></div><div class=\"notes quest-notes\"><article><b>퀘스트 보상</b><p>새깃털 가면</p></article><article><b>보완되는 유저 경험</b><p>낯선 주민과 직접 동행하며 지역에 관심을 갖게 됨</p></article></div></div></div></div><div data-index=\"1\" data-panel=\"quest\" hidden=\"\"><div class=\"npc-layout travel-entry\"><div><div class=\"portrait-stage short\"><img loading=lazy decoding=async alt=\"원작 배경\" class=\"back\" src=\"assets/quest-frame/tuliyollal-card.webp\"/><img loading=lazy decoding=async alt=\"칼라\" class=\"character\" src=\"assets/feedback-recovery/stage06/kala-unmasked-sticker.webp\"/><div class=\"speech\"><b>칼라</b><p>“세상에, ○○ 씨 아니에요?”</p></div></div><h3>왕궁 방문과 안내 교대</h3><p>“세상에, ○○ 씨 아니에요?”</p></div><div><span class=\"eyebrow\">왕위 계승 이후 · 「모든 길은 희망과 함께」 완료</span><div class=\"proof relationship-note\"><span class=\"eyebrow\">기획 근거</span><h3>관계의 변화</h3><p>알려진 조력자 → 환영받는 손님</p><small>기획서 25, 27, 29쪽</small></div><div class=\"notes quest-notes\"><article><b>퀘스트 보상</b><p>연왕궁 오케스트리온 악보</p></article><article><b>보완되는 유저 경험</b><p>왕궁과 공동체의 운영 맥락을 체감하고 환대받는 경험</p></article></div></div></div></div><div data-index=\"2\" data-panel=\"quest\" hidden=\"\"><div class=\"npc-layout travel-entry\"><div><div class=\"portrait-stage short\"><img loading=lazy decoding=async alt=\"원작 배경\" class=\"back\" src=\"assets/quest-frame/tuliyollal-card.webp\"/><img loading=lazy decoding=async alt=\"칼라\" class=\"character\" src=\"assets/feedback-recovery/stage06/kala-unmasked-sticker.webp\"/><div class=\"speech\"><b>칼라</b><p>“당신과 저도 친구죠?”</p></div></div><h3>도시 수복 현장을 함께 순회</h3><p>“당신과 저도 친구죠?”</p></div><div><span class=\"eyebrow\">확장팩 본편 완료 후 · 「황금의 유산」 완료</span><div class=\"proof relationship-note\"><span class=\"eyebrow\">기획 근거</span><h3>관계의 변화</h3><p>왕궁 손님 → 주민이 기억하는 조력자이자 친구</p><small>기획서 25, 28~29쪽</small></div><div class=\"notes quest-notes\"><article><b>퀘스트 보상</b><p>〈왕실 조력자〉 칭호, 장식 판초형 궁정의복</p></article><article><b>보완되는 유저 경험</b><p>주민의 기억과 감사로 자신의 활약이 세계에 남았음을 체감</p></article></div></div></div></div>",
        "preview": "시점·행동·보상과 관계 변화"
      }
    ]
  },
  {
    "name": "던전밥",
    "key": "dungeon",
    "type": "IP 기반 시스템 및 퀘스트 기획안",
    "role": "IP 분석을 통한 시스템 및 퀘스트 설계",
    "image": "assets/feedback-recovery/stage06/meal.webp",
    "alt": "인게임 컷씬 : 식사 장면 컨셉 일러스트",
    "intro": "원작의 핵심 설정 '식사'를 게임의 주 시스템으로 설계하고, 인물 간의 관계와 스토리를 퀘스트의 전개와 보상으로 연결한 IP의 게임화 제안서",
    "features": [
      [
        "메인 20종 · 서브 6종",
        "최종 제안서 기준"
      ],
      [
        "전투와 식사, 던전 탐사를 통한 생존 시스템",
        "원작 행동을 게임 규칙으로"
      ]
    ],
    "memo": "IP 해석을 실제 플레이 규칙으로",
    "tabs": [
      {
        "label": "코어 루프 : 생존 루틴",
        "slug": "dungeon-loop",
        "claim": "먹어야 살아남고, 살아남아야 구출할 수 있다.",
        "body": "<div class=\"choices routine-rail\" data-group=\"loop\"><button aria-pressed=\"true\" data-choice=\"0\">탐색과 전투</button><button aria-pressed=\"false\" data-choice=\"1\">재료 확보</button><button aria-pressed=\"false\" data-choice=\"2\">요리와 식사</button><button aria-pressed=\"false\" data-choice=\"3\">수면과 회복</button></div><div class=\"routine-entry\" data-index=\"0\" data-panel=\"loop\"><div class=\"hud-stage\"><img loading=lazy decoding=async alt=\"기획서 기반 재구성 삽화\" class=\"\" src=\"assets/feedback-recovery/stage06/battle.webp\"/><div class=\"hud\"><b>DAY 03 · 파티 공통 공복도</b><span>허기 주의</span><div class=\"gauge\"><i style=\"width:65%\"></i></div><small>○ 전투 · ○ 식사 · ○ 숙면</small></div><span class=\"hud-role\">마물 지식 · 라이오스</span></div><h3 class=\"routine-heading\">탐색과 전투</h3><p class=\"routine-note\">원작 스토리를 기반으로 설계된 맵에서 적을 파악하고 전투를 통해 미궁을 공략합니다.</p></div><div class=\"routine-entry\" data-index=\"1\" data-panel=\"loop\" hidden=\"\"><div class=\"hud-stage\"><img loading=lazy decoding=async alt=\"기획서 기반 재구성 삽화\" class=\"\" src=\"assets/feedback-recovery/stage06/ingredient.webp\"/><div class=\"hud\"><b>DAY 03 · 파티 공통 공복도</b><span>식사 필요</span><div class=\"gauge\"><i style=\"width:78%\"></i></div><small>✓ 전투 · ○ 식사 · ○ 숙면</small></div><span class=\"hud-role\">재료 가공 · 파티</span></div><h3 class=\"routine-heading\">재료 확보</h3><p class=\"routine-note\">전투를 통해 얻은 아이템을 식사와 제작의 재료로 사용합니다.<br/>원작의 주요 컨셉, '사냥하고, 먹고, 순환한다'를 시스템으로 체화합니다.</p></div><div class=\"routine-entry\" data-index=\"2\" data-panel=\"loop\" hidden=\"\"><div class=\"hud-stage\"><img loading=lazy decoding=async alt=\"기획서 기반 재구성 삽화\" class=\"\" src=\"assets/feedback-recovery/stage06/meal.webp\"/><div class=\"hud\"><b>DAY 03 · 파티 공통 공복도</b><span>식사 완료</span><div class=\"gauge\"><i style=\"width:19%\"></i></div><small>✓ 전투 · ✓ 식사 · ○ 숙면</small></div><span class=\"hud-role\">요리 · 센시</span></div><h3 class=\"routine-heading\">요리와 식사</h3><p class=\"routine-note\">음식으로 허기를 채우고 인물 별 정신도를 회복합니다.<br/>원작의 주요 이벤트인 만큼 컷씬과 대사를 통해 인물 별 관계도와 스토리 진행에 핵심적인 단계로 활용합니다.</p></div><div class=\"routine-entry\" data-index=\"3\" data-panel=\"loop\" hidden=\"\"><div class=\"hud-stage\"><img loading=lazy decoding=async alt=\"기획서 기반 재구성 삽화\" class=\"\" src=\"assets/v46/rest-illustration.webp\"/><div class=\"hud\"><b>DAY 03 · 파티 공통 공복도</b><span>다음 날 공략 준비</span><div class=\"gauge\"><i style=\"width:12%\"></i></div><small>✓ 전투 · ✓ 식사 · ✓ 숙면</small></div><span class=\"hud-role\">휴식 · 파티</span></div><h3 class=\"routine-heading\">수면과 회복</h3><p class=\"routine-note\">충분한 수면을 통해 체력을 회복합니다. 수면 중 꿈과 밤 이벤트를 배치해 원작을 재현하는 동시에 유저가 흥미를 느낄 새로운 이벤트를 배치합니다.</p></div><div class=\"route-summary\"><span>공복도 · 파티 공통</span><i></i><span>정신력 · 인물별 관리</span></div>",
        "preview": ""
      },
      {
        "label": "주요 시스템",
        "slug": "dungeon-story",
        "claim": "원작의 주요 컨셉 : 식사와 휴식을 활용한 스토리 전개",
        "body": "<div class=\"story-pair\"><article><figure class=\"polaroid taped\"><img loading=lazy decoding=async alt=\"모닥불에서 대화하는 일행 컨셉 일러스트\" class=\"\" src=\"assets/feedback-recovery/stage06/camp.webp\"/><figcaption>모닥불에서 대화하는 일행 컨셉 일러스트</figcaption></figure><h3>휴식 중 대화 이벤트</h3><p>원작의 요리 및 대화 컷씬을 게임으로 재해석해 식사시간과 수면시간에 주요 이벤트를 배치합니다. 플레이어에게 원작을 직접 체험하는 경험을 부여합니다.</p></article><article><figure class=\"polaroid taped\"><img loading=lazy decoding=async alt=\"감정을 주고 받는 일행 컨셉 일러스트\" class=\"\" src=\"assets/v46-handoff/relationship.webp\"/><figcaption>감정을 주고 받는 일행 컨셉 일러스트</figcaption></figure><h3>관계 변화</h3><p>동료들과의 대화와 감정 교류를 통해 원작을 체험하는 동시에, 원작에 존재하지 않던 추가적인 대화와 경험을 제공합니다. 게임을 플레이하는 흥미와 동력을 강화합니다.</p></article></div><div class=\"flow journal-flow\"><div><b>01</b><strong>필수 생존 행동</strong><small>원작의 핵심 : 전투, 식사, 휴식</small></div><div><b>02</b><strong>정보와 감정 공개</strong><small>휴식 이벤트를 통한 대화, 관계, 스토리 전개</small></div><div><b>03</b><strong>게임의 진행 동력</strong><small>원작 스토리의 게임식 체험과 새로운 정보 제공</small></div></div>",
        "preview": ""
      },
      {
        "label": "실제 기획 예시",
        "slug": "dungeon-cases",
        "claim": "원작의 사건을 시스템, 퀘스트, 아이템으로 설계하다",
        "body": "<div class=\"choices\" data-group=\"case\"><button aria-pressed=\"true\" data-choice=\"0\">움직이는 갑옷</button><button aria-pressed=\"false\" data-choice=\"1\">켈피 비누</button><button aria-pressed=\"false\" data-choice=\"2\">구출과 재회 · 스포일러</button></div><div data-index=\"0\" data-panel=\"case\"><span class=\"eyebrow\">발견 · Q10–11</span><div class=\"case-triptych\"><article class=\"case-note\"><figure class=\"polaroid\"><img loading=lazy decoding=async alt=\"퀘스트의 이해를 돕기 위한 시각 자료\" class=\"\" src=\"assets/feedback-recovery/stage06/battle.webp\"/><figcaption>퀘스트의 이해를 돕기 위한 시각 자료</figcaption></figure><span class=\"eyebrow\">발견</span><h3>일반 공격의 한계</h3><p>머리와 부속이 떨어져도 움직이는 적을 관찰합니다.</p></article><article class=\"case-note\"><figure class=\"polaroid\"><img loading=lazy decoding=async alt=\"퀘스트의 이해를 돕기 위한 시각 자료\" class=\"\" src=\"assets/feedback-recovery/stage06c/armor-knowledge.webp\"/><figcaption>퀘스트의 이해를 돕기 위한 시각 자료</figcaption></figure><span class=\"eyebrow\">행동</span><h3>마물 지식으로 파훼</h3><p>라이오스의 전문성을 사용해 적의 정체를 파악합니다.</p></article><article class=\"case-note\"><figure class=\"polaroid\"><img loading=lazy decoding=async alt=\"퀘스트의 이해를 돕기 위한 시각 자료\" class=\"\" src=\"assets/feedback-recovery/stage06c/armor-dish.webp\"/><figcaption>퀘스트의 이해를 돕기 위한 시각 자료</figcaption></figure><span class=\"eyebrow\">결과</span><h3>적을 식재료로 전환</h3><p>마물의 정체를 파악하는 캐릭터의 콘셉트가 게임 시스템의 특성으로서 전투의 해결책이 되고, 식재료 확보와 다음 지역 진입으로 이어지도록 설계했습니다.</p></article></div></div><div data-index=\"1\" data-panel=\"case\" hidden=\"\"><span class=\"eyebrow\">동행 · Q12–13</span><div class=\"case-triptych\"><article class=\"case-note\"><figure class=\"polaroid\"><img loading=lazy decoding=async alt=\"퀘스트의 이해를 돕기 위한 시각 자료\" class=\"\" src=\"assets/feedback-recovery/stage06c/kelpie.webp\"/><figcaption>퀘스트의 이해를 돕기 위한 시각 자료</figcaption></figure><span class=\"eyebrow\">발견</span><h3>동료의 과신과 위험</h3><p>켈피 사건을 통해 마물에 대한 애착과 위험을 함께 드러냅니다.</p></article><article class=\"case-note\"><figure class=\"polaroid\"><img loading=lazy decoding=async alt=\"퀘스트의 이해를 돕기 위한 시각 자료\" class=\"\" src=\"assets/feedback-recovery/stage06c/soap-making.webp\"/><figcaption>퀘스트의 이해를 돕기 위한 시각 자료</figcaption></figure><span class=\"eyebrow\">행동</span><h3>재료 가공 방식 재사용</h3><p>마르실 시점에서 요리 미니게임의 재료 가공 방식을 차용해 비누를 만듭니다.</p></article><article class=\"case-note\"><figure class=\"polaroid\"><img loading=lazy decoding=async alt=\"퀘스트의 이해를 돕기 위한 시각 자료\" class=\"\" src=\"assets/v46/soap-item.webp\"/><figcaption>퀘스트의 이해를 돕기 위한 시각 자료</figcaption></figure><span class=\"eyebrow\">결과</span><h3>관계 변화와 보상</h3><p>센시와 마르실의 심리적 거리를 완화하고 정신력 회복 및 식사 보상으로 연결합니다.</p></article></div></div><div data-index=\"2\" data-panel=\"case\" hidden=\"\"><section class=\"inline-seal dungeon-seal\" data-sealed=\"true\"><div class=\"seal-cover\"><span class=\"stamp\">비공개!</span><button aria-controls=\"seal-dungeon\" aria-expanded=\"false\" class=\"seal-sticker\" data-command=\"seal-dungeon\" type=\"button\">눌러서 내용을 확인하세요</button><h3>구출과 재회에 대한 후반부 기록</h3><p>원작 및 기획안의 주요 결말 정보가 포함되어 있습니다.</p><button aria-controls=\"seal-dungeon\" aria-expanded=\"false\" class=\"action seal-toggle\" data-command=\"seal-dungeon\">내용 펼치기</button></div><div class=\"seal-content dungeon-seal-content\" hidden=\"\" id=\"seal-dungeon\"><div class=\"seal-head\"><span>후반부 기록 : 열람 중</span><button aria-controls=\"seal-dungeon\" aria-expanded=\"true\" class=\"action seal-close\" data-command=\"seal-dungeon\">다시 숨기기</button></div><div class=\"story-pair\"><figure class=\"\"><img loading=lazy decoding=async alt=\"금기 마법진 컨셉 일러스트\" class=\"\" src=\"assets/proposal-expansion/ritual.webp\"/><figcaption>금기 마법진 컨셉 일러스트</figcaption></figure><figure class=\"\"><img loading=lazy decoding=async alt=\"목적 완수 및 파티 재회 컨셉 일러스트\" class=\"\" src=\"assets/feedback-recovery/stage06d/reunion.webp\"/><figcaption>목적 완수 및 파티 재회 컨셉 일러스트</figcaption></figure></div><div class=\"flow dungeon-steps\"><div><b>01</b><strong>드래곤 토벌과 금기 마법</strong><small>고난도의 전투와 금기시된 마법을 통한 파린의 소생으로 파티 전체의 분위기가 높은 긴장감을 띄도록 합니다.</small></div><div><b>02</b><strong>파린과의 재회 및 휴식</strong><small>미심쩍은 구석이 남아있지만 토벌의 긴장을 해소하고 휴식하는 재료손질, 식사, 재회의 반가움 등을 미니게임과 컷씬으로 풀어냅니다.</small></div><div><b>03</b><strong>불안의 재발과 파린의 실종</strong><small>수면 단계 중 파린의 실종을 추적하는 이벤트를 추가하여 플레이어의 몰입감과 경험을 강화합니다.</small></div></div></div></section></div>",
        "preview": ""
      }
    ]
  }
];
