"use client";

import { CommonInfoResponse } from "@/app/service/travel/travel_detail/detail.types";
import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import ThemeToggle from "../theme/theme-toggle";

export default function HeaderBackButton({
  data,
}: {
  data: CommonInfoResponse;
}) {
  const router = useRouter();

  const travel = data.response.body.items.item[0];

  return (
    <header className="sticky top-0 z-50 flex w-full items-center justify-center border-b border-[var(--travel-rule)] bg-[var(--travel-paper)]/90 backdrop-blur-md">
      <div className="relative mx-auto flex h-14 w-full max-w-[var(--travel-container)] items-center justify-between px-[var(--travel-gutter)] sm:h-16">
        <button
          type="button"
          onClick={() => router.back()}
          aria-label="이전 페이지로 돌아가기"
          className="inline-flex h-11 w-11 -ml-2 cursor-pointer items-center justify-center rounded-full text-[var(--travel-ink)] transition-colors duration-150 hover:bg-[var(--travel-paper-well)] hover:text-[var(--travel-accent)]"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <p className="pointer-events-none absolute left-1/2 max-w-[60%] -translate-x-1/2 truncate text-base font-medium text-[var(--travel-ink)] sm:text-lg">
          {travel?.title}
        </p>
        <ThemeToggle />
      </div>
    </header>
  );
}
