import { ArrowRight, ArrowUpRight, MapPin, Sparkle } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function AiTravelHero() {
  return (
    <section className="mx-auto w-full max-w-[var(--travel-container)] px-[var(--travel-gutter)] py-10 sm:py-14 lg:py-16">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* 좌측 텍스트 및 CTA 영역 */}
        <div className="flex flex-col items-start gap-6 lg:col-span-5">
          <p className="inline-flex items-center gap-2 rounded-full border border-[var(--travel-accent)]/25 bg-[var(--travel-accent-tint)]/60 px-3.5 py-1.5 text-xs font-medium text-[var(--travel-accent)] sm:text-sm">
            <Sparkle className="h-3.5 w-3.5 text-[var(--travel-accent)]" aria-hidden="true" />
            <span>AI가 발견하는 나만의 여행</span>
          </p>

          <h1 className="min-w-0 text-balance text-[clamp(2.25rem,4.5vw,3.35rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--travel-ink)]">
            어디로 떠날지
            <br />
            고민이라면,
            <br />
            여담에게 물어봐.
          </h1>

          <p className="max-w-[44ch] text-base leading-[1.7] text-[var(--travel-ink-muted)] text-pretty">
            취향과 지금의 기분만 알려주세요. 복잡한 검색 대신 AI가 꼭 맞는
            여행지를 골라 당신만의 여행 이야기를 시작해드려요.
          </p>

          <div className="pt-1">
            <Link
              href="/ai"
              className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-[var(--travel-accent)] py-2 pl-6 pr-2.5 text-sm font-medium text-[var(--travel-accent-ink)] transition-colors duration-150 hover:bg-[var(--travel-accent-hover)] sm:text-base"
            >
              <span>관광지 추천받으러 가기</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--travel-paper-elevated)] text-[var(--travel-accent)] transition-transform duration-150 group-hover:translate-x-0.5">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>

        {/* 우측 여행지 쇼케이스 그리드 */}
        <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:col-span-7">
          {/* 메인 추천 카드 (에버랜드) */}
          <Link
            href="/travel/127797"
            className="group relative col-span-2 flex h-64 flex-col justify-between overflow-hidden rounded-[var(--travel-radius-panel)] bg-[var(--travel-paper-well)] p-5 sm:h-76 sm:p-7"
          >
            <Image
              src="/images/travel/popular/everland.webp"
              alt="에버랜드"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 650px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/20 to-black/10" />

            <div className="relative z-10 flex items-center justify-between">
              <span className="inline-flex items-center rounded-full bg-[var(--travel-accent)] px-3 py-1 text-xs font-medium text-[var(--travel-accent-ink)]">
                지금 가장 인기
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-colors duration-150 group-hover:bg-white group-hover:text-neutral-900">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>

            <div className="relative z-10 flex flex-col gap-1">
              <p className="flex items-center gap-1 text-xs font-medium text-white/80 sm:text-sm">
                <MapPin className="h-3.5 w-3.5 text-white/80" aria-hidden="true" />
                용인
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                에버랜드
              </h2>
            </div>
          </Link>

          {/* 서브 추천 카드 1 (코엑스) */}
          <Link
            href="/travel/229901"
            className="group relative flex h-48 flex-col justify-between overflow-hidden rounded-[var(--travel-radius-panel)] bg-[var(--travel-paper-well)] p-4 sm:h-54 sm:p-6"
          >
            <Image
              src="/images/travel/popular/coex.webp"
              alt="코엑스"
              fill
              priority
              sizes="(max-width: 1024px) 50vw, 320px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/15 to-transparent" />

            <div className="relative z-10 flex justify-end">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-colors duration-150 group-hover:bg-white group-hover:text-neutral-900">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>

            <div className="relative z-10 flex flex-col gap-0.5">
              <p className="flex items-center gap-1 text-xs font-medium text-white/80">
                <MapPin className="h-3 w-3 text-white/80" aria-hidden="true" />
                강남
              </p>
              <h2 className="text-lg font-bold tracking-tight text-white sm:text-xl">
                코엑스
              </h2>
            </div>
          </Link>

          {/* 서브 추천 카드 2 (킨텍스) */}
          <Link
            href="/travel/250465"
            className="group relative flex h-48 flex-col justify-between overflow-hidden rounded-[var(--travel-radius-panel)] bg-[var(--travel-paper-well)] p-4 sm:h-54 sm:p-6"
          >
            <Image
              src="/images/travel/popular/kintex.webp"
              alt="킨텍스"
              fill
              priority
              sizes="(max-width: 1024px) 50vw, 320px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/15 to-transparent" />

            <div className="relative z-10 flex justify-end">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-colors duration-150 group-hover:bg-white group-hover:text-neutral-900">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>

            <div className="relative z-10 flex flex-col gap-0.5">
              <p className="flex items-center gap-1 text-xs font-medium text-white/80">
                <MapPin className="h-3 w-3 text-white/80" aria-hidden="true" />
                고양
              </p>
              <h2 className="text-lg font-bold tracking-tight text-white sm:text-xl">
                킨텍스
              </h2>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
