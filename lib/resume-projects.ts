import type { Lang } from "./ui";

type ProjectIntro = {
  name: string;
  service: string;
  role: string;
  overview: string;
};

type ResumeProject = Record<Lang, ProjectIntro> & {
  year: string;
  stack: string;
  website?: string;
  customers?: string[];
} & (
  | { repository: string; features: (Record<Lang, string> & { prs: number[] })[] }
  | { repository?: never; features: (Record<Lang, string> & { prs?: never })[] }
);

export const resumeProjects: ResumeProject[] = [
  {
    year: "2026",
    stack: "React · React Native · FastAPI · PostgreSQL",
    website: "https://v2.rooti.work/",
    customers: [
      "SGA솔루션", "연세올바른재활의학과의원", "KCC", "비트플래닛", "KISCA", "건국대학교병원",
      "moez", "유즈플레이스", "KPR", "종근당", "다이소",
    ],
    ko: {
      name: "루티 V2",
      service: "중증장애인 근로자를 위한 근무 지원 서비스",
      role: "웹·앱·서버 개발",
      overview: "근로자는 배정된 업무를 단계별로 수행하고, 보호자는 근로일지에서 진행 상황을 확인합니다.",
    },
    en: {
      name: "Rooti V2",
      service: "Work support for people with severe disabilities",
      role: "Web, mobile & backend",
      overview: "Employees follow their assigned tasks step by step. Caregivers can review their work journals.",
    },
    features: [
      {
        ko: "웹에서 근무 공정과 확인 항목을 편집하고, 근로자 웹·앱에서 순서에 따라 안내·응답·휴식을 진행하는 기능 개발",
        en: "Built a web editor for shift steps and checklists, plus guided tasks and breaks on web and mobile.",
      },
      {
        ko: "Spring Boot 서버의 API 47개를 FastAPI로 이관해 기존 웹·앱과의 호환성을 유지",
        en: "Migrated 47 endpoints from Spring Boot to FastAPI, preserving the existing API contract.",
      },
      {
        ko: "퇴근 기록이 없는 근무는 서버에서 예정 종료 시각에 맞춰 마감하고 진행 중인 업무·휴식 기록도 함께 종료",
        en: "Added automatic clock-out to close unfinished tasks and breaks at the end of a shift.",
      },
    ],
  },
  {
    year: "2026",
    stack: "React · React Native · Expo · FastAPI",
    website: "https://dev.rooti.work/",
    ko: {
      name: "루티 관리자 V2",
      service: "기업 담당자용 근로 관리 서비스",
      role: "웹·앱·서버 개발",
      overview: "기업 담당자가 근무 현황을 확인하고 휴가 신청과 근로일지를 처리하는 서비스입니다.",
    },
    en: {
      name: "Rooti Admin V2",
      service: "Workforce management for employers",
      role: "Web, mobile & backend",
      overview: "Company managers track attendance, approve leave and review work journals.",
    },
    features: [
      {
        ko: "관리자 웹에 기업별 근로자 검색과 지각·근무 상태 필터를 추가하고, 앱에서도 담당 권한에 따라 근무 조회·휴가 승인 기능 제공",
        en: "Built cross-company attendance filters on the web and role-based shift monitoring and leave approvals on mobile.",
      },
      {
        ko: "회사별 근로일지 PDF 양식을 미리 보고 변경하는 앱 화면과 선택한 양식으로 일지를 생성하는 서버 API 구현",
        en: "Built mobile previews and a server API for selecting each company’s work journal PDF template.",
      },
    ],
  },
  {
    year: "2026",
    stack: "Next.js · React Native · NestJS · PostgreSQL · Socket.IO",
    repository: "https://github.com/efface-studio/hwaso",
    ko: {
      name: "화소(畫所)",
      service: "미술품·골동품 실시간 경매",
      role: "웹·앱·서버 개발",
      overview: "작품에 실시간으로 입찰하고, 낙찰받은 작품의 결제와 배송까지 진행하는 장터입니다.",
    },
    en: {
      name: "Hwaso (畫所)",
      service: "Live art and antiques auctions",
      role: "Web, mobile & backend",
      overview: "Collectors bid on works in real time and pay for delivery when they win.",
    },
    features: [
      {
        ko: "동시 입찰을 서버에서 순서대로 처리하고, 웹·앱에 현재가와 마감 시각을 동기화해 재접속 시 최신 입찰 상태를 복원",
        en: "Serialized concurrent bids and synced live prices and closing times on web and mobile, even after reconnecting.",
        prs: [17, 53],
      },
      {
        ko: "토스페이먼츠 결제 승인·환불을 연동하고 배송부터 구매 확정 후 판매자 정산까지 처리하는 주문 API 개발",
        en: "Integrated Toss Payments for charges and refunds. Built shipping and seller settlement APIs.",
        prs: [27],
      },
    ],
  },
  {
    year: "2026",
    stack: "React · TypeScript · Express · Prisma",
    repository: "https://github.com/efface-studio/HiNest",
    ko: {
      name: "HiNest",
      service: "하이비츠 사내 업무 플랫폼",
      role: "단독 기획·디자인·개발·운영",
      overview: "공지, 일정, 근태 기록과 전자결재를 한곳에서 처리하는 사내 서비스입니다.",
    },
    en: {
      name: "HiNest",
      service: "Internal workplace platform for Hivits",
      role: "Solo designer, developer & operator",
      overview: "One workspace for company announcements, calendars, attendance records and approvals.",
    },
    features: [
      {
        ko: "전자결재·문서 관리 화면과 데이터 모델을 설계하고 문서 검색 API와 실시간 알림 기능 구현",
        en: "Built approval and document screens, data models, search APIs and real-time notifications.",
        prs: [3, 4],
      },
      {
        ko: "추가근무 내역으로 신청자·담당자 서명란이 있는 PDF 신청서를 생성해 근태 화면에서 내려받도록 구현",
        en: "Generated PDF overtime requests with signature fields from attendance records.",
        prs: [1090],
      },
    ],
  },
  {
    year: "2024",
    stack: "Swift · UIKit · Tuist · Firebase Cloud Messaging",
    repository: "https://github.com/team-haribo/GOMS-iOS-V2",
    ko: {
      name: "GOMS",
      service: "기숙사 외출 관리 앱",
      role: "PM/PO · iOS 개발",
      overview: "광주소프트웨어마이스터고 학생회의 수기 외출·복귀 기록을 QR 스캔으로 바꿨습니다.",
    },
    en: {
      name: "GOMS",
      service: "Dormitory check-out app",
      role: "Product manager & iOS developer",
      overview: "QR scans replaced the handwritten check-out and return log at Gwangju Software Meister High School.",
    },
    features: [
      {
        ko: "QR 코드와 스캐너를 바로 여는 기능을 추가하고, 카메라가 같은 코드를 연속으로 읽어도 한 번만 기록하도록 수정",
        en: "Added shortcuts to the QR pass and scanner, and blocked duplicate scans.",
        prs: [194, 275],
      },
      {
        ko: "앱 알림을 서버 발송 FCM 푸시로 전환하고, v1.0.0부터 v1.5.0까지 App Store 배포 담당",
        en: "Switched local alerts to server-sent push notifications and shipped App Store releases v1.0.0–v1.5.0.",
        prs: [285],
      },
    ],
  },
];
