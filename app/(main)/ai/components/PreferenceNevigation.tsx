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
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--travel-rule)] bg-[var(--travel-paper)]/90 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-[var(--travel-container)] items-center justify-between gap-4 px-[var(--travel-gutter)] py-4">
        <button
          type="button"
          onClick={onPrevious}
          disabled={currentStep === 1}
          className={`flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[var(--travel-rule-strong)] bg-[var(--travel-paper-elevated)] px-5 py-2.5 text-sm font-medium text-[var(--travel-ink)] transition-colors duration-150 hover:border-[var(--travel-accent)]/40 hover:text-[var(--travel-accent)] ${
            currentStep === 1
              ? "pointer-events-none opacity-0"
              : "cursor-pointer"
          }`}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">이전</span>
        </button>

        <button
          type="button"
          onClick={currentStep === 6 ? handleRecommend : onNext}
          disabled={isNextDisabled}
          className={`flex min-h-11 items-center justify-center gap-2 rounded-xl px-6 py-2.5 text-sm font-medium transition-colors duration-150 max-sm:flex-1 ${
            isNextDisabled
              ? "cursor-not-allowed bg-[var(--travel-paper-well)] text-[var(--travel-ink-muted)]"
              : "cursor-pointer bg-[var(--travel-accent)] text-[var(--travel-accent-ink)] hover:bg-[var(--travel-accent-hover)]"
          }`}
        >
          <span>{currentStep === 6 ? "취향 분석하기" : "다음"}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
