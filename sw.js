/* POUR ARCHIVE 서비스워커 v104 (2027-01-02)
 *  v104 — 2027-01-02 토탈DB(원두 572 · 장비 753 · 블렌딩 99 + REGION_EN 4개: 브룬카·페리하·마우이·카우) ·
 *        신규 원두 28(L1 · 농장 20 + 네이버 8 · conflict_flag 6) · 연결 19 · 신규 장비 6(그라인더 2 · 수동머신 2 · 바스켓 1 · 저울 1 Decent Open Scale 프로토콜공개) ·
 *        설정 맨 하단 `POUR ARCHIVE · v104`(4개 국어) · 앱 셸 변경 → 캐시 v104-2027-01-02
 *  v103 — 2027-01-01 유량·채널링 판정 보정(기종 무관 — 안정 추출 시작 전 고립 단일 스파이크는 채널링 제외 + peak·CV 계산에서 배제 · CV 는 ±0.75초 이동평균) ·
 *  v103 — 2027-01-01 유량·채널링 판정 보정(기종 무관 — 안정 추출 시작 전 고립 단일 스파이크는 채널링 제외 + peak·CV 계산에서 배제 · CV 는 ±0.75초 이동평균) ·
 *        #view-note(방금 추출 직후 화면) 하단 Android 내비게이션 바 여백(v99 상세와 같은 계열) · 추출 분석 라벨 `.ana-row .k` 줄바꿈 방지(nowrap) ·
 *        2027-01-01 토탈DB(원두 544 · 장비 747 · 블렌딩 99 + REGION_EN 3개) ·
 *        설정 맨 하단 `POUR ARCHIVE · v103`(4개 국어) · 앱 셸 변경 → 캐시 v103-2026-12-31
 *  v102 — 2026-12-31 개인 블렌딩 카드 평가 노트(.bean-est) 접기/펼치기(기본 접힘 — 헤더 + 1줄 요약, 누르면 5개 섹션 펼침 · openBeanEst 기억) ·
 *  v102 — 2026-12-31 개인 블렌딩 카드 평가 노트(.bean-est) 접기/펼치기(기본 접힘 — 헤더 + 1줄 요약, 누르면 5개 섹션 펼침 · openBeanEst 기억) ·
 *        원두 편집 DB 안내 문구 정본화 `산지 515종 (출처 URL 454)`(검증 218 · 후보 297 제거 · 카탈로그 source_urls 집계) ·
 *        설정 맨 하단 `POUR ARCHIVE · v102`(4개 국어) · 앱 셸 변경 → 캐시 v102-2026-12-31
 *  v101 — 2026-12-31 디개싱 네이티브 푸시 2회 예약(D-1 하루 전 + D-Day 완료일 당일 · 기기 로컬 시각) ·
 *        설정에 `디게싱 알람 시각`(DB.prefs.degasAlarmTime · HH:MM 24시간 · 기본 09:00 · 4개 국어) 추가 — 변경하면 알람 켠 원두 전체를 새 시각으로 재예약 +
 *        안내 토스트 · 원두 시트 안내 문구도 설정 시각 표시 · 예약 id = 810000 + slot*2 (+1 = D-1) · 지난 시각은 예약 안 함 ·
 *        수확기간 표기 통일(생산지 기준 · 현재 달 기준 아님) — 원두 편집 필터 `🌱 수확기간` · 원두 카드/상세/검색 배지 `🌱 수확기간 X월~Y월`
 *        (단일 수확·연 2회 5개국·인도 품종별 매핑 · harvest_label 없으면 숨김) ·
 *        설정 맨 하단 `POUR ARCHIVE · v101`(4개 국어) · 앱 셸 변경 → 캐시 v101-2026-12-31
 *  v100 — 2026-12-31 인라인 `✏️ 노트 수정` 점수를 추출 시 노트와 같은 0~10 슬라이더로 통일 (v93~v99 의 1~5 버튼이 6~10점·0점을 5·1로 잘라 저장하던 버그 수정 · 기존 저장값 그대로 표시·저장 · 기본값 5) ·
 *        설정 맨 하단 `POUR ARCHIVE · v100`(4개 국어) · 앱 셸 변경 → 캐시 v100-2026-12-31
 *  v99 — 2026-12-31 디개싱 네이티브 푸시 알림(@capacitor/local-notifications 9.0.1 · POST_NOTIFICATIONS · channel degas-alerts · 완료일 오전 9시 로컬 알림, 웹 Notification fallback 유지) ·
 *        추출 기록 상세(.log-body) 하단 버튼 여백(safe-area + 24px 최소) · 원두 카드 `· 20g` 표기 제거(기본 도징 20g 로직은 유지) ·
 *        버그 신고 웹훅 URL 연결(BUG_REPORT_APP_VERSION v99) · 계산식 5영역(RATIO·FLOW_RATE·PREINFUSION_TIME·ICE_CHILLING_BALL·ROUNDING_CONVERSION) 가드 스모크 회귀 ·
 *        설정 맨 하단 `POUR ARCHIVE · v99`(4개 국어) · 앱 셸 변경 → 캐시 v99-2026-12-31
 *  v98 — 2026-12-31 무손실 WebP 전환 — 런타임 PNG 231장(측면 카툰 181 · 항공뷰 25 · 홈 18 · 브랜드/아이콘 7) → lossless WebP(exact=True, 픽셀 동일 · 알파 유지) ·
 *        아카(arca 196장)·드리퍼(drippers 18파일) 제외 · 경로 참조 .webp 갱신(GEAR_IMAGES·GEAR_TOP_DIR·DRIPPER_ART·manifest·CORE_ASSETS·head 아이콘) ·
 *        설정 맨 하단 `POUR ARCHIVE · v98`(4개 국어) · 앱 셸 변경 → 캐시 v98-2026-12-31
 *  v97 — 2026-12-31 버그 신고 / 문의 (l_bug_report) — 설정 '도움말' 블록 [버그 신고 / 문의] → 인라인 시트 #bugReportModal(내용 · 답장 받을 이메일(선택) · 진단 정보 미리보기) ·
 *        진단 정보(앱 버전·OS·기기/화면 크기·연결 저울·언어)를 체크박스 없이 항상 본문에 함께 첨부 · BUG_REPORT_WEBHOOK_URL 이 비어 있으면 mailto:oeedd1242@gmail.com fallback,
 *        URL(Apps Script 웹 앱 /exec)을 넣으면 fetch POST 바로 전송(스크립트 work/v97-prep/bug-report-apps-script.gs · 설치 work/v97-prep/bug-report-setup.md) · 4개 국어 i18n +
 *        설정 맨 하단 `POUR ARCHIVE · v97`(4개 국어) · 앱 셸 변경 → 캐시 v97-2026-12-31
 *  v96 — 2026-12-30 저울 진단 로그 날짜(MM-DD) 표기 · 샘플 기종(proto) 기록·표시 · 다른 저울 연결 시 이전 기기 로그 초기화(deviceName/protocol 스냅샷) ·
 *        에스프레소 채널링 오판 방어(추출 전 1회성 급등 뒤 유량 0 복귀·무게 수평이면 제외 · 실제 추출 중 6 g/s 이상은 그대로 감지) ·
 *        기록 상세 그래프 우상단 g/s 단위 라벨과 최상단 눈금 숫자 겹침 해소(별도 위쪽 줄) ·
 *        타임모어 닷 복합 패킷(A5 5A 프레임 2개 이상) 분리 파싱 — 무게 담은 마지막 유효 프레임 반환 · 설정 맨 하단 `POUR ARCHIVE · v96`(4개 국어) · 앱 셸 변경 → 캐시 v96-2026-12-30
 *  v95 — 2026-12-30 산지별 수확기(원산지) 캘린더 — db/seasonality_calendar.json 신규(25개국: 주요 19 + 참고 6 · PDF v2.3 p.18~22, USDA FAS · AFCA · Mercanta · Cafe Imports · Sucafina 교차 확인) ·
 *        원두 490종 중 25개국 매칭 461종에 harvest_months · harvest_label 2필드 추가(기존 필드·검증상태·conflict_flag 그대로) ·
 *        원두 DB '🌱 수확 중' 배지(현재 월이 원산지 수확기) · '🌱 수확 중' 이번 달 수확 산지 필터 · 원두 상세 '수확 시기 · …' 한 줄(+참고 산지 참고·소량) ·
 *        ORIGIN_SEASONALITY 인라인 내장 + seasonality_calendar.json fetch 폴백 · 설정 맨 하단 `POUR ARCHIVE · v95`(4개 국어) · 앱 셸·DB 변경 → 캐시 v95-2026-12-30
 *  v94 — 2026-12-30 세로 브루잉 — 저울 프리즈 알약(#btnScaleFreeze)을 .brew-cancel-row 에서 .dial-stage 좌하단(유량 바로 위)로 이동 ·
 *        #scaleFreezeBadge 도 .dial-stage 안 absolute 배치(흐름 밖) · .brew-cancel-row margin 0 + .brew-cancel margin-top 8px(#btnBrewCancel.hidden 이면 세로 공간 0) ·
 *        짧은 세로 화면(≤880px) 위 여백·그래프 높이 소폭 압축(프로파일 그래프가 한 화면에) · 설정 맨 하단 `POUR ARCHIVE · v94`(4개 국어) · 앱 셸 변경 → 캐시 v94-2026-12-30
 *  v93 — 2026-12-30 토탈DB 갱신본 반영 + v93 로컬 수정 — 원두 490종(470 + 신규 L1 20: 아프리카 순환 13 + 발굴 단서 7 · 새 국가 잠비아 🇿🇲·남아프리카공화국 🇿🇦 · L1 273 · L2 141 · L3 76) ·
 *        et-abaya·et-anferara·et-koke L2→L1_UNVERIFIED 강등+conflict_flag CONFLICT(마스터 확정 집행 · br-pantano 보류 유지) · alias 보존 2(et-mate-matiwos·et-mitiku-kawiso) ·
 *        장비 724종(709 + 15: 그라인더 4 Zerno Z2·Varia EVO Hybrid Gen2·DF64 CF64V·Wilfa Uniform Evo Solo · 드리퍼·침출 3 Etkin 2-Cup·Pure Over Signature Brew Kit·Wacaco Pipamoka ·
 *        수동머신 3 Superkop·Newton Brua3 Max·Ponte Vecchio Export · 바스켓 1 IMS E&B Lab Superfine B702TH28SF · 저울 1 Atomax Skale II(오픈 SDK 프로토콜공개) · 도구 3 Melodrip·HARIO V60 Drip-Assist·BALMUDA The Kettle) ·
 *        v93 로컬 수정 — 실추출 `총수량` 줄바꿈 · 음용 중 `✏️ 노트 수정` · 아카모드 #arcaSettingBlock·#arcaShimejiModule 비활성화 · 그라인더 rnn 5종 클릭 재환산 · 설정 맨 하단 `POUR ARCHIVE · v93`(4개 국어) ·
 *        스모크 v37-5 자동 영점 테스트 상태 복원 · 앱 셸·DB 변경 → 캐시 v93-2026-12-30
 *  v92 — 2026-12-30 계정 보존 핫픽스 — 계정 상태(DB.account)가 시작·저장·업데이트 과정에서 지워지던 버그 수정 —
 *        계정 코어(normalizeAccountState · ACCT_CODE_RE · ACCT_HASH_ITER · accountNickKey · accountRandomHex · accountBytesToHex)를
 *        데이터·상태 스크립트보다 앞선 accountCore 스크립트로 분리(init() 이 accountModule 평가 전에 돌아도 normalizeDB 가 계정을 null 로 덮지 않음) ·
 *        normalizeDB 방어 폴백(raw.account 가 계정 모양이면 깊은 복사 보존) · mergeStoredIntoDB 에 계정 병합 추가(다른 탭 저장본의 계정 채택 · id 별 병합 ·
 *        currentId 는 저장본 기준 · logsInIdb 분기 포함) · 설정 맨 하단 `POUR ARCHIVE · v92`(4개 국어) · 앱 셸 변경 → 캐시 v92-2026-12-30
 *  v91 — 2026-12-29 아카(ARCA) 49종 투명 PNG 시메지 엔진 · 설정 이중 토글 · 모션 변경 간격 5/10/15초 · 설정 맨 하단 앱 버전 표기 —
 *        v86/v87 임시 벡터 리그(아틀라스·rig-data) 제거 → assets/arca/P01~P49 128×128 투명 PNG 196장(4단계 키포즈) 인라인 메타(window.ARCA_SHIMEJI_META) +
 *        이중 레이어 크로스페이드(img a/b opacity .12s) 시메지 엔진: P01·P05 걷기 · P22 레시피북 전용 · P23 원두·물 전용(03↔04) · P02 뛰기 · P03 카드 틈 점프 ·
 *        P04 8방향 날기(종이비행기 파동 궤적) · P42 수평 고속 비행→P38~P41 착지 연계 · P46→P47 요정 문 워프(틈 빼꼼 변주) · P48 드래그 달랑달랑→낙하 착지 · P49 졸다 터치 깜짝(!!) ·
 *        카드별 행동 P06~P45 · 레이어 pointer-events:none / 스프라이트 영역만 auto(추출 안전 구역은 none) ·
 *        설정: 1차 아카 요정 모드(DB.prefs.arcaMode 기본 ON) + 2차 추출 화면에서도 표시(arcaExtract 기본 OFF · 메인 OFF 시 disabled/dimmed) + 모션 변경 간격 5/10/15초(arcaInterval 기본 10000) ·
 *        OFF 시 rAF 루프 즉시 정지 · 설정 맨 하단 `POUR ARCHIVE · v91`(4개 국어) · i18n 1,721 → 1,735키 · 옛 벡터 리그 프리캐시 제거 → assets/arca 196장 프리캐시 · 캐시 v91-2026-12-29
 *  v90 — 2026-12-29 토탈DB 반영 + 원두 L1 후보 뱃지 — 원두 470종(417 + L1 후보 53 · 중복 4건 제외 · L1 250 · L2 144 · L3 76 · 35개국: 말라위 🇲🇼 · 네팔 🇳🇵 · 라오스 🇱🇦 추가) ·
 *        장비 709종(675 + 34: 그라인더 7 · 드리퍼·침출 8 · 에스프레소 6 · 저울 6 · 도구 7) · L2 4건(et-abaya · et-anferara · et-koke · br-pantano-de-santa-cruz) conflict_flag 부여 ·
 *        앱: verification_status·conflict_flag 로 'L1 후보' 뱃지 · '⚠ 출처 충돌' 칩 · 산지 카운트 분리(검증 220 · 후보 250) · L1 자동 채움 시 미검증 안내 · 새 국가 국기·영문·ISO 매핑 · i18n 1,717 → 1,721키 · 캐시 버전 갱신(v90-2026-12-29)
 *  v89 — 2026-12-29 원두 DB 417종 — 2026-12-29 네이버 원두 수집 추가본 승인분 2종 추가: 에티오피아 예가체프 · 코케허니 et-koke(Koke Washing Station · Heirloom · Honey/내추럴 표기 · 1,800~2,100m · L2_CROSS_CHECKED) ·
 *        브라질 세하도 · 판타노 데 산타크루즈 br-pantano-de-santa-cruz(지역 대표 region_rep · 800~1,300m · Natural · L2_CROSS_CHECKED) ·
 *        아바야 게이샤 3건은 기존 et-abaya 중복 · 오티스 게이샤 블렌드 1건 보류 · index.html 변동 없음 · 실기기가 새 DB JSON 을 받아오도록 캐시 버전 갱신(v89-2026-12-29)
 *  v88 — 2026-12-29 원두 DB 415종 — 2026-12-29 마스터 요청 2종 추가: 에티오피아 서구지 · 아바야(et-abaya) · 구지 · 안페라라(et-anferara),
 *        에센티아 팩토리 구매 원두(상품 상세 캡처 + 생두 수입·유통·로스터리 교차 · L2_CROSS_CHECKED · 중분류 '구지' · 품종 Heirloom · Natural/Washed) ·
 *        아바야는 유통명 Abaya Gesha(실제 품종 Heirloom — 구매처 공지) · 실기기가 새 앱 셸을 받도록 캐시 버전 갱신(v88-2026-12-29)
 *  v87 — 2026-12-29 세로 상태바 숨김 + 아카(ARCA) 박스 안쪽 모서리 빼꼼 — Android MainActivity 세로 기본 모드에서 상단 상태바(statusBars)만 숨기고
 *        하단 내비게이션 바(navigationBars)는 유지(가로는 기존처럼 systemBars 전체 숨김 · BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE · Android 10 이하 legacy 플래그도 상태바만 FULLSCREEN) ·
 *        아카(ARCA) SD 홈 루프 v3 — HomePeek 을 박스 바깥 → 박스 '안쪽' 모서리(옆면과 하단이 맞닿는 내부 코너)로: 클립 cardInside(카드 둥근 사각형 안쪽 1px 인셋)만 표시,
 *        현재 카드 안쪽 하단 모서리로 내려가 카드 밖으로 쏙 사라졌다가 반대 카드 안쪽 하단 모서리 안으로 들어오며 얼굴·손 빼꼼 · ④ HomeWrite 첫 상승도 cardInside 클립(머리끝이 상단 테두리에 닿으면 해제) ·
 *        아틀라스·rig-data.json(v2) 변경 없음 · 실기기가 새 앱 셸을 받도록 캐시 버전 갱신(v87-2026-12-29)
 *  v86 — 2026-12-29 아카(ARCA) SD 홈 루프 v2 배포 — 홈 화면 카드 위에 아카 요정 가이드(2D 파츠 관절 캔버스 · 4단계 루프: 걸터앉기→빗자루질→빼꼼→노트 기록) ·
 *        아틀라스 assets/arca-rig/arca-rig-atlas.webp(512×512) + rig-data.json(v2): 크기 40%(U0 0.076) · 입 4종 정중앙 보정 · 빼꼼 = 카드 하단 모서리 숨기/빼꼼 ·
 *        빗자루질 팔·손 앞쪽 z-order · 걸터앉기 팔 앞쪽 배치 · 빗자루 손잡이 오른손목 앵커 · rig-data·아틀라스 오프라인 프리캐시 포함
 *        설정 › '아카 요정 가이드' 토글(DB.prefs.arcaGuide 기본 ON · 홈에서만 표시 · 장비/원두 등록창·설정·추출 중 숨김 · prefers-reduced-motion 시 숨김) ·
 *        i18n 사전 아카 키 5개 추가(1,712 → 1,717키 · 4개 국어) · 실기기가 새 앱 셸을 받도록 캐시 버전 갱신(v86-2026-12-29)
 *  v85 — 2026-12-29 핫픽스 3종 + DB 취합 — ① 평가 노트 화면 가로 밀림 수정: html·body overflow-x hidden(지원 시 clip)·max-width 100% +
 *        .meta-grid·.meta-cell·.ana-*(.ana-row·.ana-row b·.ana-line 등)·향미 칩/강도(.sf)·점수 슬라이더(.scorerow·range)·메모 min-width:0·max-width:100%·overflow-wrap:anywhere 보정
 *        ② 가로모드 전체화면 몰입(Android MainActivity — ORIENTATION_LANDSCAPE 에서 상태바·내비게이션 바 숨김, 세로 복귀 시 표시 · BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE)
 *        ③ '무게 수신 중단' 과잉 판정 수정 — 에스프레소 초반 프리인퓨전(첫 방울 전 disp<0.5g · 시작 15초 안)은 flowfrozen 으로 판정하지 않고,
 *        추출 종료·저장 시 무게가 정상 복구되어 끝까지 추출됐으면 weightStall 해제(weightStallForLog · 종료 시점 stallReason 이 남은 세션은 기존대로 측정 데이터 부족)
 *        + 2026-12-29 DB — 원두 413종(+L3 1 pa-finca-el-pergamino) · 장비 675(드리퍼·침출 237 · 그라인더 163 · 에스프레소 102 · 도구 157 · 저울 16) ·
 *        로스터리 블렌딩 96(+20 북미) · 생수 35(+5 북미) · 추천 프로파일 43(브루잉 29+샷 14) · weber-eg-1 notes 갱신 · 실기기가 새 앱 셸을 받도록 캐시 버전 갱신(v85-2026-12-29)
 *  v84 — 2026-12-29 잔여 다국어·가로 넘침 전수 수정 + 저울 프리즈 — 에스프레소 추출 화면(6초·[샷 시작] 안내·Target 36g·압력은 기록 안 함·샷 · +36g)·평가 노트(실제 샷 시간·PI 6초 합산·늦음)·스마트 레시피 추천 시트(REC_* 문구·추천 드리퍼 영문명)·추출 관리 빈 상태(에스프레소 레시피가 없습니다.) 4개 국어 번역,
 *        평가 노트·추천 시트의 390px 가로 넘침(520px) 원인 `.ana-row b{white-space:nowrap}` 수정 · 블렌딩 등록 시트 Process 표시값 4개 국어(Blend·ブレンド·綜合配方, 저장 정본 '블렌드' 유지) · Brewer/Roast 배지 장비 등록명(괄호 없는 한글명) 영문 카탈로그 매칭 + 배전도 4개 국어 · 저울 연결 토스트·상태 배지·가드·자동 영점 안내 번역
 *        대기 취소 가로 `#edStart`(Cancel wait·待機キャンセル·取消等待) · 대기 중 문구(#pourArmHint·#btnBrewCancel·샷 대기/완료) · 추출 완료 모달 상태 라벨(` · 컷`/`· 완료`)
 *        저울 프리즈 신규 — 추출 중 탭 토글(세로 `#btnScaleFreeze` · 가로 `#edFreeze` pill, Freeze Scale·スケール固定·秤重鎖定) + 자동 1.5초(밸브 닫힘→열림 전환·전환 ±2초 급상승 스파이크) 시 무게·유량만 홀드(타이머는 계속, 그래프·최종 무게에서 스파이크 제외) · 배지 `#scaleFreezeBadge`/`#edFreezeBadge` · i18n 사전 1,581키 → 1,712키 · 실기기가 새 앱 셸을 받도록 캐시 버전 갱신(v84-2026-12-29)
 *  v83 — 2026-12-28 디개싱 기본 일수 상향 + 개인 블렌딩 배전 편차 보정 — `ROAST_STEPS.days` 에스프레소·브루잉 공용 현실 기준(#95 16 · #85 15 · #75 14 · #65 11 · #55 9 · #45 8 · #35 7 · #25 6일),
 *        개인 블렌딩 자동 추천 = 구성 원두 배전도 기본 일수의 비율(pct) 가중 평균(반올림) + 배전 편차 보정(Agtron 최대–최소 ≥30→+3일 · ≥20→+2일 · ≥10→+1일 · <10→+0일) — 예 '체리 카라멜' 풀시티 #45 8일×40% + 미디엄 #75 14일×60% = 가중 평균 12일 + 편차 보정 3일 = 15일
 *        원두 시트 디개싱 미리보기(#bDegasPreview)·추천 칩(#bDegasChips)·원두 카드에 계산 근거 표시('가중 평균 12일 + 배전 편차 보정 3일 = 15일', 4개 국어 i18n), 사용자가 직접 입력·수정한 값(degasAuto:false)은 존중
 *        실기기 v82 테스트 캡처 미번역 전수 수정(4개 국어) — 브루잉 세로·가로 동적 단계·상태·배전도 문구, 장비 등록 카드·배지·☆ 메인 사용·눌러서 상세 보기 ›·저울, 국가·로스터리·지역·농장 드롭다운, 설정 '기록 {n}건 · IndexedDB 보관 중', 추출 관리·레시피·기록·평가 카드
 *        외국어 모드(en · ja · zh-Hant) DB 고유명사 영문 통일 — 장비명(gearEnName — 카탈로그 영문명/브랜드·모델), 국가·로스터리·지역·농장 표시 textContent(저장 값은 한국어 유지) · i18n 사전 1,258키 → 1,581키
 *        Android 뒤로가기 종료 모달(app-bridge.js trText) 4개 국어 적용 — 앱 종료 / POUR ARCHIVE를 종료할까요? / 종료 · 실기기가 새 앱 셸을 받도록 캐시 버전 갱신(v83-2026-12-28)
 *  v82 — 2026-12-28 앱 내 4개 국어(한국어 · English · 日本語 · 繁體中文) i18n — 기기 언어 자동 감지(auto) + 설정 › 언어 선택기(자동/한국어/English/日本語/繁體中文),
 *        선택 즉시 전체 UI 재렌더링 · localStorage(pourstudio.v1 prefs.lang) 저장 · <html lang> 동기화, 1,258키 번역 사전 인라인 내장(index.html 단일 파일 · 추가 파일/네트워크 없음 · 오프라인·Capacitor 동작)
 *        UI 문구·토스트·모달·확인창·약관·추천 문구·동적 라벨 번역(en · ja · zh-Hant, DB 고유명사·콘텐츠 원문 유지) · 실기기가 새 앱 셸을 받도록 캐시 버전 갱신(v82-2026-12-28)
 *  v81 — 2026-12-28 원두 DB 412종 — 2026-12-28 원두DB 공유 엑셀 승인분 반영: 신규 L3 3종 `gt-el-socorro`(과테말라 팔렌시아 · 1850m · Geisha · Washed · CoE Guatemala 2025 Exotic Washed 3위 90.65 / 2026 Washed 3위 90.57) · `sv-el-conacaste`(엘살바도르 알로테펙-메타판 · 1400-1800m · Geisha · Natural · CoE El Salvador 2026 Natural 2위 91.48 Presidential) · `cr-rio-blanco`(코스타리카 따라주 · 1950m · Java/Geisha · Washed/Honey · CoE Costa Rica 2026 Washed 1위 91.36)
 *        + 기존 3종 보강(ni-los-alpes · gt-el-morito · ni-el-porvenir) + pe-finca-la-ponderosa 2025 CoE Peru 2위 90.42(2A/2B) 이력·alias 'Finca La Ponderoza' 병기 · 중복 2건(pe-finca-la-ponderoza · pe-finca-la-esperanza-huancas) 신규 행 금지 · L1 14건 보류
 *        함께 배포: 2026-12-28 정기 조사(유럽 집중 11회차) 반영분 — 장비 641→661 · 로스터리 블렌딩 68→76 · 생수 27→30 · 추천 프로파일 26→36 · 원두 409→412 · index.html 변동 없음(v80 그대로) · 실기기가 새 DB JSON 을 받아오도록 캐시 버전 갱신(v81-2026-12-28)
 *  v80 — 2026-12-28 푸어량 부족 경고 기준 5.0g → 3.0g(`POUR_SHORT_G = 3.0`) — 드로다운·대기(rest)·다음 푸어(pour) 공통, 1~2.9g 부족은 정상으로 둔다
 *        메인 문구·초록(#4ADE80) 깜박임(shortPulse)·경고음 1회는 그대로, 이제 3.0~4.9g 부족도 경고 표시 · 실기기가 새 앱 셸을 받도록 캐시 버전 갱신(v80-2026-12-28)
 *  v79 — 2026-12-28 추천 프로파일 `solo-george-peng-wbrc-2025` ↔ 레시피북 `lib-george-2025` 연결(library_id) — 같은 레시피(15g/210g·96→80℃·1:45) 중복 추가 없이 링크
 *        db/recommended_profiles.json 만 변경(index.html·기능·화면 변동 없음) · 실기기가 새 DB JSON 을 받아오도록 캐시 버전 갱신(v79-2026-12-28)
 *  v78 — 2026-12-28 월요일 새벽 4시 대청소(2회차) — 미사용 JS 함수 3개·상수 1개·미사용 지역변수 3개 + 죽은 CSS 규칙 21줄·혼합 셀렉터 죽은 조항 4개 정리
 *        화면·문구·동작·데이터 변경 없음(DB 카탈로그·localStorage·마이그레이션 그대로) · 실기기가 새 앱 셸을 받도록 캐시 버전 갱신(v78-2026-12-28)
 *  v77 — 2026-12-27 P 로고 보정 — `assets/brand/pour-mask.webp` 교체(확정 보정본 pour-mask-clean-fix.png · 482×126 · sha256 872b937a…),
 *        인앱 스플래시·헤더 로고가 새 P 자 마스크를 쓰도록 캐시 버전 갱신(v77-2026-12-27) · 안드로이드 스플래시도 같은 마스크로 재생성 · 기능·DB 변동 없음
 *  v76 — 2026-12-27 원두 DB 409종 — 2026-12-27 클레어 공유 엑셀 (3) 승인분 반영: 신규 `br-fazenda-agua-limpa-campos-altos`(L2 · 브라질 세하도 · 고도 1200m · Arara · CoE Brazil 2025 Wet 1위 91.37) 1종,
 *        기존 7건 L2→L1 환원(에티오피아 3 · 브라질 4) · 에티오피아 3종 고도·품종·ACE Farm Directory 출처 보완(et-basha-bekele 2360m · et-mate-matiwos 2225m · et-mitiku-kawiso 1950m)
 *        장비 641 · 로스터리 블렌딩 68 · 생수 27 · 추천 프로파일 변동 없음
 *        실기기가 새 DB JSON 을 받아오도록 캐시 버전 갱신(v76-2026-12-27)
 *  v75 — 2026-12-27 평가 노트·자유 추출 원두 미지정 유지 — 원두가 빈 기록을 열 때 기본 원두로 자동 채우지 않고 `#noteBean` 맨 위 '원두 선택 안 함' 유지,
 *        원두를 고르지 않아도 맛 태그·점수·메모 저장(표시 '원두 미지정') · 에스프레소 `#espBeanSelect` 선택 동작은 그대로
 *        삭제한 기본 침출 장비 4종이 되살아나지 않도록 `immersionGearV1` 마이그레이션 플래그 즉시 저장(saveDB) + 예전 백업 JSON 복원 시
 *        일회성 마이그레이션 플래그(seedClearedV1·immersionGearV1·immersionSplitV1·immersionSplitFixV2·blendComponentsV1·logCopiesV1) 되돌림 차단
 *        안드로이드 앱 `android:allowBackup="false"` — 앱 업데이트·재설치 시 삭제한 장비·원두가 Android Auto Backup 으로 되살아나지 않음
 *        실기기가 새 앱 셸을 받도록 캐시 버전 갱신(v75-2026-12-27)
 *  v74 — 2026-12-26 세로 푸어(브루잉) 화면 레이아웃 개편 — 드리퍼 원 min(88vw, 332px) 1:1 확대(상단 중앙), 드리퍼 아래 3열 지표 밴드(왼쪽 유량·푸어높이 / 가운데 추출량 / 오른쪽 시간·단계), 라벨 '물높이' → '푸어높이', 가운데 추출량 아래 목표량(/ 145g)은 전 스킨 공통 두 줄 가운데 정렬, 전 스킨 11종 호환(색·발광은 스킨 기존 규칙 유지, neon-tokyo·amber-terminal 넓은 폰트 크기 보정) · 가로 계기판·에스프레소 화면 무영향
 *        실기기가 새 앱 셸을 받도록 캐시 버전 갱신(v74-2026-12-26)
 *  v73 — 2026-12-26 원두 미선택 레시피 표시(`—`) — 기본 원두가 남아 있어도 자동 표시하지 않고, 시트에서 원두를 비우면 noBean:true · 추천 메모 '원두 미선택 — 배전도 기준 추천'
 *        스마트 추천 물높이를 드리퍼 고정값 대신 배전도·드리퍼(원추형/평면형)·핸들링 계산식으로 산출(라이트 4~5cm · 풀시티 2~3cm · 드로다운 —)
 *        에스프레소 PI 초 ↔ 압력 프로파일링 연동 — #rPiSec 입력 시 PI 구간·PI 압력(3 bar)·lateSec 보정·요약 즉시 갱신, 아래 #rPpPiSec 수정 시 위 PI 초 동기화(양방향), 저장 시 r.piSec = pressureProfile.piSec, 추출 화면 압력 곡선 반영
 *        실기기가 새 앱 셸을 받도록 캐시 버전 갱신(v73-2026-12-26)
 *  v72 — 2026-12-26 일반 칼리타 웨이브 스틸 155 S(kalita-wave-155-s) · 185 S(kalita-wave-185-s) 추가 — 장비 641종(드리퍼 194)
 *        전용 측면 카툰 assets/gear/kalita-wave-s.webp 신규(GEAR_SIDE_GROUPS 'kalita-wave-s' — 츠바메/동의 'kalita-wave-metal' 과 분리) · 항공뷰 'kalita-wave' 그룹에 2종 추가
 *        실기기가 새 앱 셸을 받도록 캐시 버전 갱신(v72-2026-12-26)
 *  v71 — 2026-12-26 무기명 간편 회원가입·약관(전문 보기 포함)·설정「내 정보」·계정코드 발행/재발행·복구 카드 PNG 내보내기(오프라인 QR)·로그인/계정코드 복구
 *        실기기가 새 앱 셸을 받도록 캐시 버전 갱신(v71-2026-12-26)
 *  v70 — 2026-12-26 안정성 P0 3건: ① 기록 IDB 로드 완료 전 저장 시 기록 전체 소실 방지(로드 게이트) ② 워치독 리베이스 시 푸어 누적 무게 0 리셋 방지(표시 무게 보존)
 *        ③ 손상 JSON 격리 실패 시 원본 보호(내보내기/새로 시작 선택까지 저장 중단) — 기본 원두 0종·기본 정수물 1종(가정용 정수기) · 네이티브 앱 안내 문구 분기
 *        실기기가 새 앱 셸을 받도록 캐시 버전 갱신(v70-2026-12-26)
 *  v69 — 2026-12-26 공유 엑셀 반영: 원두 408종(+12 — 브라질 2·과테말라 3·파나마 2·코스타리카 2·콜롬비아 1·페루 1·미국 1 · L3 1·L2 2·L1 9) — 장비 639·로스터리 블렌딩 68·추천 프로파일 26·생수 27 변동 없음
 *        실기기가 새 DB JSON 을 받아오도록 캐시 버전 갱신(v69-2026-12-26)
 *  v68 — 2026-12-26 DB 반영: 장비 639종(기타도구 +11 — SIBARIST BOOSTER 5종 · SOY 세즈베 4종 · STC I Pro 2종) · 원두 396종(+56 — 르완다 15·에티오피아 10·예멘 9·DRC 8·부룬디 6·우간다 4·탄자니아 3·케냐 1) · 로스터리 블렌딩 68종(+1 Tasty Coffee Christmas Blend 2027) · 추천 프로파일 26건(+2 세즈베/이브릭)
 *        실기기가 새 DB JSON 을 받아오도록 캐시 버전 갱신(v68-2026-12-26)
 *  v67 — 2026-12-26 스마트 추천 고도화: 스페셜(카스야 악마의 스위치·온도 드롭) 추천 제외 — 밸브형은 표준 50:50 하이브리드(시티 이상) / 완전 침지(라이트)만,
 *        추천 설명 카드·메모를 실제 생성 단계와 같은 문구로 통일(2초 '밸브 닫기' 단계 제거 · 2차 푸어(닫힘)·☑ 침출로 일원화) · 단계 시작 시각 동기화(앞 종료와 이어지는 행은 앞 종료 수정 시 시작이 따라옴)
 *        실기기가 새 앱 셸을 받도록 캐시 버전 갱신(v67-2026-12-26)
 *  v66 — 2026-12-25 DB 반영: 장비 628종(그라인더·드리퍼 +8) · 원두 340종(+8) · 로스터리 블렌딩 67종(+15) · 생수 27종(+1) · 추천 프로파일 24건(+4)
 *        실기기가 새 DB JSON 을 받아오도록 캐시 버전 갱신(v66-2026-12-25)
 *  v65 — 2026-12-24 로스터리 블렌딩 반영: 인도네시아 Anomali Coffee 2종(콥수스 블렌드 · 블랙 펄) — 로스터리 블렌딩 50→52종
 *  v64 — 2026-12-24 원두 DB 반영: 원두 332종(남미 33 + 아시아·오세아니아 6 + `et-alo-coffee-coe2021` 랏) · 추천 프로파일 20건
 *  v63 — 가로 계기판 오른쪽 단계 칸(.ed-side)의 `g` 디센더 잘림 수정: .ed-target line-height 1.32·padding-bottom 2px·overflow-y visible,
 *        .ed-stepname/.ed-hnd line-height 여유, .ed-side 우측 12px 안쪽 여백
 *  v62 — 일반 투과식 레시피(침출 단계 없음 · e.g. 테츠 카스야 10-푸어)의 빈 구간을 '대기'로 표시하고
 *        레시피북 카드·추출 화면 단계 목록·배너/오버레이에서 밸브 배지(🔓 열림/🔒 닫힘)를 표시하지 않는다
 *  v61 — iOS / Bluefy 화면 자동 확대 방지(viewport·touch-action manipulation·입력 16px·핀치 가드)
 *        테츠 카스야 4:6 분쇄도 930μm(C40 약 31클릭) 정정 + 10-푸어(Multi-Pour · 1200μm · 96℃) 신규
 *  v60 — 가로 계기판: 푸어 중 침출(🔒)·밸브 열기(🔓)는 중앙 오버레이 대신 g 아래 1줄 배너(#edValveBanner)
 *        다음 푸어 대기(rest)·드로다운은 중앙 오버레이 유지 (밸브 연 채 대기면 오버레이 + 배너 함께)
 *  - 앱 셸(HTML·매니페스트): 버전별 APP_CACHE · Network-First + 타임아웃(느리면 캐시 폴백)
 *  - 정적 자산(아이콘·스킨)과 DB JSON 8종: 버전과 분리된 ASSET_CACHE(고정 이름) — 새 버전 설치 때
 *    이미 있는 자산은 다시 받지 않아 약 11.3MB 전체 재다운로드를 없앤다.
 *  - DB JSON 은 Network-First(성공 시 ASSET_CACHE 갱신) — 오프라인일 때만 캐시.
 *  - precache 실패는 삼키지 않고 console.warn 으로 남긴다.
 *  - activate 에서 이전 버전 캐시를 정리하고 즉시 제어(clients.claim)한다.
 */
