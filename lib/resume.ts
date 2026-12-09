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
    summary: "루티에서는 근로자가 배정된 일을 단계별로 따라갈 수 있도록 웹과 앱을 만들고, 근무 기록을 처리하는 서버를 개발했습니다. 하이비츠의 사내 업무 플랫폼 HiNest는 기획부터 운영까지 맡았습니다. 매주 400명 이상이 이용하는 기숙사 외출 앱 GOMS에서는 기획을 이끌고 iOS 앱을 개발해 배포했습니다.",
    asideIntro: "풀스택 개발자로서 이력서를 읽는 화면부터 열람 권한을 확인하는 서버까지 직접 만들고 싶었습니다.",
    projects: "주요 프로젝트",
    work: "efface 프로젝트 목록",
    continued: "프로젝트 계속",
    privatePRs: "PR은 저장소 권한 필요",
    links: {
      web: "웹",
      devWeb: "개발 웹",
      restrictedWeb: "웹 (권한 필요)",
      apple: "App Store",
      google: "Google Play",
      desktop: "데스크톱 다운로드",
      github: "GitHub",
      privateGithub: "GitHub (비공개)",
      shop: "쇼핑몰",
      brandStore: "홈페이지·쇼핑몰",
      clientRepo: "클라이언트 저장소 (비공개)",
      serverRepo: "서버 저장소 (비공개)",
    },
    customers: "사용 기업",
    customersSuffix: "등",
  },
  en: {
    label: "Résumé",
    role: resumeRole,
    birthLabel: "Birth date",
    summary: "At Rooti, I built web and mobile screens that guide employees through assigned tasks, along with the backend that records their work. I took HiNest, Hivits’ internal workplace platform, from planning through day-to-day operation. For GOMS, a dormitory check-out app used by over 400 students each week, I led product planning and built and shipped the iOS app.",
    asideIntro: "As a full-stack developer, I wanted to build both the page you read and the server that controls access to it.",
    projects: "Selected projects",
    work: "More projects at efface",
    continued: "Projects continued",
    privatePRs: "PRs require repository access",
    links: {
      web: "Website",
      devWeb: "Dev site",
      restrictedWeb: "Website (restricted)",
      apple: "App Store",
      google: "Google Play",
      desktop: "Desktop download",
      github: "GitHub",
      privateGithub: "GitHub (private)",
      shop: "Storefront",
      brandStore: "Website & shop",
      clientRepo: "Client repo (private)",
      serverRepo: "Server repo (private)",
    },
    customers: "Organizations using Rooti",
    customersSuffix: "and others",
  },
};
