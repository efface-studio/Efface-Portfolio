import { getContent, type Lang } from "@/lib/content";
import { resumeCopy } from "@/lib/resume";
import { resumeProjects } from "@/lib/resume-projects";
import { DocPage, ProfileHeader, ProfileSections } from "./document-parts";

export default function ResumeDoc({ lang }: { lang: Lang }) {
  const c = getContent(lang);
  const t = resumeCopy[lang];

  return (
    <article lang={lang} aria-label={t.label} className="print-stack flex flex-col items-center gap-10">
      <DocPage n={1} total={2} c={c}>
        <ProfileHeader c={c} label={t.label} role={t.role} headline={t.headline} summary={t.summary} />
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
              <section key={project.en.name} className="mb-4 text-[13.5px] leading-[1.55] text-[#333] last:mb-0">
                <header className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <h3 className="text-[15.5px] font-bold text-[#1a1a1a]">
                    {item.name} — {item.service}
                  </h3>
                  <p className="ml-auto text-right text-[12.5px]">{item.role} · {project.year}</p>
                </header>
                <p className="mt-1 text-[#545454]">
                  {item.overview}
                  {project.website && (
                    <a href={project.website} aria-label={`${item.name} · ${t.website}`} className="ml-1 whitespace-nowrap text-[11px] text-[#0066cc] underline underline-offset-2">
                      {t.website} ↗
                    </a>
                  )}
                </p>
                <p className="mt-1 text-[13px] text-[#0066cc]">{project.stack}</p>
                <ul className="mt-1 list-disc space-y-0.5 pl-4">
                  {project.features.map((feature) => (
                    <li key={feature.en}>
                      {feature[lang]}
                      {feature.prs?.map((pr) => (
                        <a
                          key={pr}
                          href={`${project.repository}/pull/${pr}`}
                          aria-label={`${item.name} PR #${pr}`}
                          className="ml-1 whitespace-nowrap text-[11px] text-[#0066cc] underline underline-offset-2"
                        >
                          PR #{pr}
                        </a>
                      ))}
                    </li>
                  ))}
                </ul>
                {project.customers && (
                  <p className="mt-1.5 text-[12px] text-[#545454]">
                    <strong className="mr-2 font-semibold text-[#333]">{t.customers}</strong>
                    <span lang="ko">{project.customers.join(" · ")}</span>
                  </p>
                )}
              </section>
            );
          })}
        </section>
      </DocPage>
    </article>
  );
}
