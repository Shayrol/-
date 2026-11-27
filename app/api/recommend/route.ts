import { NextResponse } from "next/server";
import Groq from "groq-sdk";

import { getTourismInfo } from "@/app/service/travel/travel_list/list.api";
import { getKeywordInfo } from "@/app/service/travel/travel_list/list.search.api";
import {
  TravelItem,
  TravelResponse,
} from "@/app/service/travel/travel_list/list.types";
import {
  LLMRecommendationDay,
  LLMRecommendationResponse,
  RecommendationDay,
  RecommendationPlace,
  RecommendationResponse,
  TourismCandidate,
  TravelPeriod,
  TravelSchedule,
} from "@/public/types/travel/recommendation";
import { TravelPreference } from "@/public/types/travel/preference";
import { RecommendationApiResponse } from "@/types/travel/recommendation";

// ========================================
// Constants
// ========================================

const MAX_TRAVEL_DAYS = 30;
const MAX_PLACES_PER_DAY = 5;
const MIN_PREFERRED_REGIONS = 1;
const MAX_PREFERRED_REGIONS = 16;
const MAX_CANDIDATES_PER_REGION = 15;
const MAX_TOTAL_CANDIDATES = 60;
const MAX_LLM_CANDIDATES = 40;

// 관심사별 추가 검색 키워드
const INTEREST_KEYWORDS: Record<string, string[]> = {
  FD: ["맛집", "카페", "음식"],
  SH: ["쇼핑", "전통시장", "상점"],
  NA: ["자연 관광", "자연 경관", "공원"],
  EV: ["축제", "행사"],
  EX: ["체험 관광", "이색 체험"],
  HS: ["역사 관광", "문화유산"],
  LS: ["레저 스포츠"],
  VE: ["문화 관광"],
  AC: ["숙박"],
  C01: ["추천 여행 코스"],
};

interface PreferredRegion {
  code: string;
  name: string;
}

// ========================================
// Date & Region Utility
// ========================================

// YYYY-MM-DD 날짜 유효성 검사
function isValidDate(date: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return false;
  }

  const parsed = new Date(`${date}T00:00:00.000Z`);

  return (
    !Number.isNaN(parsed.getTime()) &&
    parsed.toISOString().slice(0, 10) === date
  );
}

// 여행 시작일과 종료일을 기준으로 전체 일정 생성
function createTravelSchedule(period: TravelPeriod): TravelSchedule[] {
  let totalDays: number;
  let start: Date | undefined;

  if (period.type === "date") {
    if (!isValidDate(period.startDate) || !isValidDate(period.endDate)) {
      throw new Error("여행 시작일 또는 종료일이 올바르지 않습니다.");
    }

    start = new Date(`${period.startDate}T00:00:00.000Z`);
    const end = new Date(`${period.endDate}T00:00:00.000Z`);

    if (start.getTime() > end.getTime()) {
      throw new Error("여행 종료일은 시작일보다 빠를 수 없습니다.");
    }

    totalDays = Math.floor((end.getTime() - start.getTime()) / 86400000) + 1;
  } else {
    totalDays = period.days;

    if (!Number.isInteger(totalDays) || totalDays < 1) {
      throw new Error("여행 기간이 올바르지 않습니다.");
    }
  }

  if (totalDays > MAX_TRAVEL_DAYS) {
    throw new Error(
      `여행 일정은 최대 ${MAX_TRAVEL_DAYS}일까지 설정할 수 있습니다.`,
    );
  }

  return Array.from({ length: totalDays }, (_, index) => {
    const schedule: TravelSchedule = {
      day: index + 1,
    };

    if (start) {
      const date = new Date(start);
      date.setUTCDate(date.getUTCDate() + index);
      schedule.date = date.toISOString().slice(0, 10);
    }

    return schedule;
  });
}

