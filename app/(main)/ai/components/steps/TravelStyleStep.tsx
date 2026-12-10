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

            <span className="absolute flex flex-col justify-center items-start bottom-2 left-3">
              <strong className="text-base font-medium text-white">
                {item.title}
              </strong>
              <small className="hidden text-xs font-normal text-white/70 sm:block">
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
