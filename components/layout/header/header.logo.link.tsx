"use client";

import Image from "next/image";
import Link from "next/link";

export default function HeaderLogo() {
  return (
    <Link href={"/"} className="flex justify-center items-center gap-1 group">
      <Image src="/images/hamster.png" alt="logo" width={40} height={40} />
      <div className="flex justify-center items-end gap-1 h-6">
        <h4 className="font-medium text-xl leading-0">여담</h4>
        <span className="text-[#647069] font-medium leading-0 text-xs group-hover:text-[#EC5B3F]">
          YEODAM
        </span>
      </div>
    </Link>
  );
}
