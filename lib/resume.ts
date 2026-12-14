import type { SkillGroup } from "./portfolio";

export const resumeCareer = [
  {
    domain: "efface.dev",
    ko: { mark: "㈜", name: "efface", role: "Founder · CTO", period: "2026 — 운영 중" },
    en: { name: "efface Inc.", role: "Founder · CTO", period: "2026 — Present" },
  },
  {
    domain: "hi-vits.com",
    ko: { mark: "㈜", name: "하이비츠", role: "Software Engineer", period: "2026.03 — 재직 중" },
    en: { name: "Hivits Inc.", role: "Software Engineer", period: "2026.03 — Present" },
  },
  {
    domain: "aliverush.com",
    ko: { mark: "㈜", name: "얼라이브러쉬", role: "어플리케이션 · 서비스 기획 (PM)", period: "2025.11 — 2026.01" },
    en: { name: "Aliverush Inc.", role: "Application & Service Planning (PM)", period: "2025.11 — 2026.01" },
  },
  {
    domain: "uslash.org",
    ko: { mark: "㈔", name: "USLASH", role: "공동 설립 · 운영", period: "2024.08 — 2025.06" },
    en: { name: "USLASH", role: "Co-founder · Operator", period: "2024.08 — 2025.06" },
  },
  {
    domain: "hellogsm.kr",
    ko: { name: "광주소프트웨어마이스터고", role: "iOS Developer · PM", period: "2023.03 — 2026.01" },
    en: { name: "Gwangju Software Meister High School", role: "iOS Developer · PM", period: "2023.03 — 2026.01" },
  },
];

export const resumeSkills: SkillGroup[] = [
  { label: "Language", items: ["TypeScript", "JavaScript", "Swift", "Python", "Java", "Kotlin", "C", "C++", "SQL"] },
  { label: "Web", items: ["React", "Next.js", "TanStack Query", "Zustand", "Tailwind CSS", "Vite"] },
  { label: "Mobile", items: ["React Native", "Expo", "Capacitor", "Firebase (FCM)", "UIKit", "SwiftUI", "Swift Concurrency", "RxSwift", "Tuist"] },
  { label: "Server", items: ["Node.js", "NestJS", "Express", "Fastify", "FastAPI", "Spring Boot", "Socket.IO"] },
  { label: "Data", items: ["PostgreSQL", "SQLite", "Redis", "Prisma", "Drizzle"] },
  { label: "Infra · AWS", items: ["S3", "ECS (Fargate)", "ECR", "RDS", "VPC", "IAM", "CloudWatch", "SES"] },
  { label: "Tools · AI", items: ["Git", "GitHub Actions", "Docker", "Vercel", "ChatGPT", "Claude"] },
];

const resumeRole = "Full Stack · Product Manager";

export const militaryServiceLinks = [
  {
    href: "https://www.mma.go.kr/boardFileDown.do?gesipan_id=2&gsgeul_no=1522359&ilryeon_no=1#page=3",
    ko: "병무청 고시 표 2 (PDF 3쪽)",
    en: "MMA notice, Table 2 (PDF, p. 3)",
  },
  {
    href: "https://www.mss.go.kr/common/board/Download.do?bcIdx=1069198&cbIdx=310&streFileNm=7e13e691-e346-4ad9-99cf-0b17692b5bfe.pdf#page=2",
    ko: "중소기업 배정 순위 (PDF 2쪽)",
    en: "Small business priorities (PDF, p. 2)",
  },
  {
    href: "https://www.motir.go.kr/attach/down/c26df36c4f964b1523b31be51e734922/d8aa6789239a58cbb2360c94af3e6946/007d741c7b5aa2f9ec3e7211ce70c950#page=2",
    ko: "중견기업 배정 순위 (PDF 2쪽)",
    en: "Mid-sized business priorities (PDF, p. 2)",
  },
];

export const resumeCopy = {
  ko: {
    label: "이력서",
    footer: "서지완 (Jiwan SEO) — 이력서",
    role: resumeRole,
    birthLabel: "생년월일",
    militaryServiceDetail: "2026년 1월 광주소프트웨어마이스터고를 졸업해 2027년 현역 산업기능요원 배정 1순위의 학력 요건을 충족합니다.",
    summary: "중증장애인 구직자와 기업을 연결하는 Rooti의 웹·앱과 서버를 개발했습니다. 다이소, KCC 등은 채용 후에도 Rooti에서 근로자의 출퇴근 기록과 근로일지를 확인합니다. 하이비츠의 사내 근태·전자결재 플랫폼 HiNest를 기획·개발했고, AWS 배포와 인프라 운영도 직접 맡고 있습니다. 미술품 경매 서비스 화소에서는 낙찰자가 대금을 결제하는 흐름을 설계하고 Toss Payments를 연동했습니다.",
    asideIntro: "풀스택 개발자로서 이력서를 읽는 화면부터 열람 권한을 확인하는 서버까지 직접 만들고 싶었습니다.",
    projects: "주요 프로젝트",
    continued: "프로젝트 계속",
    userEdition: "사용자용",
    adminEdition: "관리자용",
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
      mobileRepo: "모바일 저장소",
      serverRepo: "서버 저장소",
    },
    customers: "사용 기업",
    customersSuffix: "등",
  },
  en: {
    label: "Résumé",
    footer: "Jiwan SEO — Résumé",
    role: resumeRole,
    birthLabel: "Birth date",
    militaryServiceDetail: "I graduated from Gwangju Software Meister High School in January 2026 and meet the education requirement for first-priority allocation under the 2027 active-duty quota.",
    summary: "I developed the web app, mobile app and backend for Rooti, which connects job seekers with severe disabilities to employers. Companies including Daiso and KCC use Rooti to track attendance and review work logs after hiring. At Hivits, I designed and built HiNest for staff attendance and approvals. I manage its AWS deployments and infrastructure. For Hwaso, an art auction service, I designed the checkout flow for winning bidders and integrated Toss Payments.",
    asideIntro: "As a full-stack developer, I wanted to build both the page you read and the server that controls access to it.",
    projects: "Selected projects",
    continued: "Projects continued",
    userEdition: "User service",
    adminEdition: "Admin service",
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
      mobileRepo: "Mobile repo",
      serverRepo: "Server repo",
    },
    customers: "Organizations using Rooti",
    customersSuffix: "and others",
  },
};
