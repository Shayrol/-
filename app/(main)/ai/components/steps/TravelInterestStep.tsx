// 관심사 선택

import { Interest } from "@/public/types/travel/preference";
import {
  Bike,
  Check,
  Coffee,
  Footprints,
  Landmark,
  PartyPopper,
  ShoppingBag,
  Tent,
  Trees,
  Utensils,
} from "lucide-react";

interface Props {
  value: Interest[];
  onChange: (value: { name: string; code: string }[]) => void;
}

const TRAVEL_ACTIVE = [
  { name: "자연 관광", code: "NA", parentCode: null, icon: Trees },
  { name: "맛집", code: "FD", parentCode: null, icon: Utensils },
  { name: "카페", code: "FD05", parentCode: "FD", icon: Coffee },
  { name: "레저스포츠", code: "LS", parentCode: null, icon: Bike },
  { name: "체험 활동", code: "EX", parentCode: null, icon: Footprints },
  { name: "축제 및 행사", code: "EV", parentCode: null, icon: PartyPopper },
  { name: "역사 탐방", code: "HS", parentCode: null, icon: Landmark },
  { name: "쇼핑", code: "SH", parentCode: null, icon: ShoppingBag },
  { name: "캠핑", code: "AC05", parentCode: "AC", icon: Tent },
];

export default function TravelInterestStep({ value, onChange }: Props) {
  const handleSelect = (item: (typeof TRAVEL_ACTIVE)[number]) => {
    const isSelected = value.some((selected) => selected.code === item.code);

    if (isSelected) {
      // 이미 선택된 항목이면 제거
      onChange(value.filter((selected) => selected.code !== item.code));
      return;
    }

    // 최대 5개 선택 제한
    if (value.length >= 5) return;

    // 새로운 항목 추가
    onChange([...value, item]);
  };

  return (
    <section className="flex w-full flex-col items-center justify-center gap-8">
      <div className="flex flex-col items-center justify-center gap-2.5 text-center">
        <h1 className="text-balance text-[clamp(1.5rem,3vw,2.25rem)] font-bold tracking-[-0.02em] text-[var(--travel-ink)]">
          여행에서 무엇을 하고 싶나요?
        </h1>
        <p className="text-base text-[var(--travel-ink-muted)]">
          관심 있는 활동을 최대 5개까지 선택할 수 있어요.
        </p>
      </div>

      <div className="flex w-full items-center justify-between gap-2">
        <p className="text-sm text-[var(--travel-ink-muted)]">
          관심 있는 여행지를 선택해 주세요.
        </p>

        <span className="text-sm font-medium tabular-nums text-[var(--travel-accent)]">
          {value.length} / 5
        </span>
      </div>

      <div className="grid w-full grid-cols-2 gap-3.5 lg:grid-cols-3">
        {TRAVEL_ACTIVE.map((item, index) => {
          const isSelected = value.some(
            (selected) => selected.code === item.code,
          );
          const Icon = item.icon;

          return (
            <button
              key={item.code}
              type="button"
              onClick={() => handleSelect(item)}
              disabled={!isSelected && value.length >= 5}
              aria-pressed={isSelected}
              className={`group relative flex aspect-12/9 h-full max-h-36 w-full cursor-pointer flex-col items-center justify-center gap-3 overflow-hidden rounded-[var(--travel-radius-panel)] border transition-colors duration-150 ${
                isSelected
                  ? "border-[var(--travel-accent)] bg-[var(--travel-accent-tint)]/45 ring-2 ring-[var(--travel-accent)]"
                  : "border-[var(--travel-rule)] bg-[var(--travel-paper-elevated)] hover:border-[var(--travel-rule-strong)]"
              } ${!isSelected && value.length >= 5 ? "cursor-not-allowed opacity-50" : ""} ${
                index === 8 ? "col-span-2 lg:col-span-1" : ""
              }`}
            >
              <span
                className={`flex items-center justify-center rounded-full p-3.5 transition-colors duration-150 ${
                  isSelected
                    ? "bg-[var(--travel-accent-tint)] text-[var(--travel-accent)]"
                    : "bg-[var(--travel-paper-well)] text-[var(--travel-ink-muted)]"
                }`}
              >
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <strong className="text-base font-medium text-[var(--travel-ink)]">
                {item.name}
              </strong>
              <span
                className={`absolute top-3 right-3 z-10 flex h-6 w-6 items-center justify-center rounded-full border transition-colors duration-150 ${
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
            </button>
          );
        })}
      </div>
    </section>
  );
}
