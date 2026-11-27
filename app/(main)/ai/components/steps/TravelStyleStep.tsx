// 여행 스타일 선택

import { Check } from "lucide-react";
import Image from "next/image";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

const TRAVEL_STYLE = [
  {
    title: "휴식과 힐링",
    comment: "느긋하게 쉬어가는 여행",
    image: "/images/travel/AI_STEP/healing.png",
  },
  {
    title: "액티비티와 모험",
    comment: "새로운 도전이 있는 여행",
    image: "/images/travel/AI_STEP/activity.png",
  },
  {
    title: "자연과 풍경",
    comment: "아름다운 장면을 만나는 여행",
    image: "/images/travel/AI_STEP/nature.png",
  },
  {
    title: "문화와 역사",
    comment: "이야기와 시간을 걷는 여행",
    image: "/images/travel/AI_STEP/culture.png",
  },
  {
    title: "맛집과 미식",
    comment: "맛있는 기억을 쌓는 여행",
    image: "/images/travel/AI_STEP/food.png",
  },
  {
    title: "도시 여행",
    comment: "도시의 리듬을 즐기는 여행",
    image: "/images/travel/AI_STEP/city.png",
  },
];

export default function TravelStyleStep({ value, onChange }: Props) {
  return (
    <section className="flex flex-col justify-center items-center  gap-10 w-full">
      <div className="flex flex-col justify-center items-center gap-3">
        <span className="text-xs font-bold text-[#EC5B3F]">STEP 01</span>
        <h1 className="text-2xl font-normal text-[#17211B]">
          어떤 여행을 가장 좋아하세요?
        </h1>
        <p className="text-sm font-normal text-[#647069]">
          평소 마음이 가는 여행 스타일 하나를 골라주세요.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 w-full gap-3">
        {TRAVEL_STYLE.map((item) => (
          <button
            key={item.title}
            onClick={() => onChange(item.title)}
            className={`group relative flex border rounded-xl overflow-hidden aspect-12/8 cursor-pointer ${
              value === item.title
                ? "border-[#EC5B3F] ring-2 ring-[#EC5B3F]"
                : "border-transparent"
            }`}
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-linear-to-t from-black/40 via-black/10 to-transparent" />

            <span className="absolute flex flex-col justify-center items-start bottom-4 left-4">
              <strong className="text-base font-bold text-white">
                {item.title}
              </strong>
              <small className="text-xs font-normal text-white/70">
                {item.comment}
              </small>
            </span>

            <span
              className={`
                absolute top-3 right-3 z-10
                flex justify-center items-center
                w-6 h-6 rounded-full border
                transition-all duration-300
                ${
                  value === item.title
                    ? "border-[#EC5B3F] bg-[#EC5B3F]"
                    : "border-white/80 bg-black/20"
                }
              `}
            >
              <Check
                className={`
                  w-4 h-4 text-white
                  transition-all duration-300
                  ${value === item.title ? "scale-100 opacity-100" : "scale-50 opacity-0"}
                `}
              />
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
