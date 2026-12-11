// 동행 유형 선택

import {
  Baby,
  Check,
  HandHeart,
  Heart,
  House,
  UserRound,
  UsersRound,
} from "lucide-react";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

const TRAVEL_TOGETHER = [
  { title: "혼자", comment: "나만의 속도로", icon: UserRound },
  { title: "연인", comment: "둘만의 추억", icon: Heart },
  { title: "친구", comment: "함께 즐겁게", icon: UsersRound },
  { title: "가족", comment: "온 가족이 함께", icon: House },
  { title: "아이와 함께", comment: "아이의 눈높이로", icon: Baby },
  { title: "부모님과 함께", comment: "편안하고 여유롭게", icon: HandHeart },
];

export default function TravelCompanionStep({ value, onChange }: Props) {
  return (
    <section className="flex w-full flex-col items-center justify-center gap-10">
      <div className="flex flex-col items-center justify-center gap-2.5 text-center">
        <h1 className="text-balance text-[clamp(1.5rem,3vw,2.25rem)] font-bold tracking-[-0.02em] text-[var(--travel-ink)]">
          주로 누구와 여행하나요?
        </h1>
        <p className="text-base text-[var(--travel-ink-muted)]">
          가장 자주 함께 떠나는 사람을 알려주세요.
        </p>
      </div>

      <div className="grid w-full grid-cols-2 gap-3.5 lg:grid-cols-3">
        {TRAVEL_TOGETHER.map((item) => {
          const isSelected = value === item.title;
          const Icon = item.icon;

          return (
            <button
              key={item.title}
              type="button"
              onClick={() => onChange(item.title)}
              aria-pressed={isSelected}
              className={`group relative flex aspect-12/9 h-full max-h-36 w-full cursor-pointer flex-col items-center justify-start gap-4 overflow-hidden rounded-[var(--travel-radius-panel)] border p-6 transition-colors duration-150 sm:flex-row ${
                isSelected
                  ? "border-[var(--travel-accent)] bg-[var(--travel-accent-tint)]/45 ring-2 ring-[var(--travel-accent)]"
                  : "border-[var(--travel-rule)] bg-[var(--travel-paper-elevated)] hover:border-[var(--travel-rule-strong)]"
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

              <span className="flex flex-col items-center justify-center gap-1 sm:items-start">
                <strong className="text-base font-medium text-[var(--travel-ink)]">
                  {item.title}
                </strong>
                <small className="hidden text-xs font-normal text-[var(--travel-ink-muted)] sm:block">
                  {item.comment}
                </small>
              </span>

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
