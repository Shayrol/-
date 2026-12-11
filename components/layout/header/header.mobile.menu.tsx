"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Compass, Home, Menu, Sparkle, XIcon } from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import HeaderLogo from "./header.logo.link";

const MENU_LIST = [
  {
    name: "홈",
    description: "여담 메인으로 이동",
    href: "/",
    icon: Home,
  },
  {
    name: "여행지 찾기",
    description: "인기 여행지 탐색",
    href: "/travel",
    icon: Compass,
  },
  {
    name: "AI 여행 추천",
    description: "취향에 맞는 맞춤 코스",
    href: "/ai",
    icon: Sparkle,
  },
];

export default function MobileMenu() {
  const pathname = usePathname();

  const isActiveMenu = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label="메뉴 열기"
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--travel-rule)] bg-[var(--travel-paper-elevated)] text-[var(--travel-ink)] transition-colors duration-150 hover:border-[var(--travel-rule-strong)] hover:text-[var(--travel-accent)] sm:hidden"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
      </SheetTrigger>

      <SheetContent
        side="right"
        showCloseButton={false}
        className="flex w-full max-w-none flex-col justify-between border-none bg-[var(--travel-paper)] p-0 sm:max-w-sm"
      >
        <div>
          {/* 상단 헤더 (웹 헤더 높이와 동일하게 맞춤) */}
          <SheetHeader className="border-b border-[var(--travel-rule)] px-5 py-0">
            <SheetTitle className="flex h-14 w-full items-center justify-between">
              <SheetClose asChild>
                <HeaderLogo />
              </SheetClose>
              <SheetClose asChild>
                <button
                  type="button"
                  aria-label="메뉴 닫기"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--travel-rule)] bg-[var(--travel-paper-elevated)] text-[var(--travel-ink)] transition-colors duration-150 hover:border-[var(--travel-rule-strong)] hover:text-[var(--travel-accent)]"
                >
                  <XIcon className="h-5 w-5" aria-hidden="true" />
                </button>
              </SheetClose>
            </SheetTitle>
          </SheetHeader>

          {/* 메뉴 리스트 */}
          <nav aria-label="모바일 메뉴" className="flex flex-col gap-2.5 px-5 pt-6">
            <p className="px-1 pb-1 text-xs font-medium text-[var(--travel-ink-muted)]">
              메뉴
            </p>

            {MENU_LIST.map((menu) => {
              const Icon = menu.icon;
              const active = isActiveMenu(menu.href);

              return (
                <SheetClose asChild key={menu.href}>
                  <Link
                    href={menu.href}
                    className={`group flex items-center justify-between rounded-[var(--travel-radius-panel)] border p-4 transition-colors duration-150 ${
                      active
                        ? "border-[var(--travel-accent)]/35 bg-[var(--travel-paper-elevated)]"
                        : "border-[var(--travel-rule)] bg-[var(--travel-paper-elevated)]/70 hover:border-[var(--travel-rule-strong)] hover:bg-[var(--travel-paper-elevated)]"
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors duration-150 ${
                          active
                            ? "bg-[var(--travel-accent-tint)] text-[var(--travel-accent)]"
                            : "bg-[var(--travel-paper-well)] text-[var(--travel-ink-muted)] group-hover:bg-[var(--travel-accent-tint)] group-hover:text-[var(--travel-accent)]"
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>

                      <div className="flex flex-col">
                        <span
                          className={`text-base font-medium ${
                            active
                              ? "text-[var(--travel-accent)]"
                              : "text-[var(--travel-ink)]"
                          }`}
                        >
                          {menu.name}
                        </span>
                        <span className="text-xs text-[var(--travel-ink-muted)]">
                          {menu.description}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors duration-150 ${
                        active
                          ? "bg-[var(--travel-accent)] text-[var(--travel-accent-ink)]"
                          : "bg-[var(--travel-paper-well)] text-[var(--travel-ink)] group-hover:bg-[var(--travel-accent)] group-hover:text-[var(--travel-accent-ink)]"
                      }`}
                    >
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </Link>
                </SheetClose>
              );
            })}
          </nav>
        </div>

        {/* 하단 AI 추천 배너 CTA */}
        <div className="p-5">
          <SheetClose asChild>
            <Link
              href="/ai"
              className="group flex items-center justify-between rounded-[var(--travel-radius-panel)] bg-[var(--travel-ink)] p-5 text-[var(--travel-paper)] transition-colors duration-150 hover:bg-[var(--travel-accent)] hover:text-[var(--travel-accent-ink)]"
            >
              <div className="flex flex-col gap-1">
                <span className="inline-flex items-center gap-1 text-xs opacity-80">
                  <Sparkle className="h-3.5 w-3.5" aria-hidden="true" />
                  AI 맞춤 추천
                </span>
                <p className="text-base font-medium">어디로 떠날지 고민이라면?</p>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--travel-paper)] text-[var(--travel-ink)] transition-transform duration-150 group-hover:translate-x-0.5">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  );
}
