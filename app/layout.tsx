import type { Metadata } from "next";
import { Geist, Geist_Mono, Jua, Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import Providers from "./providers";

const jua = Jua({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  variable: "--font-display",
});

const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-body",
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

const THEME_INIT_SCRIPT = `(function(){try{var k="yeodam_theme";var s=localStorage.getItem(k);var d=s==="dark"||(!s&&window.matchMedia("(prefers-color-scheme: dark)").matches);var r=document.documentElement;if(s==="dark"||s==="light"){r.dataset.mode=s;}else{r.dataset.mode=d?"dark":"light";}r.classList.toggle("dark",d);}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ko"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${jua.variable} ${notoSansKr.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex flex-col min-h-screen w-full bg-[var(--travel-paper)] text-[var(--travel-ink)]">
        <div className="flex flex-1 flex-col">
          <Providers>{children}</Providers>
        </div>
      </body>
    </html>
  );
}
