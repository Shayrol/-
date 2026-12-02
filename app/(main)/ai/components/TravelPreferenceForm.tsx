// "use client";

// import { RecommendationApiResponse } from "@/types/travel/recommendation";
// import { useState } from "react";
// import TravelStyleStep from "./steps/TravelStyleStep";
// import TravelInterestStep from "./steps/TravelInterestStep";
// import TravelCompanionStep from "./steps/TravelCompanionStep";
// import TravelAtmosphereStep from "./steps/TravelAtmosphereStep";
// import TravelRegionStep from "./steps/TravelRegionStep";
// import TravelAdditionalStep from "./steps/TravelAdditionalStep";
// import PreferenceProgress from "./PreferenceProgress";
// import PreferenceNavigation from "./PreferenceNevigation";
// import { TravelPreference } from "@/public/types/travel/preference";

// export default function AiPage() {
//   const [currentStep, setCurrentStep] = useState(1);
//   const [preference, setPreference] = useState<TravelPreference>({
//     travelStyle: "",
//     interests: [],
//     companion: "",
//     atmospheres: [],
//     preferredRegions: [],
//     additionalPreference: "",
//   });
//   const [loading, setLoading] = useState(false);
//   const [result, setResult] = useState<RecommendationApiResponse | null>(null);
//   const [error, setError] = useState("");

//   console.log("선택 데이터: ", preference);
//   console.log("LLM API 결과: ", result);

//   const handleRecommend = async () => {
//     try {
//       setLoading(true);
//       setError("");
//       // setResult(null);

//       const response = await fetch("/api/recommend", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           preference,
//         }),
//       });

//       const data: RecommendationApiResponse = await response.json();

//       if (!response.ok || !data.success) {
//         throw new Error("추천 요청에 실패했습니다.");
//       }

