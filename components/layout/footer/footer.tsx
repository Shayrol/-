import Link from "next/link";
import { ArrowRight, Compass, Info, Sparkle } from "lucide-react";
import HeaderLogo from "../header/header.logo.link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-black/5 bg-[#F6F5F0] text-[#17211B] mt-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-5 py-12 sm:px-8 sm:py-16">
        {/* 상단: 브랜드 소개 + 네비게이션 + CTA */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          {/* 브랜드 소개 */}
          <div className="flex flex-col items-start gap-4 lg:col-span-5">
            <HeaderLogo />
            <p className="max-w-sm text-sm leading-relaxed text-[#647069]">
              취향과 일정, 지금의 기분에 맞춰 꼭 맞는 여행지를 찾아주는 AI 여행
              큐레이션 서비스 **여담**입니다. 복잡한 검색 없이 나만의 여행
              이야기를 시작해보세요.
            </p>
            <div className="pt-1">
              <Link
                href="/ai"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#EC5B3F] py-2 pl-4 pr-2 text-xs font-extrabold text-white shadow-xs transition-all duration-200 hover:bg-[#d94d32] sm:text-sm"
              >
                <Sparkle className="h-3.5 w-3.5" />
                <span>AI 여행 추천 받기</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </div>
          </div>

          {/* 메뉴 링크 */}
          <div className="flex flex-col gap-3 sm:col-span-1 lg:col-span-3">
            <p className="text-xs font-extrabold tracking-widest text-[#EC5B3F]">
              EXPLORE
            </p>
            <ul className="flex flex-row gap-4 text-sm font-semibold text-neutral-700 lg:flex-col lg:gap-2.5">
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
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#EC5B3F]"
                >
                  <Sparkle className="h-3.5 w-3.5 text-[#EC5B3F]" />
                  <span>AI 여행 추천</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/travel"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#EC5B3F]"
                >
                  <Compass className="h-3.5 w-3.5 text-[#647069]" />
                  <span>여행지 찾기</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* 데이터 및 이용 안내 박스 */}
          <div className="flex flex-col gap-3 lg:col-span-4">
            <p className="text-xs font-extrabold tracking-widest text-[#647069]">
              DATA & NOTICE
            </p>
            <div className="flex flex-col gap-2 rounded-2xl border border-black/5 bg-white/75 p-4 text-xs leading-relaxed text-[#647069]">
              <div className="flex items-center gap-1.5 font-bold text-[#17211B]">
                <Info className="h-3.5 w-3.5 shrink-0 text-[#EC5B3F]" />
                <span>여행 정보 출처 및 안내</span>
              </div>
              <p>
                관광지 기본 정보 및 API 연동 데이터는 제공 기관 사정에 따라 실제
                운영시간·요금·휴무일과 다를 수 있습니다. 방문 전 공식 안내를 꼭
                확인해주세요.
              </p>
              {/* 외부 오픈 API를 사용한다면 아래처럼 출처 표기를 추가하세요 */}
              <p className="pt-1 text-[11px] font-medium text-neutral-500">
                데이터 출처: 한국관광공사 TourAPI 등 연계 데이터
              </p>
            </div>
          </div>
        </div>

        {/* 하단: 카피라이트 및 보조 링크 */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-black/5 pt-6 text-xs text-[#647069] sm:flex-row sm:items-center">
          <p>© {currentYear} 여담(Yeodam). All rights reserved.</p>
          <div className="flex items-center gap-4 font-medium">
            <Link
              href="/travel"
              className="transition-colors hover:text-[#17211B]"
            >
              전체 여행지 보기
            </Link>
            <span className="text-neutral-300" aria-hidden="true">
              |
            </span>
            <Link href="/ai" className="transition-colors hover:text-[#17211B]">
              AI 추천 시작
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
