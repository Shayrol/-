"use client";

import Image from "next/image";
import Link from "next/link";

export default function HeaderLogo() {
  return (
    <Link href={"/"} className="flex justify-center items-center gap-1 group">
      <Image src="/images/hamster.png" alt="logo" width={40} height={40} />
      <div className="flex justify-center items-end gap-1 h-6">
        <span className="font-[family-name:var(--font-display)] font-normal text-xl leading-none">
          여담
        </span>
        <span className="text-[var(--travel-ink-muted)] font-medium leading-none text-xs transition-colors group-hover:text-[var(--travel-accent)]">
          YEODAM
        </span>
      </div>
    </Link>
  );
}
