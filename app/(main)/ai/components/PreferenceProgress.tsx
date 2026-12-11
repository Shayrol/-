// 진행도 상태 바
"use client";

interface Props {
  currentStep: number;
}

export default function PreferenceProgress({ currentStep }: Props) {
  const progress = (currentStep / 6) * 100;

  return (
    <div className="flex w-full flex-col gap-2">
      <div className="flex justify-between text-sm">
        <span className="text-sm font-medium text-[var(--travel-ink-muted)]">
          나의 여행 취향 알아보기
        </span>
        <span className="text-sm font-medium tabular-nums text-[var(--travel-ink-muted)]">
          {currentStep} / 6
        </span>
      </div>

      <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--travel-paper-well)]">
        <div
          className="h-full rounded-full bg-[var(--travel-accent)] transition-[width] duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
