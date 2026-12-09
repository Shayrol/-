import { NextResponse } from "next/server";
import Groq from "groq-sdk";

import { getTourismInfo } from "@/app/service/travel/travel_list/list.api";
import { getKeywordInfo } from "@/app/service/travel/travel_list/list.search.api";
import {
  TravelItem,
  TravelResponse,
} from "@/app/service/travel/travel_list/list.types";
import { TourismCandidate } from "@/public/types/travel/recommendation";
import { TravelPreference } from "@/public/types/travel/preference";

// ========================================
// Constants & Types
// ========================================

const MAX_PREFERRED_REGIONS = 16;
const MAX_CANDIDATES_PER_REGION = 25;
const MAX_TOTAL_CANDIDATES = 60;
const MAX_LLM_CANDIDATES = 60;
const MAX_PLACES_PER_CATEGORY = 2; // 지역 내 카테고리별 최대 추천 개수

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

interface CandidateWithRegion extends TourismCandidate {
  regionCode: string;
  regionName: string;
}

interface AdditionalSearchIntent {
  subRegionName: string | null;
  searchKeywords: string[];
}

interface LLMRecommendedPlace {
  contentId: string;
  categoryName: string;
  reason: string;
}

interface LLMRecommendedRegion {
  regionName: string;
  places: LLMRecommendedPlace[];
}

interface LLMRecommendationResponse {
  title: string;
  description: string;
  tag: string[];
  regions: LLMRecommendedRegion[];
}

export interface RecommendedPlace extends TourismCandidate {
  categoryName: string;
  reason: string;
}

export interface RecommendedRegionGroup {
  regionCode: string;
  regionName: string;
  places: RecommendedPlace[];
}

export interface RecommendationApiResponse {
  success: boolean;
  data: {
    title: string;
    tag: string[];
    description: string;
    regions: RecommendedRegionGroup[];
  };
}

// ========================================
// Region Utility
// ========================================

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

function getItems(data: TravelResponse): TravelItem[] {
  const items = data?.response?.body?.items?.item;

  if (!items) {
    return [];
  }

  return Array.isArray(items) ? items : [items];
}

function normalizeTourism(
  item: TravelItem,
  region?: PreferredRegion,
): CandidateWithRegion | null {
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
    regionCode: region?.code ?? "ALL",
    regionName: region?.name ?? "전국",
  };
}

