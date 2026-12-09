import type { SkillGroup } from "./portfolio";

export const resumeCareer = [
  {
    domain: "efface.dev",
    ko: { name: "efface", role: "Founder · CTO", period: "2026 — 운영 중" },
    en: { name: "efface", role: "Founder · CTO", period: "2026 — Present" },
  },
  {
    domain: "hi-vits.com",
    ko: { name: "㈜하이비츠", role: "Software Engineer", period: "2026.03 — 재직 중" },
    en: { name: "Hivits Inc.", role: "Software Engineer", period: "2026.03 — Present" },
  },
  {
    domain: "aliverush.com",
    ko: { name: "㈜얼라이브러쉬", role: "어플리케이션 · 서비스 기획 (PM)", period: "2025.11 — 2026.01" },
    en: { name: "Aliverush Inc.", role: "Application & Service Planning (PM)", period: "2025.11 — 2026.01" },
  },
  {
    domain: "uslash.org",
    ko: { name: "㈔USLASH", role: "공동 설립 · 운영", period: "2024.08 — 2025.06" },
    en: { name: "USLASH", role: "Co-founder · Operator", period: "2024.08 — 2025.06" },
  },
  {
    domain: "hellogsm.kr",
    ko: { name: "광주소프트웨어마이스터고", role: "iOS Developer · PM", period: "2023.03 — 2026.02" },
    en: { name: "Gwangju Software Meister High School", role: "iOS Developer · PM", period: "2023.03 — 2026.02" },
  },
];

export const resumeSkills: SkillGroup[] = [
  { label: "Language", items: ["TypeScript", "JavaScript", "Swift", "Python"] },
  { label: "Web", items: ["React", "Next.js", "TanStack Query", "Zustand", "Tailwind CSS", "Vite"] },
  { label: "Mobile", items: ["React Native", "Expo", "UIKit", "SwiftUI", "Swift Concurrency", "RxSwift", "Tuist"] },
  { label: "Server", items: ["Node.js", "NestJS", "Express", "Fastify", "FastAPI", "Socket.IO"] },
  { label: "Data", items: ["PostgreSQL", "SQLite", "Redis", "Prisma", "Drizzle"] },
  { label: "Infra · AI", items: ["Docker", "AWS S3", "GitHub Actions", "Vercel", "Firebase (FCM)", "OpenAI"] },
];

const resumeRole = "Full Stack · Product Manager";

export const resumeCopy = {
  ko: {
    label: "이력서",
    role: resumeRole,
    birthLabel: "생년월일",
    summary: "중증장애인 구직자와 기업을 연결하는 루티의 웹·앱과 서버를 개발했습니다. 다이소, KCC 등은 채용 후에도 루티에서 근로자의 출퇴근 기록과 근로일지를 확인합니다. 하이비츠에서는 임직원이 출퇴근을 기록하고 전자결재를 올리는 HiNest를 기획·개발해 운영하고 있습니다. 미술품 경매 서비스 화소에서는 토스페이먼츠로 낙찰 대금을 결제·환불하고 구매 확정 후 판매자에게 정산하는 기능을 구현했습니다.",
    asideIntro: "풀스택 개발자로서 이력서를 읽는 화면부터 열람 권한을 확인하는 서버까지 직접 만들고 싶었습니다.",
    projects: "주요 프로젝트",
    work: "efface 프로젝트 목록",
    continued: "프로젝트 계속",
    links: {
      web: "웹",
      devWeb: "개발 웹",
      apple: "App Store",
      google: "Google Play",
      desktop: "데스크톱 다운로드",
      github: "GitHub",
      shop: "쇼핑몰",
      brandStore: "홈페이지·쇼핑몰",
      clientRepo: "클라이언트 저장소",
      serverRepo: "서버 저장소",
    },
    customers: "사용 기업",
    customersSuffix: "등",
  },
  en: {
    label: "Résumé",
    role: resumeRole,
    birthLabel: "Birth date",
    summary: "I developed the web app, mobile app and backend for Rooti, which connects job seekers with severe disabilities to employers. Companies including Daiso and KCC use Rooti to track attendance and review work logs after hiring. At Hivits, I designed, built and now run HiNest, where colleagues clock in and submit approval requests. For Hwaso, an art auction service, I integrated Toss Payments for payments and refunds on winning bids and built seller payouts for confirmed purchases.",
    asideIntro: "As a full-stack developer, I wanted to build both the page you read and the server that controls access to it.",
    projects: "Selected projects",
    work: "More projects at efface",
    continued: "Projects continued",
    links: {
      web: "Website",
      devWeb: "Dev site",
      apple: "App Store",
      google: "Google Play",
      desktop: "Desktop download",
      github: "GitHub",
      shop: "Storefront",
      brandStore: "Website & shop",
      clientRepo: "Client repo",
      serverRepo: "Server repo",
    },
    customers: "Organizations using Rooti",
    customersSuffix: "and others",
  },
};
