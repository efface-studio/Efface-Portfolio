import type { Lang } from "./ui";
import type { resumeCopy } from "./resume";

const repositories = {
  rootiWeb: "hivits/Rooti-V2-Client",
  rootiMobile: "hivits/Rooti-V2-Mobile",
  rootiServer: "hivits/Rooti-V2-Server",
  rootiAdmin: "hivits/Rooti-V2-Admin",
  hwaso: "efface-studio/hwaso",
  hinest: "efface-studio/HiNest",
  goms: "team-haribo/GOMS-iOS-V2",
  twoPick: "efface-studio/2Pick",
  luckWeb: "efface-studio/Luckgluck-Client",
  luckServer: "efface-studio/Luckgluck-Server",
  amoriginWeb: "hivits/AmoriginLab-Client",
  amoriginServer: "hivits/AmoriginLab-Server",
  sjycWeb: "efface-studio/SJYC-Client",
  sjycMobile: "efface-studio/SJYC-Mobile",
  sjycServer: "efface-studio/SJYC-Server",
};

function pr(key: keyof typeof repositories, number: number) {
  return { repository: repositories[key], number };
}

type ProjectIntro = {
  name: string;
  service: string;
  role: string;
  overview: string;
};

export type ResumeProject = Record<Lang, ProjectIntro> & {
  year: string;
  stack: string;
  links: { kind: keyof typeof resumeCopy.ko.links; url: string }[];
  customers?: string[];
  features: (Record<Lang, string> & { prs: ReturnType<typeof pr>[] })[];
};