//       setResult(data);
//     } catch (error) {
//       setError(
//         error instanceof Error ? error.message : "추천 요청에 실패했습니다.",
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handlePreferenceChange = <K extends keyof TravelPreference>(
//     key: K,
//     value: TravelPreference[K],
//   ) => {
//     setPreference((prev) => ({
//       ...prev,
//       [key]: value,
//     }));
//   };

//   const handleNext = () => {
//     if (currentStep < 6) {
//       setCurrentStep((prev) => prev + 1);
//     }
//   };

//   const handlePrevious = () => {
//     if (currentStep > 1) {
//       setCurrentStep((prev) => prev - 1);
//     }
//   };

//   return (
//     <main className="flex flex-col justify-center gap-10 w-full py-16 px-6 max-w-7xl pb-32">
//       <PreferenceProgress currentStep={currentStep} />
//       {currentStep === 1 && (
//         <TravelStyleStep
//           value={preference.travelStyle}
//           onChange={(value) => handlePreferenceChange("travelStyle", value)}
//         />
//       )}

//       {currentStep === 2 && (
//         <TravelInterestStep
//           value={preference.interests}
//           onChange={(value) => handlePreferenceChange("interests", value)}
//         />
//       )}

//       {currentStep === 3 && (
//         <TravelCompanionStep
//           value={preference.companion}
//           onChange={(value) => handlePreferenceChange("companion", value)}
//         />
//       )}

//       {currentStep === 4 && (
//         <TravelAtmosphereStep
//           value={preference.atmospheres}
//           onChange={(value) => handlePreferenceChange("atmospheres", value)}
//         />
//       )}

//       {currentStep === 5 && (
//         <TravelRegionStep
//           value={preference.preferredRegions}
//           onChange={(value) =>
//             handlePreferenceChange("preferredRegions", value)
//           }
//         />
//       )}

//       {currentStep === 6 && (
//         <TravelAdditionalStep
//           value={preference.additionalPreference}
//           onChange={(value) =>
//             handlePreferenceChange("additionalPreference", value)
//           }
//         />
//       )}

//       <PreferenceNavigation
//         currentStep={currentStep}
//         onNext={handleNext}
//         onPrevious={handlePrevious}
//         handleRecommend={handleRecommend}
//       />
//     </main>
//   );
// }

"use client";

import { RecommendationApiResponse } from "@/types/travel/recommendation";
import { useEffect, useState } from "react";
import TravelStyleStep from "./steps/TravelStyleStep";
import TravelInterestStep from "./steps/TravelInterestStep";
import TravelCompanionStep from "./steps/TravelCompanionStep";
import TravelAtmosphereStep from "./steps/TravelAtmosphereStep";
import TravelRegionStep from "./steps/TravelRegionStep";
import TravelAdditionalStep from "./steps/TravelAdditionalStep";
import PreferenceProgress from "./PreferenceProgress";
import PreferenceNavigation from "./PreferenceNevigation";
import { TravelPreference } from "@/public/types/travel/preference";
import Preference from "./result/Preference";

const STORAGE_KEY = "yeodam_ai_recommendation_v1";

interface StoredRecommendation {
  preference: TravelPreference;
  result: RecommendationApiResponse;
  savedAt: string;
}

const INITIAL_PREFERENCE: TravelPreference = {
  travelStyle: "",
  interests: [],
  companion: "",
  atmospheres: [],
  preferredRegions: [],
  additionalPreference: "",
};

export default function AiPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [preference, setPreference] =
    useState<TravelPreference>(INITIAL_PREFERENCE);
  const [loading, setLoading] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);
  const [result, setResult] = useState<RecommendationApiResponse | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let storedRecommendation: StoredRecommendation | null = null;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        storedRecommendation = JSON.parse(raw);
      }
    } catch (storageError) {
      console.error("로컬 스토리지 불러오기 실패:", storageError);
      window.localStorage.removeItem(STORAGE_KEY);
    }

    queueMicrotask(() => {
      if (storedRecommendation?.result?.success) {
        setResult(storedRecommendation.result);
        if (storedRecommendation.preference) {
          setPreference(storedRecommendation.preference);
        }
      }
      setIsHydrated(true);
    });
  }, []);

  const saveToStorage = (
    nextResult: RecommendationApiResponse,
    nextPreference: TravelPreference,
  ) => {
    try {
      const payload: StoredRecommendation = {
        preference: nextPreference,
        result: nextResult,
        savedAt: new Date().toISOString(),
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (storageError) {
      console.error("로컬 스토리지 저장 실패:", storageError);
    }
  };

  const handleRecommend = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/recommend2", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          preference,
        }),
      });

      const data: RecommendationApiResponse = await response.json();

      if (!response.ok || !data.success) {
        throw new Error("추천 요청에 실패했습니다.");
      }

      setResult(data);
      saveToStorage(data, preference);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "추천 요청에 실패했습니다.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRetry = ({ resetPreference = false } = {}) => {
    setError("");
    setResult(null);
    setCurrentStep(1);
    window.localStorage.removeItem(STORAGE_KEY);

    if (resetPreference) {
      setPreference(INITIAL_PREFERENCE);
    }
  };

  const handlePreferenceChange = <K extends keyof TravelPreference>(
    key: K,
    value: TravelPreference[K],
  ) => {
    setPreference((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const isNextDisabled = () => {
    switch (currentStep) {
      case 1:
        return !preference.travelStyle;

      case 2:
        return preference.interests.length === 0;

      case 3:
        return !preference.companion;

      case 4:
        return preference.atmospheres.length === 0;

      case 5:
        return preference.preferredRegions.length === 0;

      case 6:
        return false;

      default:
        return true;
    }
  };

  const handleNext = () => {
    if (currentStep < 6) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  if (!isHydrated) {
    return (
      <main className="flex flex-col justify-center gap-6 w-full py-16 px-6 max-w-7xl pb-32">
        <div className="h-6 w-48 animate-pulse rounded bg-muted" />
        <div className="h-64 w-full animate-pulse rounded-xl bg-muted" />
      </main>
    );
  }

  if (result) {
    return (
      <Preference result={result} handleRetry={handleRetry} />
      // <main className="flex flex-col justify-center gap-8 w-full py-16 px-6 max-w-7xl pb-32">
      //   <div className="flex items-center justify-between gap-4 border-b pb-4">
      //     <div>
      //       <p className="text-sm text-muted-foreground">저장된 추천 결과</p>
      //       <h1 className="text-2xl font-bold">
      //         {/* 실제 결과 컴포넌트 구현 전 임시 타이틀 */}
      //         추천 결과가 준비되었습니다
      //       </h1>
      //     </div>
      // <div className="flex items-center gap-2">
      //   <button
      //     type="button"
      //     onClick={() => handleRetry({ resetPreference: false })}
      //     className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-muted"
      //   >
      //     선택 유지하고 다시하기
      //   </button>
      //   <button
      //     type="button"
      //     onClick={() => handleRetry({ resetPreference: true })}
      //     className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
      //   >
      //     처음부터 다시하기
      //   </button>
      // </div>
      //   </div>

      //   {/* TODO: 미구현 결과 컴포넌트(<RecommendationResult result={result} />)로 교체 */}
      //   <pre className="overflow-x-auto rounded-xl border bg-muted/40 p-4 text-xs">
      //     {JSON.stringify(result, null, 2)}
      //   </pre>
      // </main>
    );
  }

  return (
    <main className="flex flex-col justify-center gap-10 w-full py-16 px-6 max-w-7xl pb-32">
      <PreferenceProgress currentStep={currentStep} />

      {error && (
        <div className="rounded-lg border border-destructive/50 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border py-20 text-center">
          <p className="text-base font-medium">
            취향에 맞는 지역별 장소를 큐레이션하고 있어요...
          </p>
          <p className="text-sm text-muted-foreground">잠시만 기다려 주세요.</p>
        </div>
      ) : (
        <>
          {currentStep === 1 && (
            <TravelStyleStep
              value={preference.travelStyle}
              onChange={(value) => handlePreferenceChange("travelStyle", value)}
            />
          )}

          {currentStep === 2 && (
            <TravelInterestStep
              value={preference.interests}
              onChange={(value) => handlePreferenceChange("interests", value)}
            />
          )}

          {currentStep === 3 && (
            <TravelCompanionStep
              value={preference.companion}
              onChange={(value) => handlePreferenceChange("companion", value)}
            />
          )}

          {currentStep === 4 && (
            <TravelAtmosphereStep
              value={preference.atmospheres}
              onChange={(value) => handlePreferenceChange("atmospheres", value)}
            />
          )}

          {currentStep === 5 && (
            <TravelRegionStep
              value={preference.preferredRegions}
              onChange={(value) =>
                handlePreferenceChange("preferredRegions", value)
              }
            />
          )}

          {currentStep === 6 && (
            <TravelAdditionalStep
              value={preference.additionalPreference}
              onChange={(value) =>
                handlePreferenceChange("additionalPreference", value)
              }
            />
          )}

          <PreferenceNavigation
            currentStep={currentStep}
            onNext={handleNext}
            onPrevious={handlePrevious}
            handleRecommend={handleRecommend}
            isNextDisabled={isNextDisabled()}
          />
        </>
      )}
    </main>
  );
}
