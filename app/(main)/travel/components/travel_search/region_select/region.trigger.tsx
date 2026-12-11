"use client";

import { MapPin } from "lucide-react";

interface RegionTriggerProps {
  regionCode: string;
  regionName: string;
  sigunguCode: string;
  sigunguName: string;
}

export default function RegionTrigger({
  regionCode,
  regionName,
  sigunguCode,
  sigunguName,
}: RegionTriggerProps) {
  return (
    <div className="flex h-11 cursor-pointer items-center justify-between rounded-lg border border-[var(--travel-rule-strong)] bg-[var(--travel-paper)] px-4 transition-colors hover:border-[var(--travel-accent)]/50">
      <div className="flex min-w-0 items-center gap-2">
        <MapPin
          className="h-4 w-4 shrink-0 text-[var(--travel-accent)]"
          aria-hidden="true"
        />

        <div className="flex min-w-0 items-center gap-1.5 text-sm">
          {regionCode ? (
            <>
              <span className="font-medium text-[var(--travel-accent)]">
                {regionName}
              </span>

              <span className="text-[var(--travel-rule-strong)]">/</span>

              <span className="truncate text-[var(--travel-ink)]">
                {sigunguCode ? sigunguName : "전체"}
              </span>
            </>
          ) : (
            <span className="text-[var(--travel-ink-muted)]">전체 지역</span>
          )}
        </div>
      </div>

      <span className="shrink-0 text-xs text-[var(--travel-ink-muted)]">
        {regionCode ? "" : "지역 선택"}
      </span>
    </div>
  );
}
