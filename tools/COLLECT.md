# 격주 랭킹 수집 절차

기준: 여성 · 주간 · 전체 연령 · 각 Top 50. 브라우저는 사용자 PC의 Claude in Chrome. 날짜는 실행일(YYYY-MM-DD).

## 1. 무신사 (MODE='musinsa', 주소로 바로 열기)
기본 주소: `https://www.musinsa.com/main/musinsa/ranking?gf=F&sectionId={S}&categoryCode={C}&ageBand=AGE_BAND_ALL&subPan=product&period=WEEKLY`
- S: 199=전체 랭킹, 200=신상 랭킹 / C: 004000=가방, 002020=가디건(아우터>카디건), 001006=풀오버(상의>니트/스웨터)
- 순서: 가방|전체(RESET=true, BAG=true) → 가방|신상 → 가디건|전체 → 가디건|신상 → 풀오버|전체 → 풀오버|신상 (가방 외 BAG=false)
- 각 주소로 이동 → 3초 대기 → tools/harvest.js 실행. 끝나면 tools/download.js (SITE='무신사', FILE='musinsa').

## 2. 29CM (MODE='29cm', 글자 클릭으로 열기 — 카테고리 코드는 주소에서 가려져 보임)
- `https://www.29cm.co.kr/best-products?period=WEEKLY&ranking=POPULARITY&gender=F&age=ALL` 이동
- 텍스트가 정확히 '여성가방'인 요소를 JS로 클릭, 3.5초 대기 → harvest (KEYS=['가방|전체'], BAG=true, RESET=true)
- 맨 위로 스크롤 → '여성의류' 클릭 3초 → '니트웨어' 클릭 3.5초 → harvest (KEYS=['가디건|전체','풀오버|전체'], SPLIT=true, BAG=false, RESET=false)
- 29CM는 신상 랭킹 없음(상품별 '신상품' 표시로 대신). 끝나면 download.js (SITE='29CM', FILE='29cm').

## 3. W컨셉 (MODE='wconcept', 주소로 바로 열기)
`https://display.wconcept.co.kr/rn/best?date=weekly&displayCategoryType={C}&displaySubCategoryType={S}&gnbType=Y`
- 가방|전체: C=10102, S=ALL (BAG=true, RESET=true)
- 가방|신상: C=10102, S=NEW (BAG=true)
- 가디건|전체+풀오버|전체: C=10101, S=10101206 (SPLIT=true)
- 가디건|신상+풀오버|신상: C=10101, S=NEW (SPLIT=true, KNIT=true)
- 끝나면 download.js (SITE='W컨셉', FILE='wconcept'). W컨셉은 상품 링크가 잡히지 않음(정상).

## 4. 올리기
- 사용자 PC 다운로드 폴더(C:\Users\user260418\Downloads)의 rank_YYYYMMDD_*.json 3개를 device_stage_files로 가져옴. 파일이 없으면 다운로드가 크롬에서 막힌 것이니 해당 사이트에서 download.js만 다시 실행(데이터는 localStorage에 남아 있음).
- `python3 -I tools/merge.py YYYY-MM-DD /mnt/user-data/uploads/Downloads` → 불량 0 확인 → git commit & push.
