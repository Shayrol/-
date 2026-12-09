import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import { Jua } from "next/font/google";

const jua = Jua({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const url = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: {
    default: "여담 | AI 여행 큐레이션",
    template: "%s | 여담",
  },
  description:
    "지금의 기분과 취향에 맞춰 여행지를 추천해주는 AI 여행 큐레이션 서비스입니다.",
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "여담",
    title: "여담 | AI 여행 큐레이션",
    description:
      "지금의 기분과 취향에 맞춰 여행지를 추천해주는 AI 여행 큐레이션 서비스입니다.",
  },
  twitter: {
    card: "summary_large_image",
    title: "여담 | AI 여행 큐레이션",
    description:
      "지금의 기분과 취향에 맞춰 여행지를 추천해주는 AI 여행 큐레이션 서비스입니다.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased ${jua.className}`}
    >
      <body className="flex flex-col min-h-screen w-full bg-[#F6F5F0]">
        <div className="flex flex-1 flex-col">
          <Providers>{children}</Providers>
        </div>
      </body>
    </html>
  );
}