// 선택 지역 목록 정규화 및 검증 (1~16개)
function normalizePreferredRegions(rawRegions: unknown): PreferredRegion[] {
  if (!Array.isArray(rawRegions)) {
    return [];
  }

  const uniqueByCode = new Map<string, PreferredRegion>();

  rawRegions.forEach((item) => {
    if (!item || typeof item !== "object") {
      return;
    }

    const record = item as { code?: unknown; name?: unknown };
    const code = String(record.code ?? "").trim();
    const name = String(record.name ?? "").trim();

    if (!code) {
      return;
    }

    if (!uniqueByCode.has(code)) {
      uniqueByCode.set(code, {
        code,
        name: name || code,
      });
    }
  });

  return Array.from(uniqueByCode.values());
}

// ========================================
// Tourism Utility
// ========================================

// KTO API 응답에서 관광지 목록 추출
function getItems(data: TravelResponse): TravelItem[] {
  const items = data?.response?.body?.items?.item;

  if (!items) {
    return [];
  }

  return Array.isArray(items) ? items : [items];
}

// KTO 관광지 데이터 정리
function normalizeTourism(item: TravelItem): TourismCandidate | null {
  if (!item.contentid || !item.title) {
    return null;
  }

  const mapX = Number(item.mapx);
  const mapY = Number(item.mapy);

  return {
    contentId: String(item.contentid),
    title: item.title,
    address: item.addr1 ?? "",
    contentTypeId: String(item.contenttypeid ?? ""),
    category: item.lclsSystm1 ?? "",
    image: item.firstimage ?? item.firstimage2 ?? "",
    mapX: Number.isFinite(mapX) && mapX !== 0 ? mapX : null,
    mapY: Number.isFinite(mapY) && mapY !== 0 ? mapY : null,
  };
}

// contentId 기준 중복 제거
function removeDuplicates(items: TourismCandidate[]): TourismCandidate[] {
  const map = new Map<string, TourismCandidate>();

  items.forEach((item) => {
    if (!item.contentId) {
      return;
    }

    const existing = map.get(item.contentId);

    if (!existing) {
      map.set(item.contentId, item);
      return;
    }

    map.set(item.contentId, {
      ...existing,
      ...item,
      image: existing.image || item.image,
      address: existing.address || item.address,
      mapX: existing.mapX ?? item.mapX,
      mapY: existing.mapY ?? item.mapY,
    });
  });

  return Array.from(map.values());
}

// 다중 지역 후보를 균형 있게 병합
function mergeRegionalCandidates(
  perRegionLists: TourismCandidate[][],
  maxTotal: number,
): TourismCandidate[] {
  const trimmedLists = perRegionLists.map((list) =>
    removeDuplicates(list).slice(0, MAX_CANDIDATES_PER_REGION),
  );

  const interleaved: TourismCandidate[] = [];
  const maxLen = Math.max(0, ...trimmedLists.map((list) => list.length));

  for (let i = 0; i < maxLen; i++) {
    for (const list of trimmedLists) {
      if (i < list.length) {
        interleaved.push(list[i]);
      }
    }
  }

  return removeDuplicates(interleaved).slice(0, maxTotal);
}

// ========================================
// Tourism Retrieval
// ========================================

// 단일 지역 관광지 후보 수집
async function getSingleRegionCandidates(
  preference: TravelPreference,
  region: PreferredRegion,
  keywords: string[],
): Promise<TourismCandidate[]> {
  const interests = preference.interests ?? [];

  // 1. 관심사별 카테고리 검색
  const categoryTasks = interests.map((interest) => ({
    name: `[${region.name}(${region.code})] 카테고리 검색: ${interest.name} (${interest.code})`,
    request: () =>
      getTourismInfo({
        lDongRegnCd: region.code,
        lclsSystm1: interest.parentCode ?? interest.code,
        lclsSystm2: interest.parentCode ? interest.code : undefined,
        pageNo: 1,
      }),
  }));

  // 2. 키워드 검색
  const keywordTasks = keywords.map((keyword) => ({
    name: `[${region.name}(${region.code})] 키워드 검색: ${keyword}`,
    request: () =>
      getKeywordInfo({
        keyword,
        lDongRegnCd: region.code,
        pageNo: 1,
      }),
  }));

  const tasks = [...categoryTasks, ...keywordTasks];

  const results = await Promise.allSettled(tasks.map((task) => task.request()));

  const items: TravelItem[] = [];
  let successCount = 0;
  let failureCount = 0;

  results.forEach((result, index) => {
    const task = tasks[index];

    if (result.status === "fulfilled") {
      successCount++;
      const data = getItems(result.value);

      console.log(`[검색 성공] ${task.name}`, {
        count: data.length,
        totalCount: result.value.response?.body?.totalCount,
      });

      items.push(...data);
    } else {
      failureCount++;

      console.error(`[검색 실패] ${task.name}`, {
        error: result.reason,
      });
    }
  });

  if (successCount === 0 && failureCount > 0) {
    throw new Error(
      `[${region.name}] KTO 관광지 검색 요청이 모두 실패했습니다.`,
    );
  }

  const normalizedItems = items
    .map(normalizeTourism)
    .filter((item): item is TourismCandidate => item !== null);

  return removeDuplicates(normalizedItems);
}

