"use client";

import { usePathname } from "next/navigation";
import Footer from "./footer";

// (main) 그룹 내에서 Footer를 숨길 경로
const HIDDEN_FOOTER_PATHS = ["/ai"];

export default function FooterVisibility() {
  const pathname = usePathname();

  const shouldHide = HIDDEN_FOOTER_PATHS.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );

  if (shouldHide) return null;

  return <Footer />;
}
