// 이전, 다음 버튼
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
    <div className="fixed bottom-0 left-1/2 z-30 flex justify-between items-center gap-10 py-4 px-6 w-full max-w-7xl bg-[#F6F5F0]/95 border-t border-[#DEDFD8] -translate-x-1/2">
      <button
        onClick={onPrevious}
        disabled={currentStep === 1}
        className={`
          flex justify-center items-center gap-3 py-3 px-6 rounded-xl cursor-pointer text-xs font-semibold text-[#647069] border border-[#D8DAD4]
          ${currentStep === 1 ? "opacity-0" : ""}
        `}
      >
        <ArrowLeft className="w-4 h-4" />
        <p className="hidden sm:block">이전</p>
      </button>

      <button
        onClick={currentStep === 6 ? handleRecommend : onNext}
        disabled={isNextDisabled}
        className={`
          flex justify-center items-center gap-3 py-3 px-6 rounded-xl
          text-sm font-semibold text-white border
          max-md:flex-1 transition-colors
          ${
            isNextDisabled
              ? "bg-[#D8DAD4] border-[#D8DAD4] cursor-not-allowed"
              : "bg-[#EC5B3F] cursor-pointer hover:bg-[#EC5B3F]/90"
          }
        `}
      >
        {currentStep === 6 ? "취향 분석하기" : "다음"}
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}
