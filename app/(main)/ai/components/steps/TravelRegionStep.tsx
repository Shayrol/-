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
    <section className="flex flex-col justify-center items-center  gap-10 w-full">
      <div className="flex flex-col justify-center items-center gap-3">
        <span className="text-xs font-bold text-[#EC5B3F]">STEP 05</span>
        <h1 className="text-2xl font-normal text-[#17211B]">
          어디로 떠나고 싶나요?
        </h1>
        <p className="text-sm font-normal text-[#647069]">
          관심 있는 지역을 선택해 주세요. 여러 곳도 좋아요.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 w-full gap-3">
        {TRAVEL_REGION_CODES.map((item) => {
          const isAll = item.code === "00";

          const isSelected = isAll
            ? value.length === 0
            : value.some((selected) => selected.code === item.code);

          return (
            <button
              key={item.code}
              onClick={() => handleSelect(item)}
              className={`
                group relative flex items-center gap-3 px-4 w-full border rounded-xl
                overflow-hidden cursor-pointer transition-all
                ${
                  isSelected
                    ? "border-[#EC5B3F] ring-2 ring-[#EC5B3F] bg-[#FFF9F6]"
                    : "border-[#DEDFD8] bg-white"
                }
                ${isAll ? "col-span-full justify-between h-24" : "justify-center h-18"}
              `}
            >
              {isAll ? (
                <>
                  <div className="flex justify-center items-start gap-3">
                    <span
                      className={`
                        flex justify-center items-center p-3 rounded-full
                        ${isSelected ? "bg-[#FEE5DC]" : "bg-[#EEF0EB]"}
                        
                      `}
                    >
                      <Map
                        className={`w-8 h-8 ${isSelected ? "text-[#EC5B3F]" : "text-[#54635A]"}`}
                      />
                    </span>
                    <div className="flex flex-col justify-center items-start gap-2">
                      <strong className="text-base font-medium text-[#17211B]">
                        지역 상관없음
                      </strong>
                      <small className="text-xs font-normal text-[#89918C]">
                        어디든 새로운 곳이라면 좋아요.
                      </small>
                    </div>
                  </div>
                  <span
                    className={`
                      flex justify-center items-center
                      w-6 h-6 rounded-full border transition-all duration-300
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
                </>
              ) : (
                <>
                  <strong className="text-sm font-medium text-[#54635A] sm:text-base">
                    {item.name}
                  </strong>
                  <span
                    className={`
                      absolute top-3 right-3 flex justify-center items-center
                      w-6 h-6 rounded-full border transition-all duration-300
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
                </>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