function removeDuplicates(items: CandidateWithRegion[]): CandidateWithRegion[] {
  const map = new Map<string, CandidateWithRegion>();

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

function mergeRegionalCandidates(
  perRegionLists: CandidateWithRegion[][],
  maxTotal: number,
): CandidateWithRegion[] {
  const trimmedLists = perRegionLists.map((list) =>
    removeDuplicates(list).slice(0, MAX_CANDIDATES_PER_REGION),
  );

  const interleaved: CandidateWithRegion[] = [];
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
// Search Intent Extraction
// ========================================

function extractSearchIntentFallback(text: string): AdditionalSearchIntent {
  const subRegionMatch = text.match(/([가-힣]{1,5}(?:시|군|구|읍|면|동))/);
  const subRegionName = subRegionMatch ? subRegionMatch[1] : null;

  const stopWords = new Set([
    "주변",
    "근처",
    "추천",
    "해줘",
    "알려줘",
    "가고싶어",
    "좋은",
    "곳",
  ]);
  const words = text
    .replace(/[^\w가-힣\s]/g, " ")
    .split(/\s+/)
    .map((w) => w.trim())
    .filter((w) => w.length >= 2 && !stopWords.has(w) && w !== subRegionName);

  return {
    subRegionName,
    searchKeywords: [...new Set(words)].slice(0, 4),
  };
}

async function extractSearchIntent(
  additionalPreference?: string,
): Promise<AdditionalSearchIntent> {
  const trimmed = additionalPreference?.trim();
  if (!trimmed) {
    return { subRegionName: null, searchKeywords: [] };
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return extractSearchIntentFallback(trimmed);
  }

  const groq = new Groq({ apiKey });

  try {
    const completion = await groq.chat.completions.create({
      model: "openai/gpt-oss-20b",
      temperature: 0,
      response_format: { type: "json_object" },
      max_completion_tokens: 256,
      messages: [
        {
          role: "system",
          content: `
            사용자의 추가 요청사항에서 한국관광공사 TourAPI 검색에 쓸 핵심 정보를 JSON으로 추출해.
            - subRegionName: 시/군/구/동 등 세부 지역명이 있으면 추출 (예: "계양구", "해운대구"). 시/도("인천", "서울")만 있으면 null.
            - searchKeywords: 장소명(title) 검색에 쓸 짧은 단일 키워드 1~4개. 지역명과 장소 유형을 붙이지 말고 분리해.
              (예: "계양구 주변 시장 추천해줘" -> ["시장", "전통시장", "계양"], "반려동물 동반 카페" -> ["카페", "애견", "반려동물"])
            반드시 {"subRegionName": string | null, "searchKeywords": string[]} 형태로만 반환해.
          `.trim(),
        },
        { role: "user", content: trimmed },
      ],
    });

    const parsed = JSON.parse(completion.choices[0]?.message?.content ?? "{}");

    const subRegionName =
      typeof parsed.subRegionName === "string" && parsed.subRegionName.trim()
        ? parsed.subRegionName.trim()
        : null;

    const searchKeywords = Array.isArray(parsed.searchKeywords)
      ? parsed.searchKeywords
          .map((k: unknown) => String(k).trim())
          .filter(Boolean)
          .slice(0, 4)
      : [];

    if (!subRegionName && searchKeywords.length === 0) {
      return extractSearchIntentFallback(trimmed);
    }

    return { subRegionName, searchKeywords };
  } catch (error) {
    console.warn("[추가 조건 키워드 추출 실패 - 폴백 사용]", error);
    return extractSearchIntentFallback(trimmed);
  }
}

// ========================================
// Tourism Retrieval
// ========================================

async function getSingleRegionCandidates(
  preference: TravelPreference,
  region: PreferredRegion | undefined,
  baseKeywords: string[],
  intent: AdditionalSearchIntent,
): Promise<CandidateWithRegion[]> {
  const interests = preference.interests ?? [];

  // 1) 추가 요청 키워드 검색 (최우선)
  const additionalKeywordTasks = intent.searchKeywords.map((keyword) => ({
    priority: 1,
    name: `[${region?.name ?? "전국"}(${region?.code ?? "ALL"})] 추가조건 키워드 검색: ${keyword}`,
    request: () =>
      getKeywordInfo({
        keyword,
        lDongRegnCd: region?.code,
        pageNo: 1,
      }),
  }));

  // 2) 세부 지역(시군구)이 명시된 경우 1~2페이지까지 조회해 누락 방지
  const pagesToFetch = intent.subRegionName ? [1, 2] : [1];

  const categoryTasks = interests.flatMap((interest) =>
    pagesToFetch.map((pageNo) => ({
      priority: 2,
      name: `[${region?.name ?? "전국"}(${region?.code ?? "ALL"})] 카테고리 검색: ${interest.name} (${interest.code}, p.${pageNo})`,
      request: () =>
        getTourismInfo({
          lDongRegnCd: region?.code,
          lclsSystm1: interest.parentCode ?? interest.code,
          lclsSystm2: interest.parentCode ? interest.code : undefined,
          pageNo,
        }),
    })),
  );

  // 3) 기본 카테고리 키워드 검색
  const baseKeywordTasks = baseKeywords.map((keyword) => ({
    priority: 3,
    name: `[${region?.name ?? "전국"}(${region?.code ?? "ALL"})] 기본 키워드 검색: ${keyword}`,
    request: () =>
      getKeywordInfo({
        keyword,
        lDongRegnCd: region?.code,
        pageNo: 1,
      }),
  }));

  const tasks = [
    ...additionalKeywordTasks,
    ...categoryTasks,
    ...baseKeywordTasks,
  ];
  const results = await Promise.allSettled(tasks.map((task) => task.request()));

  const priorityItems: TravelItem[] = [];
  const normalItems: TravelItem[] = [];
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

      if (task.priority === 1) {
        priorityItems.push(...data);
      } else {
        normalItems.push(...data);
      }
    } else {
      failureCount++;
      console.error(`[검색 실패] ${task.name}`, {
        error: result.reason,
      });
    }
  });

  if (successCount === 0 && failureCount > 0) {
    throw new Error(
      `[${region?.name ?? "전국"}] KTO 관광지 검색 요청이 모두 실패했습니다.`,
    );
  }

  const normalizeList = (list: TravelItem[]) =>
    list
      .map((item) => normalizeTourism(item, region))
      .filter((item): item is CandidateWithRegion => item !== null);

  const normalizedPriority = normalizeList(priorityItems);
  const normalizedNormal = normalizeList(normalItems);

  const combined = removeDuplicates([
    ...normalizedPriority,
    ...normalizedNormal,
  ]);

  // 세부 지역명이 있으면 해당 주소나 제목이 포함된 후보를 최상단으로 정렬
  const subRegion = intent.subRegionName;
  if (subRegion) {
    combined.sort((a, b) => {
      const aMatch =
        a.address.includes(subRegion) || a.title.includes(subRegion) ? 1 : 0;
      const bMatch =
        b.address.includes(subRegion) || b.title.includes(subRegion) ? 1 : 0;
      return bMatch - aMatch;
    });
  }

  return combined;
}

