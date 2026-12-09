import { getContent, type Lang } from "@/lib/content";
import { resumeProjects } from "@/lib/resume-projects";
import { DocPage, ProfileHeader, ProfileSections } from "./document-parts";

const copy = {
  ko: {
    label: "이력서",
    headline: "iOS 앱과 사내 업무 도구를 만듭니다.",
    summary: "기숙사 외출 앱 GOMS의 기획과 iOS 개발을 맡아 App Store에 배포했습니다. 운영 당시 매주 400명 이상의 학생이 사용했습니다.",
    projects: "주요 프로젝트",
    work: "efface 프로젝트 목록",
  },
  en: {
    label: "Résumé",
    headline: "I build iOS apps and internal tools.",
    summary: "I led product planning and worked on the iOS app for GOMS, a dormitory check-out service. I shipped it to the App Store. It served more than 400 students a week.",
    projects: "Selected projects",
    work: "More projects at efface",
  },
};

export default function ResumeDoc({ lang }: { lang: Lang }) {
  const c = getContent(lang);
  const t = copy[lang];

  return (
    <article lang={lang} aria-label={t.label} className="print-stack flex flex-col items-center gap-10">
      <DocPage n={1} total={2} c={c}>
        <ProfileHeader c={c} label={t.label} headline={t.headline} summary={t.summary} />
        <p className="mt-2 text-[10.5px] font-semibold text-accent">{c.profile.note}</p>
        <ProfileSections c={c} />
      </DocPage>

      <DocPage n={2} total={2} c={c}>
        <section id="projects" aria-labelledby="projects-title" className="break-keep">
          <header className="mb-3 flex items-baseline justify-between gap-4 border-b border-[#ccc] pb-1.5">
            <h2 id="projects-title" aria-label={t.projects} lang="en" className="text-[16px] font-bold tracking-[0.08em] uppercase">
              Projects
            </h2>
            <a href={c.studio.fullUrl + "/#work"} className="text-[11px] text-[#0066cc] hover:underline">
              {t.work} ↗
            </a>
          </header>

          {resumeProjects.map((project) => {
            const item = project[lang];
            return (
              <section key={project.pr} className="mb-5 text-[13.5px] leading-[1.55] text-[#333] last:mb-0">
                <header className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <h3 className="text-[15.5px] font-bold text-[#1a1a1a]">
                    {item.name} — {item.service}
                  </h3>
                  <p className="ml-auto text-right text-[12.5px]">{item.role} · {project.year}</p>
                </header>
                <p className="mt-1 text-[#545454]">{item.overview}</p>
                <p className="mt-1 text-[13px] text-[#0066cc]">{project.stack}</p>
                <ul className="mt-1 list-disc space-y-0.5 pl-4">
                  {item.contributions.map((line) => <li key={line}>{line}</li>)}
                  <li>
                    {item.implementation}{" "}
                    <a href={project.pr} aria-label={`${item.name} · ${item.link} (GitHub PR)`} className="whitespace-nowrap text-[11px] text-[#0066cc] underline underline-offset-2">
                      PR ↗
                    </a>
                  </li>
                </ul>
              </section>
            );
          })}
        </section>
      </DocPage>
    </article>
  );
}