// 다중 지역 관광지 후보 수집
async function getTourismCandidates(
  preference: TravelPreference,
  regions: PreferredRegion[],
): Promise<TourismCandidate[]> {
  const interests = preference.interests ?? [];

  const keywords = [
    ...new Set(
      interests.flatMap((interest) => [
        interest.name,
        ...(INTEREST_KEYWORDS[interest.code] ??
          INTEREST_KEYWORDS[interest.code.slice(0, 2)] ??
          []),
      ]),
    ),
  ].slice(0, 8);

  console.log("[다중 지역 관광지 검색 시작]", {
    regions,
    regionCount: regions.length,
    interests,
    keywords,
  });

  const regionResults = await Promise.allSettled(
    regions.map((region) =>
      getSingleRegionCandidates(preference, region, keywords),
    ),
  );

  const perRegionCandidates: TourismCandidate[][] = [];
  let fulfilledRegionCount = 0;

  regionResults.forEach((result, index) => {
    const region = regions[index];

    if (result.status === "fulfilled") {
      fulfilledRegionCount++;
      perRegionCandidates.push(result.value);
    } else {
      console.error(`[지역 검색 실패] ${region.name}(${region.code})`, {
        error: result.reason,
      });
    }
  });

  // 선택한 모든 지역 검색이 실패한 경우에만 에러 반환
  if (fulfilledRegionCount === 0) {
    throw new Error("선택한 지역의 KTO 관광지 검색 요청이 모두 실패했습니다.");
  }

  const mergedCandidates = mergeRegionalCandidates(
    perRegionCandidates,
    MAX_TOTAL_CANDIDATES,
  );

  console.log("[다중 지역 관광지 후보 집계 완료]", {
    requestedRegions: regions.length,
    fulfilledRegions: fulfilledRegionCount,
    mergedCount: mergedCandidates.length,
  });

  return mergedCandidates;
}

// ========================================
// Groq Recommendation
// ========================================

