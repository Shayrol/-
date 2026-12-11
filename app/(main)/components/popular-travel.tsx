import PopularTravelSwiper from "./popular-travel-swiper";

export default function PopularTravel() {
  return (
    <section className="mx-auto flex w-full max-w-[var(--travel-container)] flex-col gap-8 px-[var(--travel-gutter)] py-14 sm:gap-10 sm:py-20">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end sm:gap-6">
        <h2 className="text-balance text-[clamp(1.5rem,2.5vw,2.25rem)] font-bold leading-[1.2] tracking-[-0.02em] text-[var(--travel-ink)]">
          지금 인기 있는 여행지
        </h2>

        <p className="text-base leading-relaxed text-[var(--travel-ink-muted)] sm:max-w-xs sm:text-right">
          여행자들이 요즘 가장 많이 찾는 장소를
          <br className="hidden sm:inline" /> 여담이 먼저 모아봤어요.
        </p>
      </div>

      <div className="w-full min-w-0">
        <PopularTravelSwiper />
      </div>
    </section>
  );
}
