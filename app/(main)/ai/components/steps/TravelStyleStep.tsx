// 여행 스타일 선택

import { Check } from "lucide-react";
import Image from "next/image";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

const TRAVEL_STYLE = [
  {
    title: "여유로운 힐링",
    comment: "복잡한을 벗어나 느긋하게 쉬어가는 여행",
    image: "/images/travel/AI_STEP/step-1.png",
  },
  {
    title: "활기찬 액티비티",
    comment: "몸을 움직이며 에너지를 채우는 여행",
    image: "/images/travel/AI_STEP/step-2.png",
  },
  {
    title: "감성 무드 산책",
    comment: "예쁜 풍경과 요즘 뜨는 공간을 즐기는 여행",
    image: "/images/travel/AI_STEP/step-3.png",
  },
  {
    title: "깊이 있는 로컬",
    comment: "지역만의 분위기와 색다른 이야기를 만나는 여행",
    image: "/images/travel/AI_STEP/step-4.png",
  },
  {
    title: "알찬 명소 탐방",
    comment: "놓치면 아쉬운 대표 스팟을 콕 집어 즐기는 여행",
    image: "/images/travel/AI_STEP/step-5.png",
  },
  {
    title: "자유로운 즉흥",
    comment: "정해진 틀 없이 발길 닿는 대로 즐기는 여행",
    image: "/images/travel/AI_STEP/step-6.png",
  },
];

export default function TravelStyleStep({ value, onChange }: Props) {
  return (
    <section className="flex w-full flex-col items-center justify-center gap-10">
      <div className="flex flex-col items-center justify-center gap-2.5 text-center">
        <h1 className="text-balance text-[clamp(1.5rem,3vw,2.25rem)] font-bold tracking-[-0.02em] text-[var(--travel-ink)]">
          어떤 여행을 가장 좋아하세요?
        </h1>
        <p className="text-base text-[var(--travel-ink-muted)]">
          평소 마음이 가는 여행 스타일 하나를 골라주세요.
        </p>
      </div>

      <div className="grid w-full grid-cols-2 gap-3.5 lg:grid-cols-3">
        {TRAVEL_STYLE.map((item) => {
          const isSelected = value === item.title;

          return (
            <button
              key={item.title}
              type="button"
              onClick={() => onChange(item.title)}
              aria-pressed={isSelected}
              className={`group relative flex aspect-12/8 cursor-pointer overflow-hidden rounded-[var(--travel-radius-panel)] border bg-[var(--travel-paper-well)] transition-colors duration-150 ${
                isSelected
                  ? "border-[var(--travel-accent)] ring-2 ring-[var(--travel-accent)]"
                  : "border-[var(--travel-rule)] hover:border-[var(--travel-rule-strong)]"
              }`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 1024px) 50vw, 33vw"
                className="object-cover"
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />

              <span className="absolute bottom-3 left-3.5 right-3.5 flex flex-col items-start text-left">
                <strong className="text-base font-bold text-white">
                  {item.title}
                </strong>
                <small className="hidden text-xs font-normal text-white/80 sm:block">
                  {item.comment}
                </small>
              </span>

              <span
                className={`absolute top-3 right-3 z-10 flex h-6 w-6 items-center justify-center rounded-full border transition-colors duration-150 ${
                  isSelected
                    ? "border-[var(--travel-accent)] bg-[var(--travel-accent)] text-[var(--travel-accent-ink)]"
                    : "border-white/80 bg-black/25 text-white"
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
