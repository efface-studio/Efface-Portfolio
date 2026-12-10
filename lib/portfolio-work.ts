import type { Lang } from "./ui";

type Work = {
  id: string;
  name: string;
  platform: string;
  description: Record<Lang, string>;
  image?: boolean;
  url: string;
};

export const studioWork: Work[] = [
  { id: "rooti", name: "Rooti V2", platform: "Web · iOS · Android", description: { ko: "중증장애인의 업무를 지원하는 AI 서비스", en: "AI tools that support people with severe disabilities at work" }, image: true, url: "https://v2.rooti.work/" },
  { id: "rooti-admin", name: "Rooti Admin V2", platform: "iOS · Android", description: { ko: "기업 관리자와 담당자를 위한 Rooti 운영 도구", en: "Rooti’s companion tools for company managers and administrators" }, image: true, url: "https://dev.rooti.work/" },
  { id: "2pick", name: "2Pick", platform: "Web · Server", description: { ko: "토스증권 Open API를 활용한 주식 거래·분석 도구", en: "Stock trading and analysis built around the Toss Securities Open API" }, image: true, url: "https://efface.dev/" },
  { id: "cheezefilm", name: "CheezeFilm", platform: "Web", description: { ko: "웹드라마 스튜디오의 팬 사이트, 오디션 접수 및 운영 도구", en: "A fan site, audition intake, and operations panel for a web-drama studio" }, image: true, url: "https://cheeze.efface.dev/" },
  { id: "luckgluck", name: "Luckgluck", platform: "Web · Server", description: { ko: "스퀴시 브랜드의 온라인 스토어와 관리자 도구", en: "An online store and admin tools for a squishy-toy brand" }, image: true, url: "https://luckgluck.efface.dev/" },
  { id: "efface-v2", name: "efface V2", platform: "Web", description: { ko: "프로젝트를 소개하는 efface의 공식 웹사이트", en: "The studio’s current website and project showcase" }, url: "https://efface.dev/" },
  { id: "design-system", name: "efface Design System", platform: "Design System", description: { ko: "efface 제품에서 공유하는 디자인 토큰과 컴포넌트", en: "Shared tokens and components for efface products" }, url: "https://ds.efface.dev/" },
  { id: "cutephoto", name: "Cute Photo", platform: "Web · Desktop", description: { ko: "링크 하나로 친구들과 함께 촬영하는 실시간 포토부스", en: "A real-time photo booth friends can join via a shared link" }, image: true, url: "https://qto.efface.dev/" },
  { id: "efface-v1", name: "efface V1", platform: "Web", description: { ko: "efface의 첫 공식 웹사이트", en: "The first official efface website" }, url: "https://efface.dev/" },
];
