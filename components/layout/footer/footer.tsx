import Link from "next/link";
import { ArrowRight, Info, Sparkle } from "lucide-react";
import HeaderLogo from "../header/header.logo.link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-8 w-full border-t border-black/5 bg-[#F6F5F0] text-[#17211B]">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-8 sm:px-8 sm:py-9">
        {/* 상단: 브랜드 소개 + 핵심 링크 + 데이터 안내 */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* 브랜드 소개 & 대표 CTA */}
          <div className="flex flex-col items-start gap-2.5 lg:col-span-5">
            <HeaderLogo />
            <p className="max-w-sm text-xs leading-relaxed text-[#647069] sm:text-sm">
              취향과 일정, 지금의 기분에 맞춰 여행지를 찾아주는 AI 여행 큐레이션
              서비스 **여담**입니다.
            </p>
            <Link
              href="/ai"
              className="group mt-0.5 inline-flex items-center gap-2 rounded-full bg-[#EC5B3F] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#d94d32]"
            >
              <Sparkle className="h-3.5 w-3.5" />
              <span>AI 여행 추천 받기</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* 핵심 메뉴 (중복 없이 3개만 유지) */}
          <nav
            aria-label="푸터 메뉴"
            className="flex flex-col gap-2 lg:col-span-3"
          >
            <p className="text-[11px] font-extrabold tracking-widest text-[#EC5B3F]">
              EXPLORE
            </p>
            <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-medium text-neutral-700 sm:text-sm lg:flex-col lg:gap-1.5">
              <li>
                <Link
                  href="/"
                  className="transition-colors hover:text-[#EC5B3F]"
                >
                  홈
                </Link>
              </li>
              <li>
                <Link
                  href="/ai"
                  className="transition-colors hover:text-[#EC5B3F]"
                >
                  AI 여행 추천
                </Link>
              </li>
              <li>
                <Link
                  href="/travel"
                  className="transition-colors hover:text-[#EC5B3F]"
                >
                  여행지 찾기
                </Link>
              </li>
            </ul>
          </nav>

          {/* 데이터 출처 및 유의사항 */}
          <div className="flex flex-col gap-1.5 rounded-xl border border-black/5 bg-white/75 px-3.5 py-3 text-xs leading-relaxed text-[#647069] lg:col-span-4">
            <div className="flex items-center gap-1.5 font-semibold text-[#17211B]">
              <Info className="h-3.5 w-3.5 shrink-0 text-[#EC5B3F]" />
              <span className="pt-0.5">
                여행 정보 안내 · 한국관광공사 TourAPI
              </span>
            </div>
            <p className="text-[11px] leading-snug text-[#647069]">
              연동 데이터는 기관 사정에 따라 운영시간·요금·휴무일이 달라질 수
              있으니 방문 전 공식 안내를 확인해주세요.
            </p>
          </div>
        </div>

        {/* 하단: 카피라이트 */}
        <div className="flex flex-col justify-between gap-2 border-t border-black/5 pt-4 text-xs text-[#647069] sm:flex-row sm:items-center">
          <p>© {currentYear} 여담(Yeodam). All rights reserved.</p>
          <span className="text-[11px] text-neutral-500">
            나만의 여행 큐레이션
          </span>
        </div>
      </div>
    </footer>
  );
}
