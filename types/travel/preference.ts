// 사용자 설문조사에 입력한 데이터 타입
export interface Preference {
  travelStyle: string;
  interests: {
    name: string;
    code: string;
  }[];
  companion: string;
  atmospheres: string[];
  preferredRegions: string[];
  additionalPreference: string;
}
