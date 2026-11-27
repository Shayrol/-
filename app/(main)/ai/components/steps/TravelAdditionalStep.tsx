// 추가 취향 입력

interface Props {
  value: string;
  onChange: (value: string) => void;
}

const TravelAdditionalSample = [
  "바다 전망 카페를 좋아해요.",
  "걷는 시간이 적은 여행을 원해요.",
  "관광객이 적은 곳이면 좋겠어요.",
];

export default function TravelAdditionalStep({ value, onChange }: Props) {
  const onCLickSample = (value: string): void => {
    onChange(value);
  };

  return (
    <section className="flex flex-col justify-center items-center gap-10 w-full">
      <div className="flex flex-col justify-center items-center gap-3">
        <span className="text-xs font-bold text-[#EC5B3F]">STEP 07</span>
        <h1 className="text-2xl font-normal text-[#17211B]">
          더 들려주고 싶은 취향이 있나요?
        </h1>
        <p className="text-sm font-normal text-[#647069]">
          작은 취향도 좋은 여행을 만드는 중요한 단서가 돼요.
        </p>
      </div>

      <div className="flex flex-col gap-2 w-full">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="예) 숨겨진 명소를 방문하고 싶어요."
          maxLength={300}
          className="
            flex p-5 w-full h-44 bg-white rounded-xl border border-[#DEDFD8]
            resize-none outline-none transition-colors duration-300 focus:border-[#EC5B3F]"
        />

        <div className="flex justify-end">
          <span className="text-xs text-[#A2A8A4]">{value.length}/300</span>
        </div>
      </div>

      <div className="flex flex-col justify-center items-start gap-2 w-full">
        <span className="text-xs font-normal text-[#909792]">
          이렇게 적어보세요.
        </span>

        <div className="flex-wrap flex gap-2">
          {TravelAdditionalSample.map((el, index) => (
            <button
              key={index}
              onClick={() => onCLickSample(el)}
              className="
              flex justify-center items-center py-2 px-3 text-xs font-normal text-[#647069]
              border border-[#DEDFD8] rounded-full cursor-pointer
              hover:bg-[#FFF9F6] hover:border-[#EC5B3F] hover:text-[#EC5B3F]
            "
            >
              + {el}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
