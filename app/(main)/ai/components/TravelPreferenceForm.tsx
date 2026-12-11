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
        return false;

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
      <div className="mx-auto flex w-full max-w-[var(--travel-container)] flex-col justify-center gap-6 px-[var(--travel-gutter)] pt-10 pb-32 sm:pt-14">
        <div className="h-6 w-48 animate-pulse rounded bg-[var(--travel-paper-well)]" />
        <div className="h-64 w-full animate-pulse rounded-[var(--travel-radius-panel)] bg-[var(--travel-paper-well)]" />
      </div>
    );
  }

  if (result) {
    return <Preference result={result} handleRetry={handleRetry} />;
  }

  return (
    <div className="mx-auto flex w-full max-w-[var(--travel-container)] flex-col justify-center gap-10 px-[var(--travel-gutter)] pt-10 pb-32 sm:pt-14">
      <PreferenceProgress currentStep={currentStep} />

      {error && (
        <div className="rounded-lg border border-destructive/50 bg-destructive/10 px-5 py-3 text-sm text-destructive sm:px-6">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-[var(--travel-radius-panel)] border border-[var(--travel-rule)] bg-[var(--travel-paper-elevated)] py-20 text-center">
          <p className="text-base font-medium text-[var(--travel-ink)]">
            취향에 맞는 지역별 장소를 큐레이션하고 있어요...
          </p>
          <p className="text-sm text-[var(--travel-ink-muted)]">
            잠시만 기다려 주세요.
          </p>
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
    </div>
  );
}