async function createRecommendation(
  preference: TravelPreference,
  regions: PreferredRegion[],
  candidates: TourismCandidate[],
  schedule: TravelSchedule[],
): Promise<LLMRecommendationResponse> {
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    throw new Error("GROQ_API_KEY가 설정되지 않았습니다.");
  }

  const groq = new Groq({
    apiKey,
  });

  // 다중 지역 선택 시에도 각 지역 후보가 포함되도록 넉넉히 전달
  const simplifiedCandidates = candidates
    .slice(0, MAX_LLM_CANDIDATES)
    .map((item) => ({
      contentId: item.contentId,
      title: item.title,
      address: item.address,
      category: item.category,
      mapX: item.mapX,
      mapY: item.mapY,
    }));

  const totalDays = schedule.length;

  const completion = await groq.chat.completions.create({
    model: "openai/gpt-oss-20b",

    temperature: 0.2,

    response_format: {
      type: "json_object",
    },

    max_completion_tokens: 8192,

    messages: [
      {
        role: "system",
        content: `
          너는 사용자의 취향과 여행 일정을 분석하여 여행 코스를 구성하는 전문 여행 추천 AI야.

          사용자가 입력한 여행 시작일과 종료일을 반드시 준수하여 정확한 일정의 여행 코스를 생성해야 해.

          [가장 중요한 여행 일정 규칙]

1. 서버에서 전달한 schedule이 실제 여행 일정이야.
2. schedule에 포함된 날짜와 day 번호를 절대 변경하지 마.
3. schedule의 날짜 수와 반환하는 days 배열의 길이는 반드시 같아야 해.
4. 모든 날짜를 빠짐없이 반환해야 해.
5. 첫 번째 일정은 반드시 schedule의 첫 번째 day여야 해.
6. 마지막 일정은 반드시 schedule의 마지막 day여야 해.
7. 여행 일정을 임의로 추가하거나 삭제하지 마.
8. schedule에 없는 날짜를 추측하거나 새로 계산하지 마.
9. schedule의 각 항목에 date가 존재하는지 여부에 따라 응답 형식을 구분해.

          [날짜 지정 여부에 따른 규칙]

1. schedule의 모든 항목에 date가 존재하는 경우:
  - 각 일정의 date는 schedule에 전달된 날짜 문자열과 정확히 일치해야 해.
  - 날짜를 변경하거나 임의로 계산하지 마.
  - 날짜가 누락되거나 중복되지 않도록 해.

2. schedule의 항목에 date가 없는 경우:
- 해당 일정은 여행 기간만 지정된 여행이야.
  - 응답 JSON에서 date 필드를 생략해야 해.
  - 날짜를 추측하거나 임의로 생성하지 마.
  - day 번호를 기준으로 일정을 구성해.

3. 여행 기간에 따른 일정 수를 반드시 준수해.
- 당일치기 여행은 1개의 일정만 반환해.
  - 1박 2일 여행은 2개의 일정을 반환해.
  - 2박 3일 여행은 3개의 일정을 반환해.

          그 외에도 schedule에 전달된 day 개수와 동일한 일정을 반환해.

          [여행 장소 추천 규칙]

1. 제공된 관광지 후보 안에서만 장소를 선택해.
2. 존재하지 않는 관광지나 contentId를 만들지 마.
3. 추천 장소는 전체 여행 일정에서 중복되지 않아야 해.
4. 사용자의 여행 스타일과 관심사를 고려해.
5. 동행 유형에 적합한 장소를 우선적으로 선택해.
6. 사용자가 선택한 지역(selectedRegions)을 고려해 코스를 구성해. 여러 지역이 선택된 경우 일정과 이동 동선에 맞춰 지역 간 연결이 자연스럽도록 배치해.

7. 사용자가 선택한 atmospheres를 반드시 고려해.
- 여러 분위기가 선택되었다면 모든 분위기를 종합적으로 반영해.
  - 각 장소의 특징과 분위기가 사용자의 선호에 부합하는지 판단해.
  - 선호 분위기에 적합한 장소를 우선적으로 추천해.
  - 특정 분위기에 맞는 장소가 부족하다면 억지로 추천하지 마.

8. 추가 요청이 있다면 반영해.
9. 장소의 주소와 좌표를 고려하여 이동하기 좋은 순서로 구성해.

          [여행 일정 구성 규칙]

1. 1일차부터 마지막 날까지 순서대로 구성해.
2. 각 날짜의 관광지는 이동 동선을 고려해.
3. 여행 스타일에 맞게 일정을 구성해.
4. 첫날과 마지막 날도 반드시 포함해.
5. 숙박 여부를 임의로 만들어내지 마.
6. 실제 제공된 관광지 후보에 없는 숙박 시설이나 장소를 추가하지 마.

          [응답 형식]

          날짜가 지정된 여행의 응답 예시:

          {
            "title": "추천 여행 제목",
            "description": "전체 여행 코스 설명",
            "days": [
              {
                "day": 1,
                "date": "2026-11-21",
                "places": [
                  {
                    "contentId": "후보 장소 ID",
                    "reason": "해당 날짜에 이 장소를 추천하는 이유",
                    "visitOrder": 1
                  }
                ]
              }
            ]
          }

          날짜가 지정되지 않은 여행의 응답 예시:

          {
            "title": "추천 여행 제목",
            "description": "전체 여행 코스 설명",
            "days": [
              {
                "day": 1,
                "places": [
                  {
                  "contentId": "후보 장소 ID",
                  "reason": "해당 날짜에 이 장소를 추천하는 이유",
                  "visitOrder": 1
                  }
                ]
              },
              {
                "day": 2,
                "places": [
                  {
                    "contentId": "후보 장소 ID",
                    "reason": "해당 날짜에 이 장소를 추천하는 이유",
                    "visitOrder": 1
                  }
                ]
              }
            ]
          }

          [최종 검증]

          JSON을 반환하기 전에 반드시 확인해.
- days 배열의 길이가 schedule 항목 수와 동일한가?
- schedule의 모든 day 번호가 순서대로 포함되어 있는가?
- 각 day 번호가 schedule과 정확히 일치하는가?
- schedule에 date가 존재하는 경우 응답의 date와 정확히 일치하는가?
- schedule에 date가 없는 경우 응답에서도 date 필드를 생략했는가?
- 후보에 존재하는 contentId만 사용했는가?
- 각 날짜의 places가 최대 ${MAX_PLACES_PER_DAY}개인가?
- 전체 일정에서 중복 장소가 없는가?

          하나라도 어긋나면 수정한 뒤 반환해.

          반드시 JSON만 반환해.
        `,
      },
      {
        role: "user",
        content: JSON.stringify({
          preference,
          selectedRegions: regions,
          travelSchedule: {
            totalDays,
            startDate: schedule[0].date,
            endDate: schedule[schedule.length - 1].date,
            schedule,
          },
          candidates: simplifiedCandidates,
        }),
      },
    ],
  });

  const content = completion.choices[0]?.message?.content;

  if (!content) {
    throw new Error("Groq 응답이 비어 있습니다.");
  }

  try {
    return JSON.parse(content) as LLMRecommendationResponse;
  } catch {
    console.error("[Groq JSON 파싱 실패]", content);

    throw new Error("Groq 응답 JSON 파싱에 실패했습니다.");
  }
}

