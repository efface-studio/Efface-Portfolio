import type { SkillGroup } from "./portfolio";

export const resumeSkills: SkillGroup[] = [
  { label: "Language", items: ["TypeScript", "Swift", "Python"] },
  { label: "Web", items: ["React", "Next.js", "TanStack Query"] },
  { label: "Mobile", items: ["React Native", "Expo", "UIKit", "SwiftUI"] },
  { label: "Server · Data", items: ["FastAPI", "NestJS", "PostgreSQL", "Prisma"] },
  { label: "Infra", items: ["Docker", "AWS S3", "GitHub Actions"] },
];

export const resumeCopy = {
  ko: {
    label: "이력서",
    role: "풀스택 개발자 · PM",
    headline: "웹과 앱, 그 뒤의 서버까지 개발합니다.",
    summary: "루티의 근무 지원 웹·앱과 서버를 개발했고, 하이비츠의 사내 업무 플랫폼 HiNest는 기획부터 운영까지 맡았습니다. 주간 사용자 400명 이상의 기숙사 외출 앱 GOMS에서는 기획과 iOS 개발·배포를 맡았습니다.",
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
    },
    customers: "사용 기업",
  },
  en: {
    label: "Résumé",
    role: "Full-stack Developer & PM",
    headline: "I build for web and mobile, from UI to API.",
    summary: "I built Rooti’s web, mobile and backend features and designed and ran HiNest for Hivits. I led planning and iOS delivery for GOMS, used by over 400 students weekly.",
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
    },
    customers: "Organizations using Rooti",
  },
};
