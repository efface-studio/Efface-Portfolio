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
          <header className="flex items-baseline justify-between gap-4 border-b border-fg/20 pb-4">
            <h2 id="projects-title" className="text-[26px] font-extrabold tracking-tight">
              {t.projects}
            </h2>
            <a href={c.studio.fullUrl + "/#work"} className="text-[10px] font-semibold text-accent hover:underline">
              {t.work} ↗
            </a>
          </header>

          {resumeProjects.map((project) => {
            const item = project[lang];
            return (
              <section key={project.pr} className="grid grid-cols-[26mm_1fr] gap-5 border-b border-line py-7">
                <div className="pt-1">
                  <p className="text-[12px] font-bold text-fg">{project.year}</p>
                  <p className="mt-1 text-[10px] leading-[1.6] text-muted">{item.role}</p>
                </div>
                <div>
                  <h3 className="text-[19px] font-extrabold tracking-tight">{item.name}</h3>
                  <p className="mt-0.5 text-[12px] font-semibold">{item.service}</p>
                  <p className="mt-3 text-[12px] leading-[1.7] text-muted">{item.overview}</p>
                  <p className="mt-1.5 text-[12px] leading-[1.7]">{item.contribution}</p>
                  <p className="mt-3 text-[10px] text-muted">{project.stack}</p>
                  <a href={project.pr} className="mt-1 inline-block text-[10px] font-semibold text-accent hover:underline">
                    {item.link} ↗
                  </a>
                </div>
              </section>
            );
          })}
        </section>
      </DocPage>
    </article>
  );
}
