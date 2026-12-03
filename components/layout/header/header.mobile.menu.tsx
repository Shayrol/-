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
          className="flex h-10 w-10 items-center justify-center rounded-full text-[#17211B] transition-colors hover:bg-black/5 active:bg-black/10 sm:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
      </SheetTrigger>

      <SheetContent
        side="right"
        showCloseButton={false}
        className="flex w-full max-w-none flex-col justify-between border-none bg-[#F6F5F0] p-0 sm:max-w-sm"
      >
        <div>
          {/* 상단 헤더 (웹 헤더 높이와 동일하게 맞춤) */}
          <SheetHeader className="border-b border-black/5 px-5 py-0">
            <SheetTitle className="flex h-16 w-full items-center justify-between">
              <SheetClose asChild>
                <HeaderLogo />
              </SheetClose>
              <SheetClose asChild>
                <button
                  type="button"
                  aria-label="메뉴 닫기"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#17211B] shadow-2xs transition-colors hover:bg-[#EC5B3F] hover:text-white"
                >
                  <XIcon className="h-5 w-5" />
                </button>
              </SheetClose>
            </SheetTitle>
          </SheetHeader>

          {/* 메뉴 리스트 */}
          <nav className="flex flex-col gap-2.5 px-5 pt-7">
            <p className="px-1 pb-1 text-xs font-extrabold tracking-widest text-[#EC5B3F]">
              MENU
            </p>

            {MENU_LIST.map((menu) => {
              const Icon = menu.icon;
              const active = isActiveMenu(menu.href);

              return (
                <SheetClose asChild key={menu.href}>
                  <Link
                    href={menu.href}
                    className={`group flex items-center justify-between rounded-2xl border p-4 transition-all duration-200 ${
                      active
                        ? "border-[#EC5B3F]/25 bg-white shadow-xs"
                        : "border-black/5 bg-white/60 hover:border-black/10 hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                          active
                            ? "bg-[#FEE5DC] text-[#EC5B3F]"
                            : "bg-[#F6F5F0] text-neutral-600 group-hover:bg-[#FEE5DC] group-hover:text-[#EC5B3F]"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>

                      <div className="flex flex-col">
                        <span
                          className={`text-base font-extrabold ${
                            active ? "text-[#EC5B3F]" : "text-[#17211B]"
                          }`}
                        >
                          {menu.name}
                        </span>
                        <span className="text-xs text-[#647069]">
                          {menu.description}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-full transition-all duration-200 ${
                        active
                          ? "bg-[#EC5B3F] text-white"
                          : "bg-[#F6F5F0] text-[#17211B] group-hover:translate-x-0.5 group-hover:bg-[#EC5B3F] group-hover:text-white"
                      }`}
                    >
                      <ArrowRight className="h-4 w-4" />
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
              className="group flex items-center justify-between rounded-3xl bg-[#17211B] p-5 text-white transition-colors hover:bg-[#EC5B3F]"
            >
              <div className="flex flex-col gap-1">
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#FEE5DC]">
                  <Sparkle className="h-3.5 w-3.5" />
                  AI 맞춤 추천
                </span>
                <p className="text-base font-extrabold">
                  어디로 떠날지 고민이라면?
                </p>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#17211B] transition-transform duration-200 group-hover:translate-x-0.5">
                <ArrowRight className="h-4 w-4 stroke-[2.5]" />
              </span>
            </Link>
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  );
}
