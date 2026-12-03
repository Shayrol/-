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

export default function IntroInfoGrid({
  items = [],
  title = "이용 안내",
}: Props) {
  if (items.length === 0) return null;

  return (
    <section className="w-full space-y-5">
      {title && (
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span
              className="h-5 w-1.5 rounded-full bg-[#EC5B3F]"
              aria-hidden="true"
            />
            <h3 className="text-lg font-extrabold tracking-tight text-[#17211B] sm:text-xl">
              {title}
            </h3>
          </div>
          <span className="rounded-full bg-[#F6F5F0] px-3 py-1 text-xs font-bold text-[#647069]">
            총 {items.length}개 항목
          </span>
        </div>
      )}

      <div className="grid w-full grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {items.map((item) => {
          const formattedValue = item.value
            ?.replace(/<br\s*\/?>/gi, "\n")
            .trim();

          return (
            <div
              key={item.label}
              className={`group relative flex w-full flex-col justify-between gap-4 rounded-3xl border p-5 transition-all duration-200 sm:p-6 ${
                item.isHighlight
                  ? "border-[#EC5B3F]/25 bg-[#FEE5DC]/40 shadow-2xs hover:border-[#EC5B3F]/45 hover:bg-[#FEE5DC]/60"
                  : "border-black/5 bg-[#F6F5F0] hover:-translate-y-0.5 hover:border-black/10 hover:bg-white hover:shadow-sm"
              }`}
            >
              {/* 상단: 아이콘 + 라벨 + 강조 배지 */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${
                      item.isHighlight
                        ? "bg-[#EC5B3F] text-white shadow-xs shadow-[#EC5B3F]/25"
                        : "bg-white text-[#EC5B3F] shadow-2xs"
                    }`}
                  >
                    {item.icon}
                  </div>
                  <span
                    className={`text-xs font-bold tracking-tight sm:text-sm ${
                      item.isHighlight ? "text-[#EC5B3F]" : "text-[#647069]"
                    }`}
                  >
                    {item.label}
                  </span>
                </div>

                {item.isHighlight && (
                  <span className="shrink-0 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-extrabold text-[#EC5B3F] shadow-2xs">
                    필수 확인
                  </span>
                )}
              </div>

              {/* 하단: 안내 내용 */}
              <p
                className={`whitespace-pre-line wrap-break-word text-sm leading-relaxed sm:text-[15px] ${
                  formattedValue
                    ? item.isHighlight
                      ? "font-bold text-[#17211B]"
                      : "font-semibold text-[#17211B]"
                    : "font-medium text-[#647069]/60"
                }`}
              >
                {formattedValue === "-"
                  ? "제공된 정보가 없습니다."
                  : formattedValue}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
