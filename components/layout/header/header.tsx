"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Sparkle } from "lucide-react";
import MobileMenu from "./header.mobile.menu";
import HeaderLogo from "./header.logo.link";
import ThemeToggle from "../theme/theme-toggle";

export default function Header() {
  const pathname = usePathname();
  const isAiPage = pathname === "/ai" || pathname.startsWith("/ai/");

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--travel-rule)] bg-[var(--travel-paper)]/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-[var(--travel-container)] items-center justify-between gap-4 px-[var(--travel-gutter)] sm:h-16">
        <HeaderLogo />

        <div className="flex items-center gap-2 sm:gap-5">
          {/* 데스크톱 내비게이션 */}
          <nav aria-label="주 메뉴" className="hidden items-center gap-6 sm:flex">
            <Link
              href="/ai"
              className={`group relative inline-flex items-center gap-1.5 py-1 text-sm font-medium transition-colors duration-150 ${
                isAiPage
                  ? "text-[var(--travel-accent)]"
                  : "text-[var(--travel-ink)] hover:text-[var(--travel-accent)]"
              }`}
            >
              <Sparkle
                aria-hidden="true"
                className={`h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-12 ${
                  isAiPage
                    ? "fill-[var(--travel-accent)]/20 text-[var(--travel-accent)]"
                    : "text-[var(--travel-accent)]"
                }`}
              />
              <span>AI 여행 추천</span>
              {isAiPage && (
                <span className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-[var(--travel-accent)]" />
              )}
            </Link>

            <Link
              href="/travel"
              className="group inline-flex min-h-10 items-center gap-2 rounded-full bg-[var(--travel-ink)] px-4 py-2 text-sm font-medium text-[var(--travel-paper)] transition-colors duration-150 hover:bg-[var(--travel-accent)] hover:text-[var(--travel-accent-ink)]"
            >
              <span>여행지 찾기</span>
              <ArrowRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>
          </nav>

          {/* 다크모드 토글 (헤더 우측) */}
          <ThemeToggle />

          {/* 모바일 메뉴 */}
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
