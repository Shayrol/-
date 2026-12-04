import PopularTravelSwiper from "./popular-travel-swiper";

export default function PopularTravel() {
  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-16 sm:gap-10 sm:px-8 sm:py-20">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end sm:gap-6">
        <div className="flex flex-col gap-2">
          <span className="inline-flex w-fit items-center rounded-full bg-[#FEE5DC]/70 px-3 py-1 text-xs font-extrabold tracking-wider text-[#EC5B3F]">
            TRENDING NOW
          </span>
          <h2 className="text-3xl font-black leading-tight tracking-tight text-[#17211B] sm:text-4xl">
            지금 인기 있는 여행지
          </h2>
        </div>

        <p className="text-sm leading-relaxed text-[#647069] sm:max-w-xs sm:text-right">
          여행자들이 요즘 가장 많이 찾는 장소를
          <br className="hidden sm:inline" /> 여담이 먼저 모아봤어요.
        </p>
      </div>

      <div className="min-w-0 w-full">
        <PopularTravelSwiper />
      </div>
    </section>
  );
}
