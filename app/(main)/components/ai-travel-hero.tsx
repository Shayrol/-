import { ArrowRight, ArrowUpRight, MapPin, Sparkle } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function AiTravelHero() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-20 lg:py-24">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* 좌측 텍스트 및 CTA 영역 */}
        <div className="flex flex-col items-start gap-6 lg:col-span-5 lg:gap-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#EC5B3F]/20 bg-[#FEE5DC]/60 px-3.5 py-1.5 text-xs font-bold text-[#EC5B3F] sm:text-sm">
            <Sparkle className="h-3.5 w-3.5 fill-[#EC5B3F]/20 text-[#EC5B3F]" />
            <span>AI가 발견하는 나만의 여행</span>
          </div>

          <h1 className="text-4xl font-black leading-[1.18] tracking-tight text-neutral-900 sm:text-5xl lg:text-[3.25rem]">
            어디로 떠날지
            <br />
            고민이라면,
            <br />
            <span className="text-[#EC5B3F]">여담</span>에게 물어봐.
          </h1>

          <p className="text-base leading-relaxed text-[#647069] sm:text-lg">
            취향과 일정, 지금의 기분만 알려주세요.
            <br className="hidden sm:inline" /> 복잡한 검색 대신 AI가 꼭 맞는
            여행지를 골라
            <br className="hidden sm:inline" /> 당신만의 여행 이야기를
            시작해드려요.
          </p>

          <div className="pt-1">
            <Link
              href="/ai"
              className="group inline-flex items-center gap-3 rounded-full bg-[#EC5B3F] py-2.5 pl-6 pr-2.5 text-sm font-extrabold text-white shadow-lg shadow-[#EC5B3F]/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#d94d32] hover:shadow-xl hover:shadow-[#EC5B3F]/30 sm:text-base"
            >
              <span>관광지 검색하러 가기</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#EC5B3F] transition-transform duration-200 group-hover:translate-x-0.5">
                <ArrowRight className="h-4 w-4 stroke-[2.5]" />
              </span>
            </Link>
          </div>
        </div>

        {/* 우측 여행지 쇼케이스 그리드 */}
        <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:col-span-7">
          {/* 메인 추천 카드 (에버랜드) */}
          <Link
            href="/travel/127797"
            className="group relative col-span-2 flex h-65 flex-col justify-between overflow-hidden rounded-3xl bg-neutral-100 p-5 sm:h-77.5 sm:p-7"
          >
            <Image
              src="/images/travel/popular/everland.webp"
              alt="에버랜드"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 650px"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/20 to-black/10" />

            <div className="relative z-10 flex items-center justify-between">
              <span className="inline-flex items-center rounded-full bg-[#EC5B3F] px-3 py-1 text-xs font-bold text-white shadow-xs">
                지금 가장 인기
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-colors group-hover:bg-white group-hover:text-neutral-900">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>

            <div className="relative z-10 flex flex-col gap-1">
              <p className="flex items-center gap-1 text-xs font-medium text-white/80 sm:text-sm">
                <MapPin className="h-3.5 w-3.5 text-white/80" />
                용인
              </p>
              <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                에버랜드
              </h2>
            </div>
          </Link>

          {/* 서브 추천 카드 1 (코엑스) */}
          <Link
            href="/travel/229901"
            className="group relative flex h-47.5 flex-col justify-between overflow-hidden rounded-3xl bg-neutral-100 p-4 sm:h-55 sm:p-6"
          >
            <Image
              src="/images/travel/popular/coex.webp"
              alt="코엑스"
              fill
              priority
              sizes="(max-width: 1024px) 50vw, 320px"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/15 to-transparent" />

            <div className="relative z-10 flex justify-end">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-colors group-hover:bg-white group-hover:text-neutral-900">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>

            <div className="relative z-10 flex flex-col gap-0.5">
              <p className="flex items-center gap-1 text-xs font-medium text-white/80">
                <MapPin className="h-3 w-3 text-white/80" />
                강남
              </p>
              <h2 className="text-lg font-extrabold tracking-tight text-white sm:text-xl">
                코엑스
              </h2>
            </div>
          </Link>

          {/* 서브 추천 카드 2 (킨텍스) */}
          <Link
            href="/travel/250465"
            className="group relative flex h-47.5 flex-col justify-between overflow-hidden rounded-3xl bg-neutral-100 p-4 sm:h-55 sm:p-6"
          >
            <Image
              src="/images/travel/popular/kintex.webp"
              alt="킨텍스"
              fill
              priority
              sizes="(max-width: 1024px) 50vw, 320px"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/15 to-transparent" />

            <div className="relative z-10 flex justify-end">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-colors group-hover:bg-white group-hover:text-neutral-900">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>

            <div className="relative z-10 flex flex-col gap-0.5">
              <p className="flex items-center gap-1 text-xs font-medium text-white/80">
                <MapPin className="h-3 w-3 text-white/80" />
                고양
              </p>
              <h2 className="text-lg font-extrabold tracking-tight text-white sm:text-xl">
                킨텍스
              </h2>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
