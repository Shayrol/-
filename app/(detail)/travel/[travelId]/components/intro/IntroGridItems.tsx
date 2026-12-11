"use client";

import type { ReactNode } from "react";

interface IntroInfoItem {
  label: string;
  value?: string | null;
  icon: ReactNode;
  /** 영업시간, 휴무일 등 방문 전 꼭 확인해야 할 핵심 정보 강조 여부 */
  isHighlight?: boolean;
}

interface Props {
  items?: IntroInfoItem[];
  /** 섹션 타이틀 (선택 사항) */
  title?: string;
}

function formatIntroValue(value?: string | null) {
  return value?.replace(/<br\s*\/?>/gi, "\n").trim() ?? "";
}

function getGridColsClass(count: number) {
  if (count <= 1) return "grid-cols-1";
  if (count === 2 || count === 4) return "grid-cols-1 sm:grid-cols-2";
  return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";
}

export default function IntroInfoGrid({
  items = [],
  title = "이용 안내",
}: Props) {
  if (items.length === 0) return null;

  const normalizedItems = items.map((item) => {
    const formattedValue = formatIntroValue(item.value);
    const hasValue = Boolean(formattedValue && formattedValue !== "-");
    return { ...item, formattedValue, hasValue };
  });

  const essentialItems = normalizedItems.filter(
    (item) => item.isHighlight && item.hasValue,
  );
  const detailItems = normalizedItems.filter(
    (item) => !(item.isHighlight && item.hasValue),
  );

  return (
    <div className="w-full space-y-8">
      {title && (
        <h2 className="text-[clamp(1.5rem,2.5vw,2.25rem)] font-bold leading-[1.2] tracking-[-0.02em] text-[var(--travel-ink)] text-balance">
          {title}
        </h2>
      )}

      {/* 방문 전 꼭 확인할 핵심 안내 (값이 있는 항목만 강조) */}
      {essentialItems.length > 0 && (
        <div className="rounded-[var(--travel-radius-panel)] border border-[var(--travel-accent)]/20 bg-[var(--travel-accent-tint)]/40 p-5 sm:p-7">
          <dl
            className={`grid ${getGridColsClass(essentialItems.length)} divide-y divide-[var(--travel-accent)]/15 sm:divide-y-0 sm:gap-x-8 sm:gap-y-6`}
          >
            {essentialItems.map((item) => (
              <div
                key={item.label}
                className="space-y-1.5 pt-4 first:pt-0 sm:pt-0"
              >
                <dt className="flex items-center gap-2 text-sm font-medium text-[var(--travel-accent)]">
                  <span className="shrink-0" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </dt>
                <dd className="whitespace-pre-line break-words text-base font-medium leading-relaxed text-[var(--travel-ink)]">
                  {item.formattedValue}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      {/* 일반 이용 안내 항목 (헤어라인 기반 정의 목록) */}
      {detailItems.length > 0 && (
        <dl
          className={`grid ${getGridColsClass(detailItems.length)} gap-x-8 gap-y-6`}
        >
          {detailItems.map((item) => (
            <div
              key={item.label}
              className="space-y-1.5 border-t border-[var(--travel-rule)] pt-4"
            >
              <dt className="flex items-center gap-2 text-sm font-medium text-[var(--travel-ink-muted)]">
                <span
                  className="shrink-0 text-[var(--travel-accent)]"
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </dt>
              <dd
                className={`whitespace-pre-line break-words text-base leading-relaxed ${
                  item.hasValue
                    ? "font-medium text-[var(--travel-ink)]"
                    : "font-normal text-[var(--travel-ink-muted)]"
                }`}
              >
                {item.hasValue
                  ? item.formattedValue
                  : "제공된 정보가 없습니다."}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}
