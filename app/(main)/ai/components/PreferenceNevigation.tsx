"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";

interface Props {
  currentStep: number;
  onPrevious: () => void;
  onNext: () => void;
  handleRecommend: () => Promise<void>;
  isNextDisabled: boolean;
}

export default function PreferenceNavigation({
  currentStep,
  onPrevious,
  onNext,
  handleRecommend,
  isNextDisabled,
}: Props) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-black/5 bg-[#F6F5F0]/95 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <button
          type="button"
          onClick={onPrevious}
          disabled={currentStep === 1}
          className={`flex items-center justify-center gap-2 rounded-xl border border-[#D8DAD4] bg-white px-5 py-3 text-xs font-medium text-[#647069] transition-colors hover:bg-neutral-50 sm:text-sm ${
            currentStep === 1
              ? "pointer-events-none opacity-0"
              : "cursor-pointer"
          }`}
        >
          <ArrowLeft className="h-4 w-4" />
          <span className="hidden sm:inline">이전</span>
        </button>

        <button
          type="button"
          onClick={currentStep === 6 ? handleRecommend : onNext}
          disabled={isNextDisabled}
          className={`flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-medium text-white transition-colors max-sm:flex-1 ${
            isNextDisabled
              ? "cursor-not-allowed bg-[#D8DAD4]"
              : "cursor-pointer bg-[#EC5B3F] hover:bg-[#d94d32]"
          }`}
        >
          <span>{currentStep === 6 ? "취향 분석하기" : "다음"}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
