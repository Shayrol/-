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
const RECOMMENDATION_NUM_OF_ROWS = 60; // 카테고리 검색 시 최대 가져올 관광지 개수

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
// Region & Category Utility
// ========================================

function getAllowedCategoryCodes(preference: TravelPreference): Set<string> {
  return new Set(
    (preference.interests ?? [])
      .map((item) => String(item.parentCode ?? item.code ?? "").trim())
      .filter(Boolean),
  );
}

function isMatchingCategory(
  item: CandidateWithRegion,
  allowedCodes: Set<string>,
): boolean {
  if (allowedCodes.size === 0) {
    return true;
  }
  const code = String(item.category ?? "").trim();
  return code.length > 0 && allowedCodes.has(code);
}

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

// 응답 구조 꺼내기 + 배열 통일
function getItems(data: TravelResponse): TravelItem[] {
  const items = data?.response?.body?.items?.item;

  if (!items) {
    return [];
  }

  return Array.isArray(items) ? items : [items];
}

// 내부 표준 스키마로 변환 - API 응답 기준이 아닌..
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

// 기준 중복 제거 및 정보 병합 - 같은 장소(contentId)가 들어오면 하나로 합침 + 합치는 과정에 image, address, mapX, mapY 중 비어 있으면 채워 넣음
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

// 여러 지역 후보를 고르게 섞어 상한선 맞추기 위한 함수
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
// Search Intent Extraction (additionalPreference / 추가 요청사항에 대한 키워드 추출용 - 지역 + 키워드)
// ========================================

// extractSearchIntent의 LLM API에 문제가 생길 시 최소한의 분류 대안로직
// - extractSearchIntent 실패 시 내 기준 규칙 기반으로 최소한 분류를 통해 좀더 정확성 높이기 위함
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

// 시/군/구 세부 지역 요청 시 검색 결과를 통해 해당 지역 필터 LLM API로 추출 - 예) 계양구 주변 맛집 추천해줘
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
// Tourism Retrieval (카테고리 1순위 조회 및 필터링)
// ========================================

