// 여행 분위기 선택

import { Check } from "lucide-react";

interface Atmosphere {
  title: string;
}

interface Props {
  value: Atmosphere[];
  onChange: (value: Atmosphere[]) => void;
}

const TRAVEL_MOOD = [
  { title: "탁 트인 뷰·개방감" },
  { title: "아늑하고 프라이빗한" },
  { title: "레트로·빈티지 감성" },
  { title: "세련되고 모던한" },
  { title: "밤이 아름다운 야경" },
  { title: "사진 남기기 좋은 포토존" },
];

export default function TravelAtmosphereStep({ value, onChange }: Props) {
  const handleSelect = (item: (typeof TRAVEL_MOOD)[number]) => {
    const isSelected = value.some((selected) => selected.title === item.title);

    if (isSelected) {
      // 이미 선택된 항목이면 제거
      onChange(value.filter((selected) => selected.title !== item.title));
      return;
    }

    // 최대 5개 선택 제한
    if (value.length >= 5) return;

    // 새로운 항목 추가
    onChange([...value, item]);
  };

  return (
    <section className="flex w-full flex-col items-center justify-center gap-10">
      <div className="flex flex-col items-center justify-center gap-2.5 text-center">
        <h1 className="text-balance text-[clamp(1.5rem,3vw,2.25rem)] font-bold tracking-[-0.02em] text-[var(--travel-ink)]">
          어떤 분위기의 여행을 좋아하세요?
        </h1>
        <p className="text-base text-[var(--travel-ink-muted)]">
          마음에 드는 분위기를 모두 선택해 주세요.
        </p>
      </div>

      <div className="grid w-full grid-cols-1 gap-3.5 lg:grid-cols-2">
        {TRAVEL_MOOD.map((item, index) => {
          const isSelected = value.some(
            (selected) => selected.title === item.title,
          );

          return (
            <button
              key={item.title}
              type="button"
              onClick={() => handleSelect(item)}
              disabled={!isSelected && value.length >= 5}
              aria-pressed={isSelected}
              className={`group relative flex h-16 w-full cursor-pointer items-center justify-between gap-3 overflow-hidden rounded-[var(--travel-radius-panel)] border px-6 transition-colors duration-150 ${
                isSelected
                  ? "border-[var(--travel-accent)] bg-[var(--travel-accent-tint)]/45 ring-2 ring-[var(--travel-accent)]"
                  : "border-[var(--travel-rule)] bg-[var(--travel-paper-elevated)] hover:border-[var(--travel-rule-strong)]"
              } ${!isSelected && value.length >= 5 ? "cursor-not-allowed opacity-50" : ""} ${
                index === TRAVEL_MOOD.length - 1 ? "col-span-full" : ""
              }`}
            >
              <div className="flex items-center justify-start gap-3">
                <span className="text-xs font-medium tabular-nums text-[var(--travel-ink-muted)]">
                  0{index + 1}
                </span>
                <strong className="text-base font-medium text-[var(--travel-ink)]">
                  {item.title}
                </strong>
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
            </button>
          );
        })}
      </div>
    </section>
  );
}