const projects = {
  rooti: {
    year: "2026",
    stack: "TypeScript · React · React Native · Expo · TanStack Query · FastAPI · SQLAlchemy · PostgreSQL · Redis · FCM",
    links: [
      { kind: "web", url: "https://v2.rooti.work/" },
      { kind: "apple", url: "https://apps.apple.com/kr/app/id6812195678" },
      { kind: "google", url: "https://play.google.com/store/apps/details?id=com.hivits.rooti" },
    ],
    customers: [
      "다이소", "KCC", "종근당", "건국대학교병원", "한국정보기술단", "SGA솔루션", "모에즈 코리아", "유즈플레이스",
      "연세올바른재활의학과의원", "비트플래닛", "KPR", "포윈", "산동튼튼정형외과의원", "청주바른기준치과",
    ],
    ko: {
      name: "Rooti V2",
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
        en: "Built a shift checklist editor and guided tasks and breaks on web and mobile.",
        prs: [pr("rootiWeb", 474), pr("rootiMobile", 348)],
      },
      {
        ko: "Spring Boot 서버의 API 47개를 FastAPI로 이관해 기존 웹·앱과의 호환성을 유지",
        en: "Migrated 47 endpoints from Spring Boot to FastAPI, preserving the existing API contract.",
        prs: [pr("rootiServer", 16)],
      },
      {
        ko: "퇴근 기록이 없는 근무는 서버에서 예정 종료 시각에 맞춰 마감하고 진행 중인 업무·휴식 기록도 함께 종료",
        en: "Added automatic clock-out to close unfinished tasks and breaks at the end of a shift.",
        prs: [pr("rootiServer", 539)],
      },
      {
        ko: "보호자가 앱에서 근로자를 바꿔가며 일지를 확인하고, 다시 접속하면 마지막에 본 근로자를 표시",
        en: "Let caregivers switch between workers’ journals and resume with the last worker they viewed.",
        prs: [pr("rootiMobile", 89)],
      },
      {
        ko: "근로자 앱 버튼에 스크린 리더용 이름을 붙이고 터치 영역을 44pt로 확대",
        en: "Labeled controls for screen readers and expanded key touch targets to 44 pt.",
        prs: [pr("rootiMobile", 87)],
      },
      {
        ko: "iOS에서 음성 답변을 녹음하는 동안 안내 영상 재생을 멈춰 무음으로 기록되는 문제 해결",
        en: "Paused the guide video during voice responses on iOS to prevent silent recordings.",
        prs: [pr("rootiMobile", 280)],
      },
    ],
  },
  rootiAdmin: {
    year: "2026",
    stack: "React · React Native · Expo · TanStack Query · React Hook Form · Zod · FastAPI · PostgreSQL · WeasyPrint",
    links: [
      { kind: "web", url: "https://rooti.work/" },
      { kind: "devWeb", url: "https://dev.rooti.work/" },
    ],
    ko: {
      name: "Rooti V2 관리자",
      service: "기업 담당자용 근로 관리 서비스",
      role: "웹·앱·서버 개발",
      overview: "기업 담당자가 근무 현황을 확인하고 휴가 신청과 근로일지를 처리하는 서비스입니다.",
    },
    en: {
      name: "Rooti V2 Admin",
      service: "Workforce management for employers",
      role: "Web, mobile & backend",
      overview: "Company managers track attendance, approve leave and review work journals.",
    },
    features: [
      {
        ko: "관리자 웹에 기업별 근로자 검색과 지각·근무 상태 필터를 추가하고, 앱에서도 담당 권한에 따라 근무 조회·휴가 승인 기능 제공",
        en: "Built web attendance filters and role-based mobile shift tracking and leave approvals.",
        prs: [pr("rootiWeb", 554), pr("rootiAdmin", 2)],
      },
      {
        ko: "회사별 근로일지 PDF 양식을 미리 보고 변경하는 앱 화면과 선택한 양식으로 일지를 생성하는 서버 API 구현",
        en: "Built a mobile PDF preview and API for selecting company journal templates.",
        prs: [pr("rootiAdmin", 57), pr("rootiServer", 603)],
      },
      {
        ko: "관리자가 페트병 수거 기기 한 대에 근로자 여러 명을 검색해 함께 배정하는 기능 개발",
        en: "Let managers find and assign multiple workers to one bottle collection kiosk.",
        prs: [pr("rootiWeb", 590)],
      },
      {
        ko: "근로일지를 일·주·월 단위로 자동 발송하고 여러 서버가 같은 메일을 중복 발송하지 않도록 처리",
        en: "Scheduled daily, weekly and monthly work journals and prevented duplicate emails across workers.",
        prs: [pr("rootiServer", 265)],
      },
    ],
  },
  sjyc: {
    year: "2026",
    stack: "TypeScript · Next.js · React Native · Expo · Expo Camera · TanStack Query · NestJS · Prisma · PostgreSQL",
    links: [
      { kind: "web", url: "https://sjyc.efface.dev/" },
      { kind: "clientRepo", url: `https://github.com/${repositories.sjycWeb}` },
      { kind: "mobileRepo", url: `https://github.com/${repositories.sjycMobile}` },
      { kind: "serverRepo", url: `https://github.com/${repositories.sjycServer}` },
    ],
    ko: {
      name: "중구청소년센터",
      service: "통합 관리 서비스",
      role: "웹·앱·서버 개발",
      overview: "청소년이 웹과 iOS·Android 앱에서 센터 일정을 살펴보고 프로그램이나 동아리에 참여할 수 있는 서비스입니다.",
    },
    en: {
      name: "Jung-gu Youth Center",
      service: "Integrated management platform",
      role: "Web, mobile & backend",
      overview: "Young people can browse the center’s calendar, apply for programs, reserve rooms and join clubs on the web, iOS and Android.",
    },
    features: [
      {
        ko: "월간 달력에서 프로그램을 찾아 신청하는 화면을 만들고, 동시 신청 시 정원 초과와 중복 접수를 막는 API 구현",
        en: "Built a program calendar and application flow. The API prevents duplicate applications and overbooking when members apply at the same time.",
        prs: [pr("sjycWeb", 24), pr("sjycServer", 8)],
      },
      {
        ko: "공간별로 예약 가능한 날짜와 시간대를 표시하고, 같은 공간에 시간이 겹치는 예약이 들어오면 서버에서 차단",
        en: "Displayed available time slots for each room and blocked overlapping reservations on the server.",
        prs: [pr("sjycWeb", 25), pr("sjycServer", 10)],
      },
      {
        ko: "앱에서 내 동아리를 전환해 소식과 회원 명단을 보고, 모집 중인 동아리를 찾아 가입을 신청하는 화면 개발",
        en: "Built a club switcher for members to read updates and view rosters, plus a directory where they can find and apply to other clubs.",
        prs: [pr("sjycMobile", 122)],
      },
      {
        ko: "앱으로 현장 QR을 스캔하면 서버가 회원 자격과 출석 장소까지의 거리를 확인해 동아리 출석을 기록하도록 구현",
        en: "Added QR check-in for club meetings. The server checks membership and distance from the meeting location before recording attendance.",
        prs: [pr("sjycMobile", 124), pr("sjycServer", 56)],
      },
      {
        ko: "앱 홈에서 회원 권한에 맞는 메뉴와 센터 자료를 함께 찾을 수 있는 통합검색 구현",
        en: "Built a single search on the app home screen for menus and center records available to each member.",
        prs: [pr("sjycMobile", 174)],
      },
    ],
  },
  sjycAdmin: {
    year: "2026",
    stack: "TypeScript · Next.js · React Native · Expo Router · TanStack Query · NestJS · Prisma · PostgreSQL · Redis",
    links: [
      { kind: "web", url: "https://sjyc.efface.dev/admin" },
      { kind: "clientRepo", url: `https://github.com/${repositories.sjycWeb}/tree/main/src/app/admin` },
      { kind: "mobileRepo", url: `https://github.com/${repositories.sjycMobile}` },
      { kind: "serverRepo", url: `https://github.com/${repositories.sjycServer}` },
    ],
    ko: {
      name: "중구청소년센터 관리자",
      service: "통합 관리 서비스",
      role: "웹·앱·서버 개발",
      overview: "센터 직원과 동아리 담당자가 웹과 iOS·Android 앱에서 신청을 심사하고 회원과 출석부를 관리합니다.",
    },
    en: {
      name: "Jung-gu Youth Center Admin",
      service: "Integrated management platform",
      role: "Web, mobile & backend",
      overview: "Center staff and club managers review applications, manage rosters and take attendance on the web, iOS and Android.",
    },
    features: [
      {
        ko: "관리자가 프로그램 신청과 공간 예약을 승인하거나 사유를 적어 반려할 수 있도록 처리 화면과 API 개발",
        en: "Built the review screens and API for approving program applications and room bookings or returning them with a reason.",
        prs: [pr("sjycMobile", 31), pr("sjycServer", 20)],
      },
      {
        ko: "동아리별 담당자를 지정하고, 담당자가 맡은 동아리의 가입 심사·회원 명단·공지에만 접근하도록 웹과 앱에 권한 적용",
        en: "Added club manager assignments and scoped access on web and mobile so managers can review applications, edit rosters and post news for their own clubs.",
        prs: [pr("sjycWeb", 50), pr("sjycMobile", 44)],
      },
      {
        ko: "회차별 출석부에서 출석·지각·결석·공결을 기록하고 회원별 누적 출석률을 확인하는 기능 구현",
        en: "Built session rosters for present, late, absent and excused marks, with attendance rates for each member.",
        prs: [pr("sjycMobile", 42), pr("sjycServer", 22)],
      },
      {
        ko: "신청자가 프로그램 요청 사항이나 동아리 가입 동기를 수정하면 이전 내용을 보관하고 관리자 화면에서 변경 이력을 조회하도록 구현",
        en: "Preserved earlier versions of program requests and club applications so reviewers can see what an applicant changed.",
        prs: [pr("sjycWeb", 146), pr("sjycServer", 80)],
      },
      {
        ko: "관리자 앱에서 업데이트 배포 대상과 시각을 지정하고 차수별로 이전 버전으로 되돌리는 기능 개발",
        en: "Built controls to schedule app updates for selected groups and roll back individual releases.",
        prs: [pr("sjycMobile", 176), pr("sjycServer", 82)],
      },
      {
        ko: "사용자·관리자 앱의 이메일·휴대전화 인증 정책을 따로 설정하고 변경 이력을 기록",
        en: "Separated email and phone verification policies for the member and admin apps and logged policy changes.",
        prs: [pr("sjycServer", 84)],
      },
    ],
  },
  hiNest: {
    year: "2026",
    stack: "TypeScript · React · Vite · Capacitor · Electron · Express · Prisma · PostgreSQL · Server-Sent Events · AWS S3",
    links: [
      { kind: "web", url: "https://nest.hi-vits.com/" },
      { kind: "apple", url: "https://apps.apple.com/kr/app/id6775715605" },
      { kind: "desktop", url: "https://nest.hi-vits.com/download" },
      { kind: "github", url: "https://github.com/efface-studio/HiNest" },
    ],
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
        en: "Built document and approval screens, data models, search and live notifications.",
        prs: [pr("hinest", 3), pr("hinest", 4)],
      },
      {
        ko: "추가근무 내역으로 신청자·담당자 서명란이 있는 PDF 신청서를 생성해 근태 화면에서 내려받도록 구현",
        en: "Generated PDF overtime requests with signature fields from attendance records.",
        prs: [pr("hinest", 1090)],
      },
      {
        ko: "미발송 급여명세서를 한꺼번에 이메일로 보내고, 실패한 건만 골라 다시 보내는 기능 개발",
        en: "Added batch email delivery for unsent payslips and retries for failed deliveries.",
        prs: [pr("hinest", 189)],
      },
      {
        ko: "백그라운드 탭의 주기적 서버 요청을 중단하고 CloudWatch 로그의 보관 기간을 자동 설정",
        en: "Stopped polling in background tabs and automated CloudWatch log retention.",
        prs: [pr("hinest", 138)],
      },
      {
        ko: "AWS Fargate의 자원 사용률을 집계하고, 용량 변경 후 상태 점검에 실패하면 이전 배포로 자동 복구",
        en: "Measured Fargate utilization and automatically rolled back task size changes that failed health checks.",
        prs: [pr("hinest", 139)],
      },
    ],
  },
  hwaso: {
    year: "2026",
    stack: "Next.js · React Native · Expo · Toss Payments · NestJS · Socket.IO · Zod · Prisma · PostgreSQL · Redis · AWS S3",
    links: [
      { kind: "web", url: "https://hwaso.efface.dev/" },
      { kind: "github", url: "https://github.com/efface-studio/hwaso" },
    ],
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
        prs: [pr("hwaso", 17), pr("hwaso", 53)],
      },
      {
        ko: "토스페이먼츠 결제 승인·환불을 연동하고 배송부터 구매 확정 후 판매자 정산까지 처리하는 주문 API 개발",
        en: "Integrated Toss Payments for charges and refunds. Built shipping and seller settlement APIs.",
        prs: [pr("hwaso", 27)],
      },
      {
        ko: "판매자가 채팅에서 거래 상태를 바꾸고 구매자와 결제·배송·환불 이력을 함께 확인하도록 구현",
        en: "Added trade status updates and an order history to buyer–seller chats.",
        prs: [pr("hwaso", 123)],
      },
      {
        ko: "판매자가 작품 사진을 올리고 시작가·호가·자동 연장을 설정해 경매를 예약하는 화면 개발",
        en: "Built the seller flow for uploading artwork and scheduling auctions with a starting price, bid increment and auto-extension.",
        prs: [pr("hwaso", 19)],
      },
      {
        ko: "상위 입찰·마감 임박·낙찰 이벤트를 알림함에 기록하고 사용자 설정에 따라 웹·앱 푸시 발송",
        en: "Delivered outbid, closing and auction result notifications to the inbox and sent web or mobile push alerts according to user preferences.",
        prs: [pr("hwaso", 31)],
      },
    ],
  },
  amoriginLab: {
    year: "2026",
    stack: "React · TypeScript · Toss Payments · Vite · Tailwind CSS · Python · FastAPI · SQLAlchemy · SQLite · Pydantic",
    links: [
      { kind: "brandStore", url: "https://amoriginlab.com/" },
      { kind: "clientRepo", url: `https://github.com/${repositories.amoriginWeb}` },
      { kind: "serverRepo", url: `https://github.com/${repositories.amoriginServer}` },
    ],
    ko: {
      name: "주식회사 아모리진랩 (AmoriginLab)",
      service: "공식 홈페이지·쇼핑몰",
      role: "웹·서버 개발",
      overview: "수면과 스트레스를 연구하는 아모리진랩의 연구 자료를 살펴보고 웰니스 제품을 구매하는 사이트입니다.",
    },
    en: {
      name: "AmoriginLab",
      service: "Company website and online store",
      role: "Web & backend",
      overview: "Visitors can explore the company’s sleep and stress research and shop for wellness products.",
    },
    features: [
      {
        ko: "운영자가 3개 언어의 홈 문구와 섹션 순서를 편집하고 PC·모바일 화면을 미리 보는 기능 개발",
        en: "Built a three-language homepage editor with desktop and mobile previews.",
        prs: [pr("amoriginWeb", 54), pr("amoriginServer", 35)],
      },
      {
        ko: "회원 쿠폰함과 주문서를 연결하고 결제 실패·만료 시 예약된 쿠폰을 복구하도록 구현",
        en: "Applied coupons at checkout and restored them if payment failed or expired.",
        prs: [pr("amoriginWeb", 38), pr("amoriginServer", 28)],
      },
      {
        ko: "상품별 반품·교환 신청과 부분 환불을 연동하고 중복 요청에도 재고를 한 번만 복원하도록 구현",
        en: "Handled item returns, exchanges and partial refunds without restocking twice.",
        prs: [pr("amoriginWeb", 44), pr("amoriginServer", 30)],
      },
      {
        ko: "결제 대기가 만료되면 주문의 승인 상태를 다시 확인하고 재고 예약을 해제하는 작업 구현",
        en: "Released expired stock reservations after rechecking payment and order status.",
        prs: [pr("amoriginServer", 19)],
      },
    ],
  },
  twoPick: {
    year: "2026",
    stack: "TypeScript · React · Toss Securities API · Lightweight Charts · Vite · Fastify · Drizzle ORM · PostgreSQL · Redis",
    links: [
      { kind: "web", url: "https://2pick.efface.dev/" },
      { kind: "github", url: "https://github.com/efface-studio/2Pick" },
    ],
    ko: {
      name: "2Pick",
      service: "토스증권 API 기반 주식 자동화 서비스",
      role: "웹·서버 개발",
      overview: "연결한 계좌의 보유 종목과 실시간 시세를 확인하고 주문하는 웹 앱입니다.",
    },
    en: {
      name: "2Pick",
      service: "Stock trading automation with the Toss Securities API",
      role: "Web & backend",
      overview: "A web app for tracking holdings, viewing live quotes and placing orders through the Toss Securities API.",
    },
    features: [
      {
        ko: "종목별 시세·차트와 투자자별 매매동향을 한 화면에서 조회하도록 화면과 API 구현",
        en: "Built the market dashboard and API for live quotes, charts and trading activity by investor group.",
        prs: [pr("twoPick", 79)],
      },
      {
        ko: "회원별로 증권 계좌를 연결하고 주문 처리·거래 내역 대조·알림을 계좌별로 분리",
        en: "Connected brokerage accounts per member and isolated order processing, reconciliation and notifications by account.",
        prs: [pr("twoPick", 108)],
      },
      {
        ko: "전략별 예산과 손실 한도를 적용하고 AI 전략을 모의 체결과 실주문으로 나누어 실행하는 자동매매 기능 개발",
        en: "Built paper and live execution for AI trading strategies, with per-strategy budgets and loss limits.",
        prs: [pr("twoPick", 90)],
      },
      {
        ko: "목표가·손절가를 함께 지정하거나 매수 체결 후 매도하도록 토스증권 조건주문 API를 웹 주문 화면에 연동",
        en: "Integrated conditional orders for paired profit and stop-loss targets, or a sell order triggered by a buy.",
        prs: [pr("twoPick", 28)],
      },
      {
        ko: "자동주문 오류가 반복되면 실행을 중단하고, 전체·사용자·규칙 단위로 주문을 차단하는 안전장치 구현",
        en: "Stopped automated orders after repeated errors and added global, per-user and per-rule kill switches.",
        prs: [pr("twoPick", 29)],
      },
    ],
  },
  luckgluck: {
    year: "2026",
    stack: "TypeScript · React · Next.js · TanStack Query · NestJS · Prisma · PostgreSQL · sharp · AWS S3 · Kakao AlimTalk",
    links: [{ kind: "shop", url: "https://luckgluck.efface.dev/" }],
    ko: {
      name: "Luckgluck",
      service: "말랑이·키링 브랜드 자사몰",
      role: "웹·서버 개발",
      overview: "고객이 상품 옵션을 골라 주문하는 모바일 중심 쇼핑몰과 상품·주문을 관리하는 운영 화면입니다.",
    },
    en: {
      name: "Luckgluck",
      service: "Online store for squishy toys and keyrings",
      role: "Web & backend",
      overview: "A mobile-first shop with product options, checkout and an admin site for catalog and orders.",
    },
    features: [
      {
        ko: "장바구니 API에 옵션별 재고를 담고, 고객이 남은 수량 안에서만 상품을 담도록 구현",
        en: "Used per-variant stock from the cart API to cap order quantities.",
        prs: [pr("luckWeb", 213), pr("luckServer", 174)],
      },
      {
        ko: "업로드한 상품 사진에서 두 크기의 썸네일을 만들고 상품 카드가 화면 크기에 맞는 이미지를 불러오도록 개선",
        en: "Generated two thumbnail sizes on upload for responsive product cards.",
        prs: [pr("luckServer", 196), pr("luckWeb", 238)],
      },
      {
        ko: "고객이 주문한 상품과 수량을 골라 반품·교환을 직접 신청하고 처리 상태를 확인하는 화면과 API 개발",
        en: "Built item-level return and exchange requests with status tracking in the UI and API.",
        prs: [pr("luckWeb", 138), pr("luckServer", 113)],
      },
      {
        ko: "주문·입금·배송 상황은 고객에게, 새 주문 접수는 운영자에게 카카오 알림톡으로 발송하도록 연동",
        en: "Integrated Kakao AlimTalk for customer order, payment and shipping updates and new-order alerts for staff.",
        prs: [pr("luckServer", 190)],
      },
      {
        ko: "입금 기한이 지난 주문을 자동 취소하고 결제 상태를 재확인한 뒤 재고·쿠폰·적립금을 복구",
        en: "Rechecked unpaid orders after their deadline, then cancelled them and restored stock, coupons and points.",
        prs: [pr("luckServer", 142)],
      },
    ],
  },
  goms: {
    year: "2024",
    stack: "Swift · UIKit · RxSwift · SnapKit · Moya · Kingfisher · Keychain · QRCode · Tuist · Firebase Cloud Messaging",
    links: [
      { kind: "web", url: "https://team-haribo.vercel.app/" },
      { kind: "apple", url: "https://apps.apple.com/kr/app/goms/id6502936560" },
      { kind: "google", url: "https://play.google.com/store/apps/details?id=com.goms.goms_android_v2" },
      { kind: "github", url: "https://github.com/team-haribo/GOMS-iOS-V2" },
    ],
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
        prs: [pr("goms", 194), pr("goms", 275)],
      },
      {
        ko: "앱 알림을 서버 발송 FCM 푸시로 전환하고, v1.0.0부터 v1.5.0까지 App Store 배포 담당",
        en: "Switched local alerts to server-sent push notifications and shipped App Store releases v1.0.0–v1.5.0.",
        prs: [pr("goms", 285)],
      },
      {
        ko: "휴대폰 카메라로 QR을 읽을 수 없는 학생을 위해 학생회가 외출을 직접 등록하는 관리자 기능 개발",
        en: "Built a manual check-out option for the student council when a student’s phone could not scan the QR code.",
        prs: [pr("goms", 291)],
      },
    ],
  },
} satisfies Record<string, ResumeProject>;

type ProjectWithEditions = ResumeProject & { admin?: ResumeProject };

export const projectPages: ProjectWithEditions[][] = [
  [{ ...projects.rooti, admin: projects.rootiAdmin }],
  [{ ...projects.sjyc, admin: projects.sjycAdmin }],
  [projects.hiNest, projects.hwaso, projects.amoriginLab],
  [projects.twoPick, projects.luckgluck, projects.goms],
];
