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
    <section className="flex flex-col justify-center items-center  gap-10 w-full">
      <div className="flex flex-col justify-center items-center gap-3">
        <span className="text-xs font-bold text-[#EC5B3F]">STEP 03</span>
        <h1 className="text-2xl font-normal text-[#17211B]">
          주로 누구와 여행하나요?
        </h1>
        <p className="text-sm font-normal text-[#647069]">
          가장 자주 함께 떠나는 사람을 알려주세요.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 w-full gap-3">
        {TRAVEL_TOGETHER.map((item) => {
          const isSelected = value === item.title;
          const Icon = item.icon;

          return (
            <button
              key={item.title}
              onClick={() => onChange(item.title)}
              className={`
                group relative flex flex-col justify-start items-center gap-4 p-6 w-full h-full max-h-36 border rounded-xl overflow-hidden
                aspect-12/9 cursor-pointer transition-all sm:flex-row
                ${
                  isSelected
                    ? "border-[#EC5B3F] ring-2 ring-[#EC5B3F] bg-[#FFF9F6]"
                    : "border-[#DEDFD8] bg-white"
                }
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

              <span className="flex flex-col justify-center items-start gap-1">
                <strong className="text-base font-medium text-[#54635A]">
                  {item.title}
                </strong>
                <small className="hidden text-xs font-normal text-[#8A928D] sm:block">
                  {item.comment}
                </small>
              </span>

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