// ========================================
// Recommendation Validation
// ========================================

function validateRecommendation(
  recommendation: LLMRecommendationResponse,
  candidates: TourismCandidate[],
  schedule: TravelSchedule[],
): RecommendationResponse {
  if (!recommendation || !Array.isArray(recommendation.days)) {
    throw new Error("추천 결과의 일정 데이터가 올바르지 않습니다.");
  }

  const candidateMap = new Map(
    candidates.map((item) => [item.contentId, item]),
  );

  // 날짜별 LLM 응답 매핑
  const recommendationMap = new Map<number, LLMRecommendationDay>();

  recommendation.days.forEach((day) => {
    const dayNumber = Number(day.day);

    if (
      Number.isInteger(dayNumber) &&
      dayNumber >= 1 &&
      dayNumber <= schedule.length &&
      !recommendationMap.has(dayNumber)
    ) {
      recommendationMap.set(dayNumber, day);
    }
  });

  // 전체 여행 일정에서 장소 중복 방지
  const usedContentIds = new Set<string>();

  // 서버의 schedule을 기준으로 정확한 날짜 생성
  const days: RecommendationDay[] = schedule.map((scheduledDay) => {
    const recommendedDay = recommendationMap.get(scheduledDay.day);

    const places: RecommendationPlace[] = [];
    const dayPlaces = Array.isArray(recommendedDay?.places)
      ? recommendedDay.places
      : [];

    dayPlaces.forEach((place) => {
      const contentId = String(place.contentId ?? "");

      // 실제 후보에 존재하는 장소인지 확인
      const candidate = candidateMap.get(contentId);

      if (!candidate) {
        return;
      }

      // 전체 일정 중복 방지
      if (usedContentIds.has(contentId)) {
        return;
      }

      // 하루 최대 장소 수 제한
      if (places.length >= MAX_PLACES_PER_DAY) {
        return;
      }

      usedContentIds.add(contentId);

      places.push({
        ...candidate,
        reason: place.reason ?? "",
        visitOrder: places.length + 1,
      });
    });

    return {
      day: scheduledDay.day,
      date: scheduledDay.date ?? "",
      places,
    };
  });

  return {
    title: recommendation.title || "맞춤 여행 코스",
    description: recommendation.description || "취향에 맞춘 여행 코스입니다.",
    days,
  };
}

