import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { cookies } from "next/headers";
import { Analytics } from "@vercel/analytics/next";
import { GATE_ENABLED, GATE_COOKIE, GATE_TOKEN } from "@/lib/gate";
import PasswordGate from "@/components/PasswordGate";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "서지완 · iOS · Frontend Developer & PM",
  description:
    "iOS·프론트엔드 개발자 서지완의 이력서. 경력, 학력, 기술 스택과 수상 내역을 확인할 수 있습니다.",
  // Password-gated private portfolio — keep it out of search results.
  robots: { index: false, follow: false },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const authed =
    GATE_ENABLED && (await cookies()).get(GATE_COOKIE)?.value === GATE_TOKEN;

  return (
    <html lang="ko" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <link
          rel="preconnect"
          href="https://cdn.jsdelivr.net"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@1.3.9/dist/web/variable/pretendardvariable.css"
        />
      </head>
      <body>
        {authed ? children : <PasswordGate />}
        <Analytics />
      </body>
    </html>
  );
}