'use strict';

var CACHE_PREFIX = 'pour-archive-';
var LEGACY_CACHE_PREFIXES = ['brew-studio-'];   /* 브랜드 변경 전 캐시도 activate 에서 정리한다 */
var APP_VERSION = 'v104-2027-01-02';
var CACHE_NAME = CACHE_PREFIX + 'v104-2027-01-02';       /* 앱 캐시: 버전마다 새로 받음(HTML·매니페스트) */
var ASSET_CACHE = CACHE_PREFIX + 'assets-v1';           /* 자산 캐시: 버전 독립(아이콘·스킨·DB JSON 8종) */
var NETWORK_TIMEOUT_MS = 4000;                           /* Network-First 타임아웃 — 넘기면 캐시로 폴백 */
var DATA_TIMEOUT_MS = 4000;

var APP_ASSETS = ['./', './index.html', './manifest.webmanifest'];
var DB_ASSETS = [
  './db/beans_catalog.json',
  './db/roastery_blends_catalog.json',
  './db/water_catalog.json',
  './db/water_blending_formulas.json',
  './db/gear_catalog.json',
  './db/immersion_recipes.json',
  './db/recommended_profiles.json',
  './db/seasonality_calendar.json'
];
var STATIC_ASSETS = [
  './assets/brand/icon-192.webp', './assets/brand/icon-512.webp', './assets/brand/symbol-mask.webp', './assets/brand/pour-mask.webp', './assets/brand/archive-mask.webp', './assets/home/brewing-icon.webp',
  './assets/skins/paper-grain.svg', './assets/skins/velvet-bg.webp', './assets/skins/velvet-bg-landscape.webp', './assets/skins/neon-bg.webp', './assets/skins/neon-bg-landscape.webp',
  './assets/skins/xmas-knit-bg.webp', './assets/skins/xmas-knit-bg-landscape.webp',
  './assets/skins/xmas-snow-tl.webp', './assets/skins/xmas-snow-tr.webp', './assets/skins/xmas-frost-bl.webp', './assets/skins/xmas-frost-br.webp',
  './assets/skins/xmas-sheet-tl.webp', './assets/skins/xmas-sheet-tr.webp',
  './assets/skins/xmas-snowman.webp', './assets/skins/xmas-bean-snowman.webp', './assets/skins/xmas-holly.webp',
  './assets/skins/xmas-snowflake.svg', './assets/skins/xmas-star.svg',
  './assets/skins/amber-bg.webp', './assets/skins/amber-bg-landscape.webp', './assets/skins/doto-latin.woff2',
  './assets/skins/paper-white-bg.webp', './assets/skins/paper-white-bg-landscape.webp',
  './assets/skins/hanji-bg.webp', './assets/skins/hanji-bg-landscape.webp',
  './assets/skins/sheep-corner-tl.webp', './assets/skins/sheep-corner-tr.webp', './assets/skins/sheep-corner-bl.webp', './assets/skins/sheep-corner-br.webp',
  './assets/skins/sheep-lamb.webp', './assets/skins/sheep-cluster.webp', './assets/skins/sheep-brew.webp', './assets/skins/sheep-splash.webp', './assets/skins/sheep-meihua.webp', './assets/skins/sheep-cloud-gold.webp', './assets/skins/sheep-cloud-red.webp', './assets/skins/sheep-flower.webp',
  /* v59 — 항공뷰 신규 3종(칼리타 웨이브 · 하리오 V60 알파 · UFO 세라믹). 나머지 항공뷰는 cacheFirst 런타임 캐시 */
  './assets/gear-top/kalita-wave.webp', './assets/gear-top/hario-alpha.webp', './assets/gear-top/ufo-ceramic.webp',
  /* v91 — 아카(ARCA) 시메지 49종 PNG 196장(128×128 · P01~P49 × 4단계) · 오프라인 캐시 */
  './assets/arca/P01/P01_01_ready.png', './assets/arca/P01/P01_02_prep.png', './assets/arca/P01/P01_03_move.png', './assets/arca/P01/P01_04_target.png',
  './assets/arca/P02/P02_01_ready.png', './assets/arca/P02/P02_02_prep.png', './assets/arca/P02/P02_03_move.png', './assets/arca/P02/P02_04_target.png',
  './assets/arca/P03/P03_01_ready.png', './assets/arca/P03/P03_02_prep.png', './assets/arca/P03/P03_03_move.png', './assets/arca/P03/P03_04_target.png',
  './assets/arca/P04/P04_01_ready.png', './assets/arca/P04/P04_02_prep.png', './assets/arca/P04/P04_03_move.png', './assets/arca/P04/P04_04_target.png',
  './assets/arca/P05/P05_01_ready.png', './assets/arca/P05/P05_02_prep.png', './assets/arca/P05/P05_03_move.png', './assets/arca/P05/P05_04_target.png',
  './assets/arca/P06/P06_01_ready.png', './assets/arca/P06/P06_02_prep.png', './assets/arca/P06/P06_03_move.png', './assets/arca/P06/P06_04_target.png',
  './assets/arca/P07/P07_01_ready.png', './assets/arca/P07/P07_02_prep.png', './assets/arca/P07/P07_03_move.png', './assets/arca/P07/P07_04_target.png',
  './assets/arca/P08/P08_01_ready.png', './assets/arca/P08/P08_02_prep.png', './assets/arca/P08/P08_03_move.png', './assets/arca/P08/P08_04_target.png',
  './assets/arca/P09/P09_01_ready.png', './assets/arca/P09/P09_02_prep.png', './assets/arca/P09/P09_03_move.png', './assets/arca/P09/P09_04_target.png',
  './assets/arca/P10/P10_01_ready.png', './assets/arca/P10/P10_02_prep.png', './assets/arca/P10/P10_03_move.png', './assets/arca/P10/P10_04_target.png',
  './assets/arca/P11/P11_01_ready.png', './assets/arca/P11/P11_02_prep.png', './assets/arca/P11/P11_03_move.png', './assets/arca/P11/P11_04_target.png',
  './assets/arca/P12/P12_01_ready.png', './assets/arca/P12/P12_02_prep.png', './assets/arca/P12/P12_03_move.png', './assets/arca/P12/P12_04_target.png',
  './assets/arca/P13/P13_01_ready.png', './assets/arca/P13/P13_02_prep.png', './assets/arca/P13/P13_03_move.png', './assets/arca/P13/P13_04_target.png',
  './assets/arca/P14/P14_01_ready.png', './assets/arca/P14/P14_02_prep.png', './assets/arca/P14/P14_03_move.png', './assets/arca/P14/P14_04_target.png',
  './assets/arca/P15/P15_01_ready.png', './assets/arca/P15/P15_02_prep.png', './assets/arca/P15/P15_03_move.png', './assets/arca/P15/P15_04_target.png',
  './assets/arca/P16/P16_01_ready.png', './assets/arca/P16/P16_02_prep.png', './assets/arca/P16/P16_03_move.png', './assets/arca/P16/P16_04_target.png',
  './assets/arca/P17/P17_01_ready.png', './assets/arca/P17/P17_02_prep.png', './assets/arca/P17/P17_03_move.png', './assets/arca/P17/P17_04_target.png',
  './assets/arca/P18/P18_01_ready.png', './assets/arca/P18/P18_02_prep.png', './assets/arca/P18/P18_03_move.png', './assets/arca/P18/P18_04_target.png',
  './assets/arca/P19/P19_01_ready.png', './assets/arca/P19/P19_02_prep.png', './assets/arca/P19/P19_03_move.png', './assets/arca/P19/P19_04_target.png',
  './assets/arca/P20/P20_01_ready.png', './assets/arca/P20/P20_02_prep.png', './assets/arca/P20/P20_03_move.png', './assets/arca/P20/P20_04_target.png',
  './assets/arca/P21/P21_01_ready.png', './assets/arca/P21/P21_02_prep.png', './assets/arca/P21/P21_03_move.png', './assets/arca/P21/P21_04_target.png',
  './assets/arca/P22/P22_01_ready.png', './assets/arca/P22/P22_02_prep.png', './assets/arca/P22/P22_03_move.png', './assets/arca/P22/P22_04_target.png',
  './assets/arca/P23/P23_01_ready.png', './assets/arca/P23/P23_02_prep.png', './assets/arca/P23/P23_03_move.png', './assets/arca/P23/P23_04_target.png',
  './assets/arca/P24/P24_01_ready.png', './assets/arca/P24/P24_02_prep.png', './assets/arca/P24/P24_03_move.png', './assets/arca/P24/P24_04_target.png',
  './assets/arca/P25/P25_01_ready.png', './assets/arca/P25/P25_02_prep.png', './assets/arca/P25/P25_03_move.png', './assets/arca/P25/P25_04_target.png',
  './assets/arca/P26/P26_01_ready.png', './assets/arca/P26/P26_02_prep.png', './assets/arca/P26/P26_03_move.png', './assets/arca/P26/P26_04_target.png',
  './assets/arca/P27/P27_01_ready.png', './assets/arca/P27/P27_02_prep.png', './assets/arca/P27/P27_03_move.png', './assets/arca/P27/P27_04_target.png',
  './assets/arca/P28/P28_01_ready.png', './assets/arca/P28/P28_02_prep.png', './assets/arca/P28/P28_03_move.png', './assets/arca/P28/P28_04_target.png',
  './assets/arca/P29/P29_01_ready.png', './assets/arca/P29/P29_02_prep.png', './assets/arca/P29/P29_03_move.png', './assets/arca/P29/P29_04_target.png',
  './assets/arca/P30/P30_01_ready.png', './assets/arca/P30/P30_02_prep.png', './assets/arca/P30/P30_03_move.png', './assets/arca/P30/P30_04_target.png',
  './assets/arca/P31/P31_01_ready.png', './assets/arca/P31/P31_02_prep.png', './assets/arca/P31/P31_03_move.png', './assets/arca/P31/P31_04_target.png',
  './assets/arca/P32/P32_01_ready.png', './assets/arca/P32/P32_02_prep.png', './assets/arca/P32/P32_03_move.png', './assets/arca/P32/P32_04_target.png',
  './assets/arca/P33/P33_01_ready.png', './assets/arca/P33/P33_02_prep.png', './assets/arca/P33/P33_03_move.png', './assets/arca/P33/P33_04_target.png',
  './assets/arca/P34/P34_01_ready.png', './assets/arca/P34/P34_02_prep.png', './assets/arca/P34/P34_03_move.png', './assets/arca/P34/P34_04_target.png',
  './assets/arca/P35/P35_01_ready.png', './assets/arca/P35/P35_02_prep.png', './assets/arca/P35/P35_03_move.png', './assets/arca/P35/P35_04_target.png',
  './assets/arca/P36/P36_01_ready.png', './assets/arca/P36/P36_02_prep.png', './assets/arca/P36/P36_03_move.png', './assets/arca/P36/P36_04_target.png',
  './assets/arca/P37/P37_01_ready.png', './assets/arca/P37/P37_02_prep.png', './assets/arca/P37/P37_03_move.png', './assets/arca/P37/P37_04_target.png',
  './assets/arca/P38/P38_01_ready.png', './assets/arca/P38/P38_02_prep.png', './assets/arca/P38/P38_03_move.png', './assets/arca/P38/P38_04_target.png',
  './assets/arca/P39/P39_01_ready.png', './assets/arca/P39/P39_02_prep.png', './assets/arca/P39/P39_03_move.png', './assets/arca/P39/P39_04_target.png',
  './assets/arca/P40/P40_01_ready.png', './assets/arca/P40/P40_02_prep.png', './assets/arca/P40/P40_03_move.png', './assets/arca/P40/P40_04_target.png',
  './assets/arca/P41/P41_01_ready.png', './assets/arca/P41/P41_02_prep.png', './assets/arca/P41/P41_03_move.png', './assets/arca/P41/P41_04_target.png',
  './assets/arca/P42/P42_01_ready.png', './assets/arca/P42/P42_02_prep.png', './assets/arca/P42/P42_03_move.png', './assets/arca/P42/P42_04_target.png',
  './assets/arca/P43/P43_01_ready.png', './assets/arca/P43/P43_02_prep.png', './assets/arca/P43/P43_03_move.png', './assets/arca/P43/P43_04_target.png',
  './assets/arca/P44/P44_01_ready.png', './assets/arca/P44/P44_02_prep.png', './assets/arca/P44/P44_03_move.png', './assets/arca/P44/P44_04_target.png',
  './assets/arca/P45/P45_01_ready.png', './assets/arca/P45/P45_02_prep.png', './assets/arca/P45/P45_03_move.png', './assets/arca/P45/P45_04_target.png',
  './assets/arca/P46/P46_01_ready.png', './assets/arca/P46/P46_02_prep.png', './assets/arca/P46/P46_03_move.png', './assets/arca/P46/P46_04_target.png',
  './assets/arca/P47/P47_01_ready.png', './assets/arca/P47/P47_02_prep.png', './assets/arca/P47/P47_03_move.png', './assets/arca/P47/P47_04_target.png',
  './assets/arca/P48/P48_01_ready.png', './assets/arca/P48/P48_02_prep.png', './assets/arca/P48/P48_03_move.png', './assets/arca/P48/P48_04_target.png',
  './assets/arca/P49/P49_01_ready.png', './assets/arca/P49/P49_02_prep.png', './assets/arca/P49/P49_03_move.png', './assets/arca/P49/P49_04_target.png',
];
var CORE_ASSETS = APP_ASSETS.concat(DB_ASSETS).concat(STATIC_ASSETS);

