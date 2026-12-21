<div align="center">

<img src="./public/images/hamster.png" alt="여담 로고" width="84" />

# 여담 (Yeodam)

**지금의 기분과 취향에 맞춰 여행지를 추천해 주는 AI 여행 큐레이션 서비스**

한국관광공사 **TourAPI 2.0**의 실제 관광 데이터와 **Groq LLM**을 결합해  
복잡한 검색 없이 나에게 꼭 맞는 여행지를 찾고, 상세 정보와 위치까지 한 번에 확인할 수 있는 반응형 웹 서비스입니다.

<p>
  <img src="https://img.shields.io/badge/Next.js-16.3.8-000000?style=flat-square&logo=next.js&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19.2.8-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/TanStack_Query-v5-FF4154?style=flat-square&logo=reactquery&logoColor=white" alt="TanStack Query" />
  <img src="https://img.shields.io/badge/Groq_SDK-LLM-F55036?style=flat-square" alt="Groq SDK" />
</p>

</div>

---

## 📌 목차

- [서비스 소개](#-서비스-소개)
- [지원 페이지](#-지원-페이지)
- [웹 · 모바일 UI 미리보기](#-웹--모바일-ui-미리보기)
- [핵심 기술 구현 포인트](#-핵심-기술-구현-포인트)
- [기술 스택](#-기술-스택)
- [API 엔드포인트](#-api-엔드포인트)
- [프로젝트 구조](#-프로젝트-구조)
- [로컬 실행 방법](#-로컬-실행-방법)
- [데이터 출처 및 유의사항](#-데이터-출처-및-유의사항)

---

## ✨ 서비스 소개

> **"검색은 짧게, 여행의 여운은 길게."**

여행지를 정할 때마다 수많은 블로그 후기와 복잡한 필터를 오가는 피로감을 줄이기 위해 기획한 AI 여행 큐레이션 플랫폼입니다.

- **취향 기반 AI 큐레이션**: 6단계 설문(스타일, 관심사, 동행 유형, 분위기, 선호 지역, 자유 입력 요청사항)을 통해 사용자 맞춤 장소를 추천하고 추천 이유를 제공합니다.
- **실제 공공데이터 기반의 신뢰성**: LLM이 임의로 장소를 지어내는 할루시네이션을 방지하기 위해, 한국관광공사 TourAPI 2.0에서 조회한 실제 후보 데이터(`contentId`) 내에서만 선별 및 후처리 검증을 수행합니다.
- **통합 탐색 & 상세 안내**: 전국 관광지를 지역·카테고리·키워드로 빠르게 탐색하고, 유형별 이용 안내(휴무일, 주차, 입장료 등), 이미지 갤러리/라이트박스, 카카오맵 위치 안내를 한 페이지에서 제공합니다.
- **웹·모바일 반응형 & 다크 모드**: 데스크톱과 모바일 환경에 맞춘 전용 내비게이션·필터 UI, 라이트/다크 테마를 지원합니다.

---

## 🗺 지원 페이지

| 경로 | 페이지명 | 주요 기능 |
| :--- | :--- | :--- |
| `/` | **메인 홈** | 서비스 히어로 섹션, 인기 여행지 쇼케이스(에버랜드·코엑스·킨텍스), 3단계 큐레이션 소개, 인기 여행지 캐러셀(Swiper) |
| `/ai` | **AI 여행 추천** | 6단계 취향 설문(진행도 바, 입력 유효성 검사), Groq LLM 기반 지역별 장소 큐레이션 결과, 추천 이유 & 해시태그 표시, `localStorage` 결과 저장/복원, 조건 유지 재추천(`수정하기`) 및 초기화(`처음부터`) |
| `/travel` | **여행지 찾기** | 시·도 / 시·군·구 2단계 지역 필터, 대분류 / 중분류 2단계 카테고리 필터, 키워드 검색, URL `searchParams` 기반 상태 유지, 페이지네이션(페이지당 30개), 스켈레톤 로딩 UI |
| `/travel/[travelId]` | **여행지 상세** | 브레드크럼 내비게이션, Swiper 이미지 갤러리 & 확대/전체화면 라이트박스, 관광 유형별 맞춤 이용 안내(8종 분기), 축제 진행중/종료 배지, 개요 더보기 토글, 카카오맵 마커 & 커스텀 오버레이, 큰 지도 보기 외부 링크 |

---

## 🖼 웹 · 모바일 UI 미리보기

### 1. 메인 홈 (`/`) — 라이트 · 다크 모드 · 모바일

| 데스크톱 (라이트 모드) | 데스크톱 (다크 모드) |
| :---: | :---: |
| <img src="./docs/screenshots/home-desktop.png" alt="메인 홈 데스크톱 라이트 모드" width="100%" /> | <img src="./docs/screenshots/home-desktop-dark.png" alt="메인 홈 데스크톱 다크 모드" width="100%" /> |

| 모바일 홈 | 모바일 메뉴 (Sheet) |
| :---: | :---: |
| <img src="./docs/screenshots/home-mobile.png" alt="메인 홈 모바일" width="280" /> | <img src="./docs/screenshots/home-mobile-menu.png" alt="모바일 내비게이션 메뉴" width="280" /> |

---

### 2. AI 여행 추천 (`/ai`) — 6단계 설문 & 맞춤 결과

> 진행 단계: **① 여행 스타일** → **② 관심 활동 (최대 5개)** → **③ 동행 유형** → **④ 선호 분위기 (최대 5개)** → **⑤ 선호 지역 (다중 선택/전국)** → **⑥ 추가 취향 (자유 입력/예시 칩)**

| 설문 Step 1 · 여행 스타일 (데스크톱) | 설문 Step 2 · 관심 활동 (데스크톱) |
| :---: | :---: |
| <img src="./docs/screenshots/ai-step1-desktop.png" alt="AI 추천 Step 1 데스크톱" width="100%" /> | <img src="./docs/screenshots/ai-step2-desktop.png" alt="AI 추천 Step 2 데스크톱" width="100%" /> |

| AI 큐레이션 결과 (데스크톱) | 설문 Step 1 (모바일) | AI 큐레이션 결과 (모바일) |
| :---: | :---: | :---: |
| <img src="./docs/screenshots/ai-result-desktop.png" alt="AI 추천 결과 데스크톱" width="100%" /> | <img src="./docs/screenshots/ai-step1-mobile.png" alt="AI 추천 Step 1 모바일" width="230" /> | <img src="./docs/screenshots/ai-result-mobile.png" alt="AI 추천 결과 모바일" width="230" /> |

---

### 3. 여행지 찾기 (`/travel`) — 다중 필터 검색 & 반응형 리스트

| 데스크톱 검색 및 결과 목록 | 모바일 목록 | 모바일 지역 필터 (Bottom Sheet) |
| :---: | :---: | :---: |
| <img src="./docs/screenshots/travel-list-desktop.png" alt="여행지 찾기 데스크톱" width="100%" /> | <img src="./docs/screenshots/travel-list-mobile.png" alt="여행지 찾기 모바일" width="230" /> | <img src="./docs/screenshots/travel-filter-mobile.png" alt="여행지 찾기 모바일 지역 필터 드로어" width="230" /> |

---

### 4. 여행지 상세 (`/travel/[travelId]`) — 갤러리 · 이용 안내 · 카카오맵

| 데스크톱 상세 페이지 (에버랜드 예시) | 모바일 상세 페이지 |
| :---: | :---: |
| <img src="./docs/screenshots/travel-detail-desktop.png" alt="여행지 상세 데스크톱" width="100%" /> | <img src="./docs/screenshots/travel-detail-mobile.png" alt="여행지 상세 모바일" width="260" /> |

---

## 🧠 핵심 기술 구현 포인트

### 1. 할루시네이션을 차단하는 AI 추천 파이프라인 (`/api/recommend2`)

단순히 LLM에게 "여행지를 추천해 줘"라고 요청하는 대신, **의도 추출 → 실데이터 다중 검색 → 제약 기반 생성 → 후처리 검증**의 4단계 파이프라인으로 추천 정확도와 신뢰성을 높였습니다.

```mermaid
flowchart LR
    A["사용자 6단계 취향 입력"] --> B["추가 요청 의도 추출\n(Groq LLM + 정규식 폴백)"]
    B --> C["TourAPI 병렬 조회\n(Promise.allSettled)"]
    C --> D["중복 제거 · 지역 인터리빙\n최대 60개 후보 집계"]
    D --> E["Groq LLM JSON 추천\n(openai/gpt-oss-20b)"]
    E --> F["후처리 2차 검증\n(ID·중복·카테고리 체크)"]
    F --> G["지역별 큐레이션 결과"]
```

- **추가 요청 의도 추출 (`extractSearchIntent`)**: 사용자가 자유롭게 입력한 문장(예: *"계양구 주변 시장 추천해줘"*)에서 시·군·구 세부 지역명(`subRegionName`)과 검색 키워드(`searchKeywords`)를 JSON으로 추출합니다. API 오류나 키 누락 시 정규식 기반 폴백(`extractSearchIntentFallback`)으로 동작합니다.
- **우선순위 기반 병렬 검색 (`Promise.allSettled`)**:
  - 1순위: 선택 카테고리 기반 목록 조회 (`areaBasedList2`)
  - 2순위: 추가 요청 키워드 검색 (`searchKeyword2`)
  - 3순위: 기본 관심사 매핑 키워드 검색 (`searchKeyword2`)
  - 일부 지역·요청이 실패하더라도 나머지 성공 결과를 유지하며, `mergeRegionalCandidates`로 여러 지역의 후보가 한쪽에 치우치지 않도록 인터리빙 병합합니다.
- **후처리 2차 검증 (`validateRecommendation`)**:
  - 실제 후보 맵에 존재하는 `contentId`만 통과 (가짜 장소 생성 차단)
  - `Set`으로 전체 응답 내 중복 장소 제거
  - 선택 카테고리 코드(`lclsSystm1`)와 불일치하는 장소 차단 (예: 맛집 요청 시 박물관/유적지 혼입 방지)

### 2. 관광 유형별 동적 상세 UI & 서버 캐싱

- 한국관광공사 TourAPI `contenttypeid` **8개 유형**에 맞춰 전용 소개 컴포넌트를 분기 렌더링합니다.
  - `12` 관광지 · `14` 문화시설 · `15` 축제/공연/행사 · `25` 여행코스 · `28` 레포츠 · `32` 숙박 · `38` 쇼핑 · `39` 음식점
- 축제/행사(`15`)는 `eventenddate`와 현재 날짜를 비교해 **진행중 / 종료** 상태 배지를 자동 표시합니다.
- 상세 데이터 조회(`detailCommon2`, `detailIntro2`, `detailImage2`)에 `next: { revalidate: 86400 }` **24시간 캐싱**을 적용하고, 공통정보 조회 후 소개·이미지 API를 `Promise.all`로 병렬 호출하며 `loading.tsx` 스켈레톤 UI로 체감 대기 시간을 개선했습니다.

### 3. 반응형 UX & 일관된 디자인 시스템

- **Tailwind CSS v4 시맨틱 토큰**: `--travel-paper`, `--travel-ink`, `--travel-accent` 등 OKLCH 기반 컬러 토큰으로 라이트/다크 모드 대비와 브랜드 톤을 일관되게 관리합니다.
- **깜빡임(FOUC) 없는 다크 모드**: `<head>` 인라인 초기화 스크립트로 최초 페인트 전에 `data-mode`와 `.dark` 클래스를 적용하고, `ThemeToggle`은 `useSyncExternalStore`로 `localStorage` 및 커스텀 이벤트를 동기화합니다.
- **디바이스별 맞춤 인터랙션**:
  - 데스크톱 검색 필터: 확장형 인라인 패널 (`RegionSelector`, `CategorySelector`)
  - 모바일 검색 필터: `vaul` 기반 2단계 Bottom Sheet 드로어 (`RegionSelectorM`, `CategorySelectorM`)
  - 모바일 메뉴: `Sheet` 기반 풀-하이트 사이드 내비게이션

### 4. 상태 관리 & 사용자 경험 최적화

- **TanStack Query**: 여행지 목록/검색 요청에 `staleTime: 10분`을 적용해 불필요한 재요청을 줄였습니다.
- **URL 중심 상태 설계**: `/travel`의 지역·시군구·카테고리·키워드·페이지 상태를 `searchParams`로 관리해 새로고침·뒤로가기·링크 공유 시 동일한 결과를 복원합니다.
- **추천 결과 영속성**: `/ai` 추천 결과를 `localStorage`(`yeodam_ai_recommendation_v1`)에 저장해 상세 페이지 이동 후 돌아와도 추천 목록이 유지됩니다.
- **접근성 고려**: `aria-label`, `aria-pressed`, `aria-current`, 키보드 포커스 링(`:focus-visible`), `prefers-reduced-motion` 대응을 적용했습니다.

---

## 🛠 기술 스택

### Frontend
| 기술 | 버전 | 활용 |
| :--- | :--- | :--- |
| **Next.js (App Router)** | `16.3.8` | SSR/RSC, Route Handlers, Image 최적화, 서버 캐싱(`revalidate`), `loading.tsx` |
| **React** | `19.2.8` | 컴포넌트 아키텍처, `useSyncExternalStore` 테마 동기화 |
| **TypeScript** | `^5` | 도메인 타입 정의 및 API 응답/요청 타입 안정성 확보 |
| **Tailwind CSS** | `^4` | 시맨틱 CSS 변수 토큰, 반응형 레이아웃, 다크 모드 |
| **shadcn/ui · Radix UI · Vaul** | `^4.21.5` / `^1.8.1` / `^1.1.2` | Card, Button, Sheet, Drawer, Tooltip 등 접근성 UI 컴포넌트 |
| **TanStack Query** | `^5.104.3` | 여행 목록/검색 비동기 데이터 패칭 및 캐싱 |
| **Swiper** | `^14.4.0` | 인기 여행지 슬라이더 & 상세 이미지 갤러리 |
| **yet-another-react-lightbox** | `^3.33.0` | 상세 이미지 확대(Zoom) · 전체화면(Fullscreen) 뷰어 |
| **lucide-react** | `^1.59.0` | 일관된 UI 아이콘 시스템 |

### AI · External APIs · Backend (Route Handlers)
| 기술 | 활용 |
| :--- | :--- |
| **Groq SDK** (`groq-sdk ^1.6.0`) | `openai/gpt-oss-20b` 모델 기반 추가 요청 의도 추출 및 JSON 구조화 추천 생성 |
| **한국관광공사 TourAPI 2.0** (`KorService2`) | 지역기반 목록(`areaBasedList2`), 키워드 검색(`searchKeyword2`), 지역/분류 코드(`ldongCode2`, `lclsSystmCode2`), 공통·소개·이미지 상세(`detailCommon2`, `detailIntro2`, `detailImage2`) |
| **Kakao Maps JS SDK** | 여행지 좌표 마커, 커스텀 오버레이, `ResizeObserver` 기반 반응형 지도 리레이아웃 |

---

## 🔌 API 엔드포인트

모든 외부 API 키는 서버(Next.js Route Handlers / Service 계층)에서만 접근해 클라이언트에 노출되지 않습니다.

| Method | Endpoint | 설명 |
| :---: | :--- | :--- |
| `POST` | `/api/recommend2` | **[메인 사용]** 의도 추출 + 우선순위 병렬 검색 + 카테고리 2차 검증이 적용된 AI 여행지 추천 |
| `POST` | `/api/recommend` | 초기 버전 AI 여행지 추천 라우트 |
| `POST` | `/api/chat` | Groq LLM 범용 프롬프트 테스트/채팅 라우트 |
| `GET` | `/api/travel/list` | 지역(`region`, `sigungu`)·카테고리(`category1`, `category2`)·페이지 기반 관광지 목록 조회 |
| `GET` | `/api/travel/search` | 키워드(`keyword`) + 필터 조건 기반 관광지 검색 |
| `GET` | `/api/travel/region` | 시·도 코드 기반 하위 시·군·구 코드 조회 |
| `GET` | `/api/travel/category` | 대분류 코드 기반 하위 중분류 코드 조회 |
| `GET` | `/api/travel/[travelId]` | 특정 관광지의 공통·소개·이미지 상세 정보 통합 조회 |

---

## 📂 프로젝트 구조

```text
travel-ai/
├── app/
│   ├── (main)/                         # 공통 헤더·푸터 레이아웃 그룹
│   │   ├── page.tsx                    # 메인 홈 (/)
│   │   ├── components/                 # 히어로, 3단계 소개, 인기 여행지 Swiper
│   │   ├── data/                       # 인기 여행지 정적 데이터
│   │   ├── ai/                         # AI 여행 추천 (/ai)
│   │   │   └── components/
│   │   │       ├── TravelPreferenceForm.tsx
│   │   │       ├── PreferenceProgress.tsx
│   │   │       ├── PreferenceNevigation.tsx
│   │   │       ├── steps/              # 6단계 취향 설문 컴포넌트
│   │   │       └── result/             # 추천 결과 뷰 (Preference.tsx)
│   │   └── travel/                     # 여행지 찾기 (/travel)
│   │       └── components/
│   │           ├── travel_search/      # 데스크톱/모바일 지역·카테고리·키워드 검색
│   │           └── travel_list/        # 카드, 스켈레톤, 페이지네이션
│   ├── (detail)/                       # 상세 전용 뒤로가기 헤더 레이아웃 그룹
│   │   └── travel/[travelId]/          # 여행지 상세 (/travel/[travelId])
│   │       ├── page.tsx
│   │       ├── loading.tsx             # 상세 로딩 스켈레톤 UI
│   │       └── components/
│   │           ├── detail.image.gallery.tsx
│   │           ├── detail.overview.tsx
│   │           ├── detail.intro.section.tsx
│   │           └── intro/              # 8개 관광 유형별 이용 안내 컴포넌트
│   ├── api/                            # Next.js Route Handlers
│   │   ├── recommend2/route.ts         # AI 추천 파이프라인 (메인)
│   │   ├── recommend/route.ts
│   │   ├── chat/route.ts
│   │   └── travel/                     # list, search, region, category, [travelId]
│   ├── service/travel/                 # TourAPI 2.0 연동 서비스 및 코드/타입 정의
│   ├── globals.css                     # Tailwind v4 및 라이트/다크 디자인 토큰
│   ├── layout.tsx                      # 폰트, 메타데이터, FOUC 방지 테마 스크립트
│   └── providers.tsx                   # TanStack Query Provider
├── components/
│   ├── kakao/kakao.map.tsx             # 카카오맵 SDK 연동 컴포넌트
│   ├── layout/                         # Header, MobileMenu, Footer, ThemeToggle
│   └── ui/                             # shadcn/ui 기반 공용 UI 컴포넌트
├── docs/screenshots/                   # README UI 스크린샷
├── public/images/                      # 로고, AI 설문 이미지, 인기 여행지 이미지
├── types/                              # 도메인 공통 타입
└── utils/date.ts                       # 날짜 포맷 및 축제 종료 여부 판별
```

---

## 🚀 로컬 실행 방법

### 1. 저장소 클론 및 패키지 설치

```bash
git clone https://github.com/Shayrol/-.git
cd -
npm install
```

### 2. 환경 변수 설정

프로젝트 루트에 `.env.local` 파일을 생성하고 아래 키를 설정합니다.

```env
# Groq API Key (AI 여행지 추천)
GROQ_API_KEY=your_groq_api_key

# 공공데이터포털 한국관광공사 TourAPI 2.0 인증키
DATA_GO_KR_API_KEY=your_data_go_kr_api_key

# 카카오맵 JavaScript API 키 (상세 페이지 지도 표시)
NEXT_PUBLIC_KAKAO_MAP_API_KEY=your_kakao_js_api_key

# 사이트 기본 URL (메타데이터/OG용)
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 3. 개발 서버 실행 및 프로덕션 빌드

```bash
# 개발 서버 실행 (http://localhost:3000)
npm run dev

# 프로덕션 빌드 및 실행
npm run build
npm run start

# ESLint 검사
npm run lint
```

---

## ℹ️ 데이터 출처 및 유의사항

- 본 서비스는 **한국관광공사 TourAPI 2.0 (`KorService2`)** 의 공공데이터를 연동하여 제공합니다.
- 운영시간, 요금, 휴무일 등은 기관 사정에 따라 실제 정보와 다를 수 있으므로 방문 전 공식 안내를 확인해 주세요.
- 지도 기능은 **Kakao Maps JavaScript SDK**를 사용하며, AI 추천 문장은 **Groq Cloud** API를 통해 생성됩니다.
