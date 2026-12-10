"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Sparkle } from "lucide-react";
import MobileMenu from "./header.mobile.menu";
import HeaderLogo from "./header.logo.link";

export default function Header() {
  const pathname = usePathname();
  const isAiPage = pathname === "/ai" || pathname.startsWith("/ai/");

  return (
    <header className="sticky top-0 z-50 w-full border-b border-black/5 bg-[#F6F5F0]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:h-20 sm:px-8">
        <HeaderLogo />

        {/* 데스크톱 내비게이션 */}
        <nav className="hidden items-center gap-7 sm:flex">
          <Link
            href="/ai"
            className={`group relative inline-flex items-center gap-1.5 py-1 text-sm font-bold transition-colors ${
              isAiPage
                ? "text-[#EC5B3F]"
                : "text-neutral-700 hover:text-[#EC5B3F]"
            }`}
          >
            <Sparkle
              className={`h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-12 ${
                isAiPage
                  ? "fill-[#EC5B3F]/20 text-[#EC5B3F]"
                  : "text-[#EC5B3F]/80"
              }`}
            />
            <span>AI 여행 추천</span>
            {isAiPage && (
              <span className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-[#EC5B3F]" />
            )}
          </Link>

          <Link
            href="/travel"
            className="group inline-flex items-center gap-2 rounded-full bg-[#17211B] py-2.5 pl-4 pr-3 text-sm font-medium text-white shadow-xs transition-all duration-200 hover:bg-[#EC5B3F] hover:shadow-md hover:shadow-[#EC5B3F]/20"
          >
            <span>여행지 찾기</span>
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15 transition-transform duration-200 group-hover:translate-x-0.5">
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        </nav>

        {/* 모바일 메뉴 */}
        <MobileMenu />
      </div>
    </header>
  );
}
