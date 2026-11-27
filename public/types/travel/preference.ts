// 여행 취향 관련 타입

import { TravelPeriod } from "./recommendation";

// 카테고리 타입 (parentCode는 음식FD 다음 카페FB05 이렇게 있고 카페 카테고리 사용되는 경우)
export interface Interest {
  name: string;
  code: string;
  parentCode?: string;
}

// step 4 여행 분위기 선택 타입
export interface Atmosphere {
  title: string;
}

export interface RegionCodes {
  name: string;
  code: string;
}

export interface TravelPreference {
  travelStyle: string;
  interests: Interest[];
  companion: string;
  atmospheres: Atmosphere[];
  preferredRegions: RegionCodes[];
  startDate: string;
  endDate: string;
  travelPeriod: TravelPeriod;
  additionalPreference: string;
}