function logPrecacheFailure(url, err) {
  try { console.warn('[SW] precache 실패', url, (err && err.message) || err); } catch (e) {}
  try { self.__precacheFailures = (self.__precacheFailures || []).concat([{ url: url, error: String((err && err.message) || err) }]); } catch (e) {}
}

self.addEventListener('install', function (event) {
  self.skipWaiting();
  event.waitUntil((async function () {
    var failed = 0;
    /* 앱 셸은 버전 캐시에 새로 받는다 */
    var appCache = await caches.open(CACHE_NAME);
    await Promise.all(APP_ASSETS.map(function (url) {
      return appCache.add(new Request(url, { cache: 'reload' })).catch(function (err) { failed++; logPrecacheFailure(url, err); });
    }));
    /* 자산·DB는 버전 독립 캐시 — 이미 있으면 건너뛰어 전체 재다운로드를 막는다 */
    var assetCache = await caches.open(ASSET_CACHE);
    await Promise.all(DB_ASSETS.concat(STATIC_ASSETS).map(async function (url) {
      try {
        var existing = await assetCache.match(url, { ignoreSearch: true });
        if (existing) return;
        var res = await fetch(new Request(url, { cache: 'reload' }));
        if (!res || !res.ok){ failed++; logPrecacheFailure(url, 'HTTP ' + (res ? res.status : 'no response')); return; }
        await assetCache.put(url, res.clone());
      } catch (err) { failed++; logPrecacheFailure(url, err); }
    }));
    if (failed) { try { console.warn('[SW] precache 실패 ' + failed + '건 — 오프라인 첫 설치는 일부 자산이 빠를 수 있음'); } catch (e) {} }
  })());
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.map(function (key) {
          if (key === CACHE_NAME || key === ASSET_CACHE) return null;
          if (key.indexOf(CACHE_PREFIX) === 0 || LEGACY_CACHE_PREFIXES.some(function (p) { return key.indexOf(p) === 0; })) return caches.delete(key);
          return null;
        })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

function isNavigationRequest(request, url) {
  if (request.mode === 'navigate') return true;
  if ((request.headers.get('accept') || '').indexOf('text/html') !== -1) return true;
  return /\.html?$/.test(url.pathname);
}

/* 데이터 파일(db/*.json)은 내용이 자주 바뀐다 — 정적 자산과 같이 Cache-First로 두면 갱신이 막힌다. */
function isDataRequest(url) {
  return /\/db\//.test(url.pathname) || /\.json$/.test(url.pathname);
}

function offlineResponse() {
  return new Response('오프라인 상태입니다. 연결 후 다시 열어 주세요.', {
    status: 503,
    statusText: 'Offline',
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
}

/* Network-First 타임아웃 — 느린 네트워크에서 오래 기다리지 않고 캐시로 폴백 */
function fetchWithTimeout(request, ms) {
  return new Promise(function (resolve, reject) {
    var done = false;
    var ctrl = null;
    try { if (typeof AbortController !== 'undefined') ctrl = new AbortController(); } catch (e) {}
    var timer = setTimeout(function () {
      if (done) return;
      done = true;
      try { if (ctrl) ctrl.abort(); } catch (e) {}
      var err = new Error('network timeout ' + ms + 'ms');
      err.name = 'TimeoutError';
      reject(err);
    }, ms);
    var init = { cache: 'no-store' };
    if (ctrl) init.signal = ctrl.signal;
    var p;
    try { p = fetch(new Request(request, init)); } catch (e) { p = fetch(request, init); }
    Promise.resolve(p).then(function (res) {
      if (done) return;
      done = true; try { clearTimeout(timer); } catch (e) {} resolve(res);
    }, function (err) {
      if (done) return;
      done = true; try { clearTimeout(timer); } catch (e) {} reject(err);
    });
  });
}

function fromCache(cache, request) {
  return cache.match(request, { ignoreSearch: true }).then(function (hit) {
    if (hit) return hit;
    return cache.match('./index.html').then(function (fallback) {
      if (fallback) return fallback;
      return cache.match('./');
    });
  });
}

/* 앱 셸 Network-First: 새 버전이 항상 먼저 보인다. 실패·타임아웃 시 캐시로 폴백. */
function networkFirst(request) {
  return caches.open(CACHE_NAME).then(function (cache) {
    return fetchWithTimeout(request, NETWORK_TIMEOUT_MS).then(function (response) {
      if (response && response.ok) {
        cache.put(request, response.clone()).catch(function () {});
      }
      return response;
    }).catch(function (err) {
      return fromCache(cache, request).then(function (hit) {
        if (hit) return hit;
        return offlineResponse();
      });
    });
  });
}

/* DB JSON(db/gear_catalog.json 등)도 Network-First + 타임아웃 — 자산 캐시(버전 독립)에 저장. */
function dataNetworkFirst(request) {
  return caches.open(ASSET_CACHE).then(function (cache) {
    return fetchWithTimeout(request, DATA_TIMEOUT_MS).then(function (response) {
      if (response && response.ok) {
        cache.put(request, response.clone()).catch(function () {});
      }
      return response;
    }).catch(function () {
      return cache.match(request, { ignoreSearch: true }).then(function (hit) {
        if (hit) return hit;
        return new Response('{"items":[]}', {
          status: 503,
          statusText: 'Offline',
          headers: { 'Content-Type': 'application/json; charset=utf-8' }
        });
      });
    });
  });
}

/* Cache-First: 아이콘·스킨 등 잘 바뀌지 않는 파일 — 버전 독립 자산 캐시. */
function cacheFirst(request) {
  return caches.open(ASSET_CACHE).then(function (cache) {
    return cache.match(request, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      return fetch(request).then(function (response) {
        if (response && response.ok) {
          cache.put(request, response.clone()).catch(function () {});
        }
        return response;
      }).catch(function () {
        return caches.open(CACHE_NAME).then(function (appCache) {
          return appCache.match(request, { ignoreSearch: true }).then(function (hit2) { return hit2 || offlineResponse(); });
        });
      });
    });
  });
}

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;

  var url;
  try { url = new URL(request.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return; /* 외부 도메인은 건드리지 않는다 */

  if (isNavigationRequest(request, url)) {
    event.respondWith(networkFirst(request));
  } else if (isDataRequest(url)) {
    event.respondWith(dataNetworkFirst(request));
  } else {
    event.respondWith(cacheFirst(request));
  }
});
