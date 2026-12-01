// LLM API 요청 응답 데이터 타입 - /ai 페이지

import { TourismCandidate } from "@/public/types/travel/recommendation";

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
