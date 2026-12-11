"use client";

import { Map } from "lucide-react";

interface RegionTriggerProps {
  category1: string;
  category1Name: string;
  category2: string;
  category2Name: string;
}

export default function CategoryTrigger({
  category1,
  category1Name,
  category2,
  category2Name,
}: RegionTriggerProps) {
  return (
    <div className="flex h-11 cursor-pointer items-center justify-between rounded-lg border border-[var(--travel-rule-strong)] bg-[var(--travel-paper)] px-4 transition-colors hover:border-[var(--travel-accent)]/50">
      <div className="flex min-w-0 items-center gap-2">
        <Map
          className="h-4 w-4 shrink-0 text-[var(--travel-accent)]"
          aria-hidden="true"
        />

        <div className="flex min-w-0 items-center gap-1.5 text-sm">
          {category1 ? (
            <>
              <span className="font-medium text-[var(--travel-accent)]">
                {category1Name}
              </span>

              <span className="text-[var(--travel-rule-strong)]">/</span>

              <span className="truncate text-[var(--travel-ink)]">
                {category2 ? category2Name : "전체"}
              </span>
            </>
          ) : (
            <span className="text-[var(--travel-ink-muted)]">전체 카테고리</span>
          )}
        </div>
      </div>

      <span className="shrink-0 text-xs text-[var(--travel-ink-muted)]">
        {category1 ? "" : "카테고리 선택"}
      </span>
    </div>
  );
}