async function getTourismCandidates(
  preference: TravelPreference,
  regions: PreferredRegion[],
): Promise<CandidateWithRegion[]> {
  const interests = preference.interests ?? [];

  const baseKeywords = [
    ...new Set(
      interests.flatMap((interest) => [
        interest.name,
        ...(INTEREST_KEYWORDS[interest.code] ??
          INTEREST_KEYWORDS[interest.code.slice(0, 2)] ??
          []),
      ]),
    ),
  ].slice(0, 8);

  const intent = await extractSearchIntent(preference.additionalPreference);

  console.log("[추가 조건 검색 의도 추출]", intent);

  if (regions.length === 0) {
    return getSingleRegionCandidates(
      preference,
      undefined,
      baseKeywords,
      intent,
    );
  }

  console.log("[다중 지역 관광지 검색 시작]", {
    regions,
    regionCount: regions.length,
    interests,
    baseKeywords,
    intent,
  });

  const regionResults = await Promise.allSettled(
    regions.map((region) =>
      getSingleRegionCandidates(preference, region, baseKeywords, intent),
    ),
  );

  const perRegionCandidates: CandidateWithRegion[][] = [];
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
  candidates: CandidateWithRegion[],
): Promise<LLMRecommendationResponse> {
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    throw new Error("GROQ_API_KEY가 설정되지 않았습니다.");
  }

  const groq = new Groq({ apiKey });

  const isNationwide = regions.length === 0;
  const candidateLimit = isNationwide ? 30 : MAX_LLM_CANDIDATES;

  const simplifiedCandidates = candidates
    .slice(0, candidateLimit)
    .map((item) => ({
      contentId: item.contentId,
      regionName: item.regionName,
      title: item.title,
      address: item.address,
      category: item.category,
    }));

  const selectedCategories = (preference.interests ?? []).map((i) => i.name);

  const completion = await groq.chat.completions.create({
    model: "openai/gpt-oss-20b",
    temperature: 0.2,
    response_format: { type: "json_object" },
    max_completion_tokens: 8192,
    messages: [
      {
        role: "system",
        content: `
          너는 사용자의 취향과 관심 카테고리에 맞춰 지역별 장소를 추천하는 여행 큐레이션 AI야.
          날짜별/일차별 여행 일정(코스)을 짜는 것이 아니라, 요청된 지역별로 어울리는 장소를 카테고리마다 골고루 추천해야 해.

          [핵심 추천 규칙]
            1. 제공된 candidates(관광지 후보) 안에서만 장소를 선택해. 존재하지 않는 contentId를 만들지 마.
            2. 전체 응답에서 동일한 contentId가 중복되지 않도록 해.
            3. 지역별 균등 추천 (isNationwide === false 인 경우):
              - selectedRegions에 포함된 **모든 지역**을 regions 배열에 각각 1개 객체로 포함해. (특정 지역을 임의로 누락하거나 한 지역에만 몰아 추천하지 마.)
              - 각 지역(regionName)마다 선택된 카테고리(selectedCategories)를 고르게 반영해 **지역당 최소 1곳 이상, 카테고리당 1~${MAX_PLACES_PER_CATEGORY}곳** 추천해.
              - 예: selectedRegions가 ["서울", "인천"]이고 selectedCategories가 ["음식", "캠핑"]이면, "서울"과 "인천" 양쪽 모두에 장소를 배분해.
              - 만약 특정 지역에 정확히 일치하는 후보가 부족하더라도, 해당 지역을 비워두지 말고 [6. 조건 검증 및 대체 추천 규칙]에 따라 인근/대안 후보를 활용해 해당 지역의 추천 항목을 채워.
            4. [전국 추천 규칙 (isNationwide === true 인 경우)]
              - regionName을 "전국" 하나로 묶지 말고, 후보들의 address(예: 서울, 부산, 강원, 제주 등)를 참고해 여러 시/도에 고르게 분산되도록 추천해.
              - 가능한 한 다양한 지역에서 각 카테고리별로 1~2곳씩 추천해. (단, regions 배열은 "전국" 1개 그룹으로 반환하거나 실제 지역명 단위로 묶어도 됨 — 아래 응답 형식 준수)
            5. 사용자의 선호 분위기(atmospheres), 동행 유형, 여행 스타일을 반영해 장소를 선정하고 reason에 자연스럽게 녹여 써.
            6. [조건 검증 및 대체 추천 규칙] — ${preference.additionalPreference}가 있는 경우 아래 기준을 따라:
              - [원칙: 거짓 정보 생성 금지]
                후보 데이터(title, address, category)에 명시되지 않은 시설 조건(반려동물 동반, 주차 가능 등)을 "무조건 가능하다"고 단정 지어 꾸며 쓰지 마.
              - [1순위: 지역 및 카테고리 일치]
                1) 세부 지역(시/군/구) 요청이 있으면 address에 해당 지역명이 포함된 후보를 최우선으로 선택해. (다른 시/군/구 장소 혼합 금지)
                2) 조건 키워드가 title이나 category에서 직접 확인되는 장소(예: "애견카페", "계양산전통시장")를 최우선으로 선택해.
              - [2순위: 대안 추천 및 자연스러운 안내]
                1) 세부 지역이나 원하는 유형의 장소가 후보에 없다면, 같은 지역/카테고리 내에서 가장 가까운 대안 장소를 추천하되 reason 앞부분에 대안 추천 이유를 밝혀줘.
                  (예: "요청하신 계양구 내 시장 후보가 부족해, 인근 부평구의 대표 전통시장인 부평종합시장을 추천합니다.")
                2) 반려동물 동반·주차 등 후보 데이터만으로 확인이 안 되는 시설 조건은 reason을 온통 "확인 필요"로 채우지 말고, 장소의 매력과 추천 이유를 먼저 충실히 작성한 뒤 문장 마지막에만 한 줄로 짧게 덧붙여.
                  (예: "...분위기를 즐기기 좋은 카페입니다. 단, 반려동물 동반 가능 여부는 방문 전 매장에 확인이 필요합니다.")

          [응답 JSON 형식]
          반드시 아래 JSON 스키마만 반환해.

          {
            "title": "추천 테마 제목 (예: 인천·서울 맛집 & 캠핑)",
            "description": "전체 추천 요약 설명 (조건에 맞는 대안 추천이 포함된 경우 요약에도 간략히 안내)",
            "tag": ["연인과 함께", "감성적인", "캠핑", "인천 · 서울"],
            "regions": [
              {
                "regionName": "인천",
                "places": [
                  {
                    "contentId": "후보의 contentId 그대로",
                    "categoryName": "선택된 카테고리명 (예: 음식, 캠핑)",
                    "reason": "추천 이유 (대안 추천 사유 및 확인 필요 사항이 있다면 자연스럽게 포함)"
                  }
                ]
              }
            ]
          }

          [최종 검증]
            - selectedRegions가 비어있지 않다면, 반환된 regions의 regionName이 selectedRegions와 일치하는가?
            - 모든 contentId가 제공된 candidates에 존재하는가?
            - 중복된 contentId가 없는가?
            - candidates 정보에 없는 사실(예: 반려동물 동반 가능, 특정 시군구 위치)을 거짓으로 지어내지 않았는가?
            - 세부 지역이나 특정 조건이 맞지 않아 대안을 추천한 경우, reason에 그 이유가 명확히 적혀 있는가?
            - "tag"는 문자열 배열(string[]) 형태로, 핵심 키워드와 preference를 반영해 3~5개 생성해.
            - 반드시 JSON만 반환해.
        `.trim(),
      },
      {
        role: "user",
        content: JSON.stringify({
          isNationwide,
          selectedRegions: isNationwide ? ["전국"] : regions.map((r) => r.name),
          selectedCategories,
          preference: {
            interests: preference.interests,
            atmospheres: preference.atmospheres,
            companion: preference.companion,
            travelStyle: preference.travelStyle,
            additionalPreference: preference.additionalPreference,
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
  candidates: CandidateWithRegion[],
  requestedRegions: PreferredRegion[],
): {
  title: string;
  tag: string[];
  description: string;
  regions: RecommendedRegionGroup[];
} {
  if (!recommendation || !Array.isArray(recommendation.regions)) {
    throw new Error("추천 결과의 지역 데이터가 올바르지 않습니다.");
  }

  const candidateMap = new Map(
    candidates.map((item) => [item.contentId, item]),
  );
  const regionCodeMap = new Map(requestedRegions.map((r) => [r.name, r.code]));
  const usedContentIds = new Set<string>();

  const validatedRegions: RecommendedRegionGroup[] = [];

  recommendation.regions.forEach((recRegion) => {
    const regionName = String(recRegion.regionName ?? "").trim() || "전국";
    const rawPlaces = Array.isArray(recRegion.places) ? recRegion.places : [];

    const validPlaces: RecommendedPlace[] = [];

    rawPlaces.forEach((place) => {
      const contentId = String(place.contentId ?? "");
      const candidate = candidateMap.get(contentId);

      if (!candidate || usedContentIds.has(contentId)) {
        return;
      }

      usedContentIds.add(contentId);

      // CandidateWithRegion 내부 필드 제외 후 반환
      const { regionCode: _rc, regionName: _rn, ...baseCandidate } = candidate;

      validPlaces.push({
        ...baseCandidate,
        categoryName: String(place.categoryName ?? candidate.category ?? ""),
        reason: String(place.reason ?? ""),
      });
    });

    if (validPlaces.length > 0) {
      validatedRegions.push({
        regionCode: regionCodeMap.get(regionName) ?? "ALL",
        regionName,
        places: validPlaces,
      });
    }
  });

  return {
    title: recommendation.title || "맞춤 장소 추천",
    tag: recommendation.tag || ["나의 취향", "AI 추천"],
    description:
      recommendation.description || "선택하신 취향과 지역에 맞춘 추천입니다.",
    regions: validatedRegions,
  };
}

// ========================================
// API Route
// ========================================

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const preference = body?.preference as TravelPreference | undefined;

    if (
      !preference ||
      !Array.isArray(preference.interests) ||
      preference.interests.length === 0 ||
      !Array.isArray(preference.preferredRegions)
    ) {
      return NextResponse.json(
        { message: "여행 취향 정보가 부족합니다." },
        { status: 400 },
      );
    }

    const regions = normalizePreferredRegions(preference.preferredRegions);

    if (regions.length > MAX_PREFERRED_REGIONS) {
      return NextResponse.json(
        {
          message: `선호 지역은 최대 ${MAX_PREFERRED_REGIONS}개 이하로 선택해야 합니다.`,
        },
        { status: 400 },
      );
    }

    console.log("[장소 추천 요청]", {
      regions,
      regionCount: regions.length,
      interests: preference.interests,
    });

    const candidates = await getTourismCandidates(preference, regions);

    if (candidates.length === 0) {
      return NextResponse.json(
        {
          message: "조건에 맞는 관광지를 찾지 못했습니다.",
          detail: "KTO API 검색 결과가 0개입니다.",
        },
        { status: 404 },
      );
    }

    const recommendation = await createRecommendation(
      preference,
      regions,
      candidates,
    );

    const validated = validateRecommendation(
      recommendation,
      candidates,
      regions,
    );

    const hasPlaces = validated.regions.some((r) => r.places.length > 0);

    if (!hasPlaces) {
      throw new Error("실제 관광지 후보와 일치하는 추천 장소가 없습니다.");
    }

    const response: RecommendationApiResponse = {
      success: true,
      data: validated,
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error("[RECOMMEND ERROR]", error);

    return NextResponse.json(
      {
        message: "장소 추천 중 오류가 발생했습니다.",
        detail:
          error instanceof Error
            ? error.message
            : "알 수 없는 오류가 발생했습니다.",
      },
      { status: 500 },
    );
  }
}
