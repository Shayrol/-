// 선호 지역 선택

import { TRAVEL_REGION_CODES } from "@/app/service/travel/travel_code/code.list";
import { RegionCodes } from "@/public/types/travel/preference";
import { Check, Map } from "lucide-react";

interface Props {
  value: RegionCodes[];
  onChange: (value: RegionCodes[]) => void;
}

export default function TravelRegionStep({ value, onChange }: Props) {
  const handleSelect = (item: (typeof TRAVEL_REGION_CODES)[number]) => {
    if (item.code === "00") {
      onChange([]);
      return;
    }

    const isSelected = value.some((selected) => selected.code === item.code);

    if (isSelected) {
      // 이미 선택된 항목이면 제거
      onChange(value.filter((selected) => selected.code !== item.code));
      return;
    }

    // 새로운 항목 추가
    onChange([...value.filter((selected) => selected.code !== "00"), item]);
  };

  return (
    <section className="flex w-full flex-col items-center justify-center gap-10">
      <div className="flex flex-col items-center justify-center gap-2.5 text-center">
        <h1 className="text-balance text-[clamp(1.5rem,3vw,2.25rem)] font-bold tracking-[-0.02em] text-[var(--travel-ink)]">
          어디로 떠나고 싶나요?
        </h1>
        <p className="text-base text-[var(--travel-ink-muted)]">
          관심 있는 지역을 선택해 주세요. 여러 곳도 좋아요.
        </p>
      </div>

      <div className="grid w-full grid-cols-2 gap-3.5 lg:grid-cols-5">
        {TRAVEL_REGION_CODES.map((item) => {
          const isAll = item.code === "00";

          const isSelected = isAll
            ? value.length === 0
            : value.some((selected) => selected.code === item.code);

          return (
            <button
              key={item.code}
              type="button"
              onClick={() => handleSelect(item)}
              aria-pressed={isSelected}
              className={`group relative flex w-full cursor-pointer items-center gap-3 overflow-hidden rounded-[var(--travel-radius-panel)] border px-4 transition-colors duration-150 ${
                isSelected
                  ? "border-[var(--travel-accent)] bg-[var(--travel-accent-tint)]/45 ring-2 ring-[var(--travel-accent)]"
                  : "border-[var(--travel-rule)] bg-[var(--travel-paper-elevated)] hover:border-[var(--travel-rule-strong)]"
              } ${isAll ? "col-span-full h-24 justify-between" : "h-16 justify-center"}`}
            >
              {isAll ? (
                <>
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`flex items-center justify-center rounded-full p-3 transition-colors duration-150 ${
                        isSelected
                          ? "bg-[var(--travel-accent-tint)] text-[var(--travel-accent)]"
                          : "bg-[var(--travel-paper-well)] text-[var(--travel-ink-muted)]"
                      }`}
                    >
                      <Map className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <div className="flex flex-col items-start justify-center gap-1 text-left">
                      <strong className="text-base font-medium text-[var(--travel-ink)]">
                        지역 상관없음
                      </strong>
                      <small className="text-xs font-normal text-[var(--travel-ink-muted)]">
                        어디든 새로운 곳이라면 좋아요.
                      </small>
                    </div>
                  </div>
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full border transition-colors duration-150 ${
                      isSelected
                        ? "border-[var(--travel-accent)] bg-[var(--travel-accent)] text-[var(--travel-accent-ink)]"
                        : "border-[var(--travel-rule-strong)] text-transparent"
                    }`}
                  >
                    <Check
                      className={`h-4 w-4 transition-opacity duration-150 ${
                        isSelected ? "opacity-100" : "opacity-0"
                      }`}
                      aria-hidden="true"
                    />
                  </span>
                </>
              ) : (
                <>
                  <strong className="text-sm font-medium text-[var(--travel-ink)] sm:text-base">
                    {item.name}
                  </strong>
                  <span
                    className={`absolute top-2.5 right-2.5 flex h-5 w-5 items-center justify-center rounded-full border transition-colors duration-150 ${
                      isSelected
                        ? "border-[var(--travel-accent)] bg-[var(--travel-accent)] text-[var(--travel-accent-ink)]"
                        : "border-[var(--travel-rule-strong)] text-transparent"
                    }`}
                  >
                    <Check
                      className={`h-3.5 w-3.5 transition-opacity duration-150 ${
                        isSelected ? "opacity-100" : "opacity-0"
                      }`}
                      aria-hidden="true"
                    />
                  </span>
                </>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
