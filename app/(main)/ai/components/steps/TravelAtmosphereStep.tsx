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
    <section className="flex flex-col justify-center items-center gap-10 w-full">
      <div className="flex flex-col justify-center items-center gap-3">
        <span className="text-xs font-bold text-[#EC5B3F]">STEP 04</span>
        <h1 className="text-2xl font-normal text-[#17211B]">
          어떤 분위기의 여행을 좋아하세요?
        </h1>
        <p className="text-sm font-normal text-[#647069]">
          마음에 드는 분위기를 모두 선택해 주세요.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 w-full gap-3">
        {TRAVEL_MOOD.map((item, index) => {
          const isSelected = value.some(
            (selected) => selected.title === item.title,
          );

          return (
            <button
              key={item.title}
              onClick={() => handleSelect(item)}
              disabled={!isSelected && value.length >= 5}
              className={`
                group relative flex justify-between items-center gap-3 px-6 w-full h-full max-h-18 border rounded-xl overflow-hidden
                aspect-12/9 cursor-pointer transition-all
                ${
                  isSelected
                    ? "border-[#EC5B3F] ring-2 ring-[#EC5B3F] bg-[#FFF9F6]"
                    : "border-[#DEDFD8] bg-white"
                }
                ${!isSelected && value.length >= 5 ? "opacity-50 cursor-not-allowed" : ""}
                ${index === TRAVEL_MOOD.length - 1 ? "col-span-full" : ""}
              `}
            >
              <div className="flex justify-start items-center gap-3">
                <span className="text-xs font-normal text-[#ACB1AD]">
                  0{index + 1}
                </span>
                <strong className="text-base font-medium text-[#54635A]">
                  {item.title}
                </strong>
              </div>
              <span
                className={`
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
