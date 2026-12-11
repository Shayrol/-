import Link from "next/link";
import { ArrowRight, Info, Sparkle } from "lucide-react";
import HeaderLogo from "../header/header.logo.link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-8 w-full border-t border-[var(--travel-rule)] bg-[var(--travel-paper)] text-[var(--travel-ink)]">
      <div className="mx-auto flex w-full max-w-[var(--travel-container)] flex-col gap-6 px-[var(--travel-gutter)] py-8 sm:py-10">
        {/* 상단: 브랜드 소개 + 핵심 링크 + 데이터 안내 */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* 브랜드 소개 & 대표 CTA */}
          <div className="flex flex-col items-start gap-3 lg:col-span-5">
            <HeaderLogo />
            <p className="max-w-sm text-sm leading-relaxed text-[var(--travel-ink-muted)]">
              취향과 일정, 지금의 기분에 맞춰 여행지를 찾아주는 AI 여행 큐레이션
              서비스 <strong className="font-medium text-[var(--travel-ink)]">여담</strong>입니다.
            </p>
            <Link
              href="/ai"
              className="group mt-0.5 inline-flex min-h-10 items-center gap-2 rounded-full bg-[var(--travel-accent)] px-4 py-2 text-xs font-medium text-[var(--travel-accent-ink)] transition-colors duration-150 hover:bg-[var(--travel-accent-hover)]"
            >
              <Sparkle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>AI 여행 추천 받기</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* 핵심 메뉴 (중복 없이 3개만 유지) */}
          <nav
            aria-label="푸터 메뉴"
            className="flex flex-col gap-2.5 lg:col-span-3"
          >
            <p className="text-xs font-medium text-[var(--travel-accent)]">
              둘러보기
            </p>
            <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium text-[var(--travel-ink)] lg:flex-col lg:gap-2">
              <li>
                <Link
                  href="/"
                  className="transition-colors duration-150 hover:text-[var(--travel-accent)]"
                >
                  홈
                </Link>
              </li>
              <li>
                <Link
                  href="/ai"
                  className="transition-colors duration-150 hover:text-[var(--travel-accent)]"
                >
                  AI 여행 추천
                </Link>
              </li>
              <li>
                <Link
                  href="/travel"
                  className="transition-colors duration-150 hover:text-[var(--travel-accent)]"
                >
                  여행지 찾기
                </Link>
              </li>
            </ul>
          </nav>

          {/* 데이터 출처 및 유의사항 */}
          <div className="flex flex-col gap-1.5 rounded-xl border border-[var(--travel-rule)] bg-[var(--travel-paper-elevated)] px-4 py-3.5 text-xs leading-relaxed text-[var(--travel-ink-muted)] lg:col-span-4">
            <div className="flex items-center gap-1.5 font-medium text-[var(--travel-ink)]">
              <Info
                className="h-3.5 w-3.5 shrink-0 text-[var(--travel-accent)]"
                aria-hidden="true"
              />
              <span>한국관광공사 TourAPI 여행 정보 안내</span>
            </div>
            <p className="text-xs leading-relaxed text-[var(--travel-ink-muted)]">
              연동 데이터는 기관 사정에 따라 운영시간, 요금, 휴무일이 달라질 수
              있으니 방문 전 공식 안내를 확인해주세요.
            </p>
          </div>
        </div>

        {/* 하단: 카피라이트 */}
        <div className="flex flex-col justify-between gap-2 border-t border-[var(--travel-rule)] pt-4 text-xs text-[var(--travel-ink-muted)] sm:flex-row sm:items-center">
          <p>© {currentYear} 여담(Yeodam). All rights reserved.</p>
          <span className="text-xs text-[var(--travel-ink-muted)]">
            나만의 여행 큐레이션
          </span>
        </div>
      </div>
    </footer>
  );
}
