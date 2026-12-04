import { MessageCircleHeart, Sparkles, MapPinned } from "lucide-react";

const features = [
  {
    step: "01",
    title: "취향 이해",
    summary: "대화 속 취향과 목적 파악",
    description:
      "짧은 대화만으로 원하는 분위기와 여행 스타일을 섬세하게 읽어내요.",
    icon: MessageCircleHeart,
  },
  {
    step: "02",
    title: "AI 큐레이션",
    summary: "나에게 꼭 맞는 장소 선별",
    description:
      "수많은 관광지 중 지금의 기분과 일정에 어울리는 곳만 쏙 골라내요.",
    icon: Sparkles,
  },
  {
    step: "03",
    title: "맞춤 제안",
    summary: "매력 포인트와 방문 팁 안내",
    description:
      "왜 추천하는지 핵심 이유부터 알찬 방문 팁까지 한눈에 정리해드려요.",
    icon: MapPinned,
  },
];

export default function AiTravelFeatures() {
  return (
    <section className="w-full border-y border-black/5 bg-white py-16 sm:py-24">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-5 sm:px-8 lg:gap-12">
        {/* 상단 타이틀 영역 */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-2.5">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#FEE5DC]/70 px-3 py-1 text-xs font-extrabold text-[#EC5B3F]">
              여담의 여행 추천
            </span>
            <h2 className="text-3xl font-black leading-[1.2] tracking-tight text-[#17211B] sm:text-4xl">
              검색은 짧게,
              <br />
              여행의 여운은 길게.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#647069] sm:text-right sm:text-base">
            복잡한 필터와 수많은 후기 대신,
            <br className="hidden sm:inline" /> 딱 3단계로 나만의 여행지를
            만나보세요.
          </p>
        </div>

        {/* 하단 3단계 피처 카드 그리드 */}
        <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.step}
                className="group flex flex-col justify-start gap-6 rounded-3xl border border-black/5 bg-[#F6F5F0] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#EC5B3F]/25 hover:bg-[#FEE5DC]/25 hover:shadow-sm sm:p-7"
              >
                {/* 카드 상단: 스텝 번호 + 아이콘 */}
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center justify-center rounded-full bg-white px-3 py-1 text-xs font-black tracking-wider text-[#EC5B3F] shadow-2xs">
                    STEP {feature.step}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-[#EC5B3F] shadow-2xs transition-transform duration-200 group-hover:scale-105 group-hover:bg-[#EC5B3F] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                {/* 카드 하단: 제목 + 핵심 요약 + 설명 */}
                <div className="flex flex-col gap-2">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-bold text-[#EC5B3F]">
                      {feature.summary}
                    </span>
                    <h3 className="text-xl font-extrabold tracking-tight text-[#17211B]">
                      {feature.title}
                    </h3>
                  </div>

                  <p className="text-sm leading-relaxed text-[#647069]">
                    {feature.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