async function getSingleRegionCandidates(
  preference: TravelPreference,
  region: PreferredRegion | undefined,
  baseKeywords: string[],
  intent: AdditionalSearchIntent,
  allowedCodes: Set<string>,
): Promise<CandidateWithRegion[]> {
  const interests = preference.interests ?? [];
  const pagesToFetch = intent.subRegionName ? [1, 2] : [1];

  // 1) 선택 카테고리 기반 목록 조회 (가장 신뢰도 높은 1순위 소스)
  const categoryTasks = interests.flatMap((interest) =>
    pagesToFetch.map((pageNo) => ({
      priority: 1,
      name: `[${region?.name ?? "전국"}(${region?.code ?? "ALL"})] 카테고리 검색: ${interest.name} (${interest.code}, p.${pageNo})`,
      request: () =>
        getTourismInfo({
          lDongRegnCd: region?.code,
          lclsSystm1: interest.parentCode ?? interest.code,
          lclsSystm2: interest.parentCode ? interest.code : undefined,
          pageNo,
          numOfRows: RECOMMENDATION_NUM_OF_ROWS,
        }),
    })),
  );

  // 2) 추가 요청 키워드 검색
  const additionalKeywordTasks = intent.searchKeywords.map((keyword) => ({
    priority: 2,
    name: `[${region?.name ?? "전국"}(${region?.code ?? "ALL"})] 추가조건 키워드 검색: ${keyword}`,
    request: () =>
      getKeywordInfo({
        keyword,
        lDongRegnCd: region?.code,
        pageNo: 1,
      }),
  }));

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
    ...categoryTasks,
    ...additionalKeywordTasks,
    ...baseKeywordTasks,
  ];
  const results = await Promise.allSettled(tasks.map((task) => task.request()));

  const categoryItems: TravelItem[] = [];
  const keywordItems: TravelItem[] = [];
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
        categoryItems.push(...data);
      } else {
        keywordItems.push(...data);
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

  const normalizedCategory = normalizeList(categoryItems);
  const normalizedKeyword = normalizeList(keywordItems);

  // 키워드 검색 결과 중에서도 선택 카테고리와 일치하는 항목만 우선 사용
  const matchingKeyword = normalizedKeyword.filter((item) =>
    isMatchingCategory(item, allowedCodes),
  );

  let combined = removeDuplicates([...normalizedCategory, ...matchingKeyword]);

  // 선택 카테고리에 해당하는 후보가 아예 없을 때만 비카테고리 키워드 결과를 차선으로 포함
  if (combined.length === 0 && normalizedKeyword.length > 0) {
    console.warn(
      `[${region?.name ?? "전국"}] 선택 카테고리(${Array.from(allowedCodes).join(", ")}) 후보가 없어 키워드 결과로 폴백합니다.`,
    );
    combined = removeDuplicates(normalizedKeyword);
  }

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
  allowedCodes: Set<string>,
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
      allowedCodes,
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
      getSingleRegionCandidates(
        preference,
        region,
        baseKeywords,
        intent,
        allowedCodes,
      ),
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
    reasoning_effort: "low",
    response_format: { type: "json_object" },
    max_completion_tokens: 4096,
    messages: [
      {
        role: "system",
        content: `
          너는 사용자의 취향과 관심 카테고리에 맞춰 지역별 장소를 추천하는 여행 큐레이션 AI야.
          날짜별/일차별 여행 일정(코스)을 짜는 것이 아니라, 요청된 지역별로 어울리는 장소를 카테고리마다 골고루 추천해야 해.

          [추천 판단 우선순위]
          - 1순위(절대 기준): 사용자가 선택한 카테고리(${selectedCategories.join(", ")}) 및 candidates의 category 코드(FD:맛집, SH:쇼핑, NA:자연, EV:축제, EX:체험, HS:역사, LS:레저, VE:문화, AC:숙박, C01:코스)
          - 2순위(선별 기준): 선택된 카테고리 후보들 **내부에서** preference.additionalPreference, atmospheres, companion, travelStyle을 반영해 최적의 장소를 선별

          [핵심 추천 규칙]
            1. 반드시 제공된 candidates 배열에 존재하는 contentId만 선택하고, 중복 선택하지 마.
            2. 사용자가 선택한 카테고리(${selectedCategories.join(", ")})와 일치하는 후보만 골라. 다른 카테고리의 시설(예: 맛집 선택 시 테마관·박물관·유적지·문화시설)은 절대 선택하지 마.
            3. 분위기(atmospheres), 동행 유형(companion), 여행 스타일(travelStyle), 추가 요청(additionalPreference)은 선택된 카테고리 내부에서 장소를 고르는 기준으로만 사용해.
              - 예: 맛집(FD) + "옛날 생각나는 장소" -> 노포, 오래된 로컬 식당, 전통 한식당 등 음식점 중에서 감성에 맞는 곳을 선택.
            4. ${
              isNationwide
                ? "전국 추천이므로 candidates의 address(서울, 부산, 인천, 경북, 제주 등)를 참고해 여러 시/도에 고르게 분산해 4~6곳 추천해."
                : `selectedRegions의 모든 지역을 regions 배열에 포함하고, 각 지역마다 카테고리별로 1~${MAX_PLACES_PER_CATEGORY}곳씩 추천해.`
            }
            5. candidates 데이터에 없는 시설·편의 조건(주차, 예약, 반려동물 가능 여부 등)을 지어내지 마. 사용자가 특정 편의시설을 명시적으로 요구한 경우에만 reason 마지막 문장에 "방문 전 해당 조건 가능 여부를 매장에 확인해 보세요."를 붙여.
            6. reason은 장소 특징과 사용자 취향 연결 근거를 담아 1~2문장으로 간결하게 작성해.
            7. categoryName에는 "${selectedCategories[0] ?? ""}"처럼 사용자가 선택한 카테고리 name 그대로 넣어.

          [응답 JSON 스키마]
          반드시 아래 JSON 스키마만 반환해.

          {
            "title": "추천 테마 제목",
            "description": "전체 추천 요약 설명 (1~2문장)",
            "tag": ["태그1", "태그2", "태그3"],
            "regions": [
              {
                "regionName": "지역명 (전국의 경우 '전국')",
                "places": [
                  {
                    "contentId": "후보의 contentId 그대로",
                    "categoryName": "선택 카테고리 name 그대로",
                    "reason": "장소 특징과 사용자 취향 연결 근거 (1~2문장)"
                  }
                ]
              }
            ]
          }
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
// Recommendation Validation (카테고리 불일치 2차 방어)
// ========================================

function validateRecommendation(
  recommendation: LLMRecommendationResponse,
  candidates: CandidateWithRegion[],
  requestedRegions: PreferredRegion[],
  allowedCodes: Set<string>,
): {
  title: string;
  tag: string[];
  description: string;
  regions: RecommendedRegionGroup[];
} {
  if (!recommendation || !Array.isArray(recommendation.regions)) {
    throw new Error("추천 결과의 지역 데이터가 올바르지 않습니다.");
  }

  const hasMatchingCandidate = candidates.some((item) =>
    isMatchingCategory(item, allowedCodes),
  );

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

      // 선택 카테고리 후보가 존재하는데 LLM이 다른 카테고리(예: VE)를 고른 경우 차단
      if (
        hasMatchingCandidate &&
        !isMatchingCategory(candidate, allowedCodes)
      ) {
        console.warn(
          `[카테고리 불일치 제외] contentId=${candidate.contentId}, title=${candidate.title}, category=${candidate.category}`,
        );
        return;
      }

      usedContentIds.add(contentId);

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

    const allowedCodes = getAllowedCategoryCodes(preference);

    console.log("[장소 추천 요청]", {
      regions,
      regionCount: regions.length,
      interests: preference.interests,
      allowedCodes: Array.from(allowedCodes),
    });

    const candidates = await getTourismCandidates(
      preference,
      regions,
      allowedCodes,
    );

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
      allowedCodes,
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
