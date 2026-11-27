// LLM API 요청 응답 데이터 타입 - /ai 페이지

import type { Preference } from "./preference";

interface TourismCandidate {
  contentId: string;
  title: string;
  address: string;
  contentTypeId: string;
  category: string;
  image: string;
  mapX: number | null;
  mapY: number | null;
}

// LLM이 생성하는 장소 데이터
interface LLMRecommendationPlace extends TourismCandidate {
  contentId: string;
  reason: string;
  visitOrder: number;
}

// LLM이 생성하는 날짜별 데이터
interface LLMRecommendationDay {
  day: number;
  date: string;
  places: LLMRecommendationPlace[];
}

// LLM 원본 응답
export interface LLMRecommendationResponse {
  title: string;
  description: string;
  days: LLMRecommendationDay[];
}

// 최종 여행 추천 응답
export interface RecommendationResponse {
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  totalDays: number;
  days: LLMRecommendationDay[];
}

// 실제 관광지 상세 데이터
export interface RecommendationPlace {
  contentId: string;
  title: string;
  address: string;
  imageUrl: string;
  latitude: number;
  longitude: number;
  description: string;
}

// API 요청 타입
export interface RecommendationRequest {
  preference: Preference;
}

// API 응답 타입
export interface RecommendationApiResponse {
  success: boolean;
  data: RecommendationResponse;
}
