// API 요청 및 응답 관련된 타입

export interface TourismCandidate {
  contentId: string;
  title: string;
  address: string;
  contentTypeId: string;
  category: string;
  image: string;
  mapX: number | null;
  mapY: number | null;
}

// export interface LLMRecommendationPlace {
//   contentId: string;
//   reason: string;
//   visitOrder: number;
// }

// export interface LLMRecommendationDay {
//   day: number;
//   date: string;
//   places: LLMRecommendationPlace[];
// }

// export interface LLMRecommendationResponse {
//   title: string;
//   description: string;
//   days: LLMRecommendationDay[];
// }

// export interface RecommendationPlace extends TourismCandidate {
//   reason: string;
//   visitOrder: number;
// }

// export interface RecommendationDay {
//   day: number;
//   date: string;
//   places: RecommendationPlace[];
// }

// export interface RecommendationResponse {
//   title: string;
//   description: string;
//   days: RecommendationDay[];
// }

// export type TravelPeriod =
//   | {
//       type: "date";
//       startDate: string;
//       endDate: string;
//     }
//   | {
//       type: "duration";
//       days: number;
//     };

// export interface TravelSchedule {
//   day: number;
//   date?: string;
// }

// export interface ResultLLM {
//   data: {
//     title: string;
//     description: string;
//     startDate: string;
//     endDate: string;
//     totalDays: number;
//     days: RecommendationDay[];
//   };
// }
