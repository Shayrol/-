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
    <section className="w-full border-y border-[var(--travel-rule)] bg-[var(--travel-paper-elevated)] py-14 sm:py-20">
      <div className="mx-auto flex w-full max-w-[var(--travel-container)] flex-col gap-10 px-[var(--travel-gutter)] lg:gap-12">
        {/* 상단 타이틀 영역 */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="text-balance text-[clamp(1.5rem,2.5vw,2.25rem)] font-bold leading-[1.2] tracking-[-0.02em] text-[var(--travel-ink)]">
            검색은 짧게,
            <br />
            여행의 여운은 길게.
          </h2>

          <p className="max-w-sm text-base leading-relaxed text-[var(--travel-ink-muted)] sm:text-right">
            복잡한 필터와 수많은 후기 대신,
            <br className="hidden sm:inline" /> 딱 3단계로 나만의 여행지를
            만나보세요.
          </p>
        </div>

        {/* 하단 3단계 안내 그리드 (헤어라인 기반) */}
        <ol className="grid w-full grid-cols-1 gap-8 md:grid-cols-3 md:gap-8">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <li
                key={feature.step}
                className="flex flex-col justify-start gap-4 border-t border-[var(--travel-rule)] pt-5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium tabular-nums text-[var(--travel-accent)]">
                    {feature.step}
                  </span>
                  <Icon
                    className="h-5 w-5 text-[var(--travel-accent)]"
                    aria-hidden="true"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-bold tracking-[-0.015em] text-[var(--travel-ink)]">
                    {feature.title}
                  </h3>
                  <p className="text-base leading-relaxed text-[var(--travel-ink-muted)] text-pretty">
                    {feature.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
