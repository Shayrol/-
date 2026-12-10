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
    <section className="flex flex-col justify-center items-center  gap-10 w-full">
      <div className="flex flex-col justify-center items-center gap-3">
        <span className="text-xs font-bold text-[#EC5B3F]">STEP 02</span>
        <h1 className="text-2xl font-normal text-[#17211B]">
          여행에서 무엇을 하고 싶나요?
        </h1>
        <p className="text-sm font-normal text-[#647069]">
          관심 있는 활동을 최대 5개까지 선택할 수 있어요.
        </p>
      </div>

      <div className="flex justify-between items-center gap-2">
        <p className="text-sm text-gray-500">
          관심 있는 여행지를 선택해 주세요.
        </p>

        <span className="text-sm font-medium text-[#EC5B3F]">
          {value.length} / 5
        </span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 w-full gap-3">
        {TRAVEL_ACTIVE.map((item, index) => {
          const isSelected = value.some(
            (selected) => selected.code === item.code,
          );
          const Icon = item.icon;

          return (
            <button
              key={item.code}
              onClick={() => handleSelect(item)}
              disabled={!isSelected && value.length >= 5}
              className={`
                group relative flex flex-col justify-center items-center gap-3 w-full h-full max-h-36 border rounded-xl overflow-hidden
                aspect-12/9 cursor-pointer transition-all
                ${
                  isSelected
                    ? "border-[#EC5B3F] ring-2 ring-[#EC5B3F] bg-[#FFF9F6]"
                    : "border-[#DEDFD8] bg-white"
                }
                ${!isSelected && value.length >= 5 ? "opacity-50 cursor-not-allowed" : ""}
                ${index === 8 ? "col-span-2 lg:col-span-1" : ""}
              `}
            >
              <span
                className={`
                  flex justify-center items-center p-4 rounded-full
                  ${isSelected ? "bg-[#FEE5DC]" : "bg-[#EEF0EB]"}
                `}
              >
                <Icon
                  className={`w-6 h-6 ${isSelected ? "text-[#EC5B3F]" : "text-[#54635A]"}`}
                />
              </span>
              <strong className="text-base font-medium text-[#54635A]">
                {item.name}
              </strong>
              <span
                className={`
                  absolute top-3 right-3 z-10
                  flex justify-center items-center
                  w-6 h-6 rounded-full border
                  transition-all duration-300
                  ${isSelected ? "border-[#EC5B3F] bg-[#EC5B3F]" : "border-[#C7CBC5]"}
                `}
              >
                <Check
                  className={`
                    w-4 h-4 text-white transition-all duration-300
                    ${isSelected ? "scale-100 opacity-100" : "scale-50 opacity-0"}
                  `}
                />
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