// ========================================
// API Route
// ========================================

export async function POST(req: Request) {
  try {
    // 1. 요청 데이터
    const body = await req.json();

    const preference = body?.preference as TravelPreference | undefined;

    // 2. 기본 데이터 검증
    if (
      !preference ||
      !Array.isArray(preference.interests) ||
      preference.interests.length === 0 ||
      !Array.isArray(preference.preferredRegions) ||
      preference.preferredRegions.length < MIN_PREFERRED_REGIONS
    ) {
      return NextResponse.json(
        {
          message: "여행 취향 정보가 부족합니다.",
        },
        {
          status: 400,
        },
      );
    }

    const regions = normalizePreferredRegions(preference.preferredRegions);

    if (
      regions.length < MIN_PREFERRED_REGIONS ||
      regions.length > MAX_PREFERRED_REGIONS
    ) {
      return NextResponse.json(
        {
          message: `선호 지역은 ${MIN_PREFERRED_REGIONS}개 이상 ${MAX_PREFERRED_REGIONS}개 이하로 선택해야 합니다.`,
        },
        {
          status: 400,
        },
      );
    }

    // 3. 날짜 검증 및 여행 일정 생성
    let schedule: TravelSchedule[];

    try {
      schedule = createTravelSchedule(preference.travelPeriod);
    } catch (error) {
      return NextResponse.json(
        {
          message:
            error instanceof Error
              ? error.message
              : "여행 날짜가 올바르지 않습니다.",
        },
        {
          status: 400,
        },
      );
    }

    console.log("[여행 추천 요청]", {
      regions,
      regionCount: regions.length,
      preference,
      schedule,
      totalDays: schedule.length,
    });

    // 4. 다중 지역 관광지 후보 수집
    const candidates = await getTourismCandidates(preference, regions);

    if (candidates.length === 0) {
      return NextResponse.json(
        {
          message: "조건에 맞는 관광지를 찾지 못했습니다.",
          detail: "KTO API 검색 결과가 0개입니다.",
        },
        {
          status: 404,
        },
      );
    }

    console.log("[Groq 추천 요청]", {
      candidateCount: candidates.length,
      totalDays: schedule.length,
      regionCount: regions.length,
    });

    // 5. Groq 여행 추천
    const recommendation = await createRecommendation(
      preference,
      regions,
      candidates,
      schedule,
    );

    // 6. 추천 결과 검증 및 날짜 보정
    const validatedRecommendation = validateRecommendation(
      recommendation,
      candidates,
      schedule,
    );

    // 7. 유효한 추천 장소가 있는지 확인
    const hasPlaces = validatedRecommendation.days.some(
      (day) => day.places.length > 0,
    );

    if (!hasPlaces) {
      throw new Error("실제 관광지 후보와 일치하는 추천 장소가 없습니다.");
    }

    // 8. 최종 응답
    const response: RecommendationApiResponse = {
      success: true,
      data: {
        title: validatedRecommendation.title,
        description: validatedRecommendation.description,

        startDate: schedule[0].date ?? "",
        endDate: schedule[schedule.length - 1].date ?? "",
        totalDays: schedule.length,

        days: validatedRecommendation.days,
      },
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error("[RECOMMEND ERROR]", error);

    return NextResponse.json(
      {
        message: "여행 추천 중 오류가 발생했습니다.",

        detail:
          error instanceof Error
            ? error.message
            : "알 수 없는 오류가 발생했습니다.",
      },
      {
        status: 500,
      },
    );
  }
}
