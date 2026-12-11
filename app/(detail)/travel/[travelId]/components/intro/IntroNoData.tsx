"use client";

import { Info } from "lucide-react";

export default function IntroNoData() {
  return (
    <div className="w-full space-y-4">
      <h2 className="text-[clamp(1.5rem,2.5vw,2.25rem)] font-bold leading-[1.2] tracking-[-0.02em] text-[var(--travel-ink)]">
        이용 안내
      </h2>
      <div className="flex items-start gap-3 border-t border-[var(--travel-rule)] pt-5">
        <Info
          className="mt-0.5 h-5 w-5 shrink-0 text-[var(--travel-accent)]"
          aria-hidden="true"
        />
        <div className="space-y-1">
          <p className="text-base font-medium text-[var(--travel-ink)]">
            제공되는 정보가 없습니다.
          </p>
          <p className="text-sm text-[var(--travel-ink-muted)]">
            현재 등록된 이용 안내 정보가 없습니다.
          </p>
        </div>
      </div>
    </div>
  );
}
