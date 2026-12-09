import type { ReactNode } from "react";
import { getContent, type Lang } from "@/lib/content";
import { resumeCopy } from "@/lib/resume";
import { resumeProjects } from "@/lib/resume-projects";
import { DocPage, ProfileHeader, ProfileSections } from "./document-parts";
import { linkifyDesc } from "./refs";

const PAGE_COUNT = 4;

function RecordSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-6 break-keep last:mb-0">
      <h2 className="mb-3 border-b border-[#ccc] pb-1.5 text-[20px] font-bold text-fg">{title}</h2>
      <ul className="space-y-3">{children}</ul>
    </section>
  );
}

function RecordEntry({ title, date, detail, children }: {
  title: string;
  date: string;
  detail: ReactNode;
  children: ReactNode;
}) {
  return (
    <li className="text-[15px] leading-[1.55] text-[#333]">
      <div className="grid grid-cols-[1fr_auto] items-baseline gap-x-3">
        <div className="flex flex-wrap items-baseline gap-x-2">
          <h3 className="text-[17px] font-bold leading-snug text-fg">{title}</h3>
          <span className="text-[14px] font-medium text-[#0066cc]">{detail}</span>
        </div>
        <span className="shrink-0 text-[14px] tabular-nums text-[#545454]">{date}</span>
      </div>
      <p className="mt-0.5 text-[#454545]">{children}</p>
    </li>
  );
}

function RecordLink({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} className="underline underline-offset-2">{children} ↗</a>;
}

export default function ResumeDoc({ lang }: { lang: Lang }) {
  const c = getContent(lang);
  const t = resumeCopy[lang];

  return (
    <article lang={lang} aria-label={t.label} className="print-stack flex flex-col items-center gap-10">
      <DocPage className="resume-sheet" n={1} total={PAGE_COUNT} c={c}>
        <div className="resume-profile [--accent:#0066cc] [--accent-soft:#0066cc0d]">
          <ProfileHeader c={c} label={t.label} role={t.role} headline={t.headline} summary={t.summary} />
          <p className="mt-3 text-[14px] font-semibold text-accent">{c.profile.note}</p>
          <ProfileSections c={c} includeAwards={false} />
        </div>
      </DocPage>

      <DocPage className="resume-sheet" n={2} total={PAGE_COUNT} c={c}>
        <section id="projects" aria-labelledby="projects-title" className="break-keep">
          <header className="mb-3 flex items-baseline justify-between gap-4 border-b border-[#ccc] pb-1.5">
            <h2 id="projects-title" aria-label={t.projects} lang="en" className="text-[20px] font-bold tracking-[0.08em] uppercase">
              Projects
            </h2>
            <a href={c.studio.fullUrl + "/#work"} className="text-[13px] text-[#0066cc] hover:underline">
              {t.work} ↗
            </a>
          </header>

          {resumeProjects.map((project) => {
            const item = project[lang];
            return (
              <section key={project.en.name} className="mb-3 text-[15px] leading-[1.45] text-[#333] last:mb-0">
                <header className="flex flex-wrap items-baseline justify-between gap-x-2">
                  <h3 className="text-[18px] font-bold text-[#1a1a1a]">
                    {item.name} — {item.service}
                  </h3>
                  <p className="ml-auto text-right text-[14px]">{item.role} · {project.year}</p>
                </header>
                <p className="mt-1 text-[#545454]">
                  {item.overview}
                  {project.website && (
                    <a href={project.website} aria-label={`${item.name} · ${t.website}`} className="ml-1 whitespace-nowrap text-[13px] text-[#0066cc] underline underline-offset-2">
                      {t.website} ↗
                    </a>
                  )}
                </p>
                <p className="mt-0.5 text-[14px] text-[#0066cc]">{project.stack}</p>
                <ul className="mt-1 list-disc pl-4">
                  {project.features.map((feature) => (
                    <li key={feature.en}>
                      {feature[lang]}
                      {feature.prs?.map((pr) => (
                        <a
                          key={pr}
                          href={`${project.repository}/pull/${pr}`}
                          aria-label={`${item.name} PR #${pr}`}
                          className="ml-1 whitespace-nowrap text-[13px] text-[#0066cc] underline underline-offset-2"
                        >
                          PR #{pr}
                        </a>
                      ))}
                    </li>
                  ))}
                </ul>
                {project.customers && (
                  <p className="mt-1.5 text-[14px] text-[#545454]">
                    <strong className="mr-2 font-semibold text-[#333]">{t.customers}</strong>
                    <span lang="ko">{project.customers.join(" · ")}</span>
                  </p>
                )}
              </section>
            );
          })}
        </section>
      </DocPage>

      <DocPage className="resume-sheet" n={3} total={PAGE_COUNT} c={c}>
        <RecordSection title={c.ui.awardsTitle}>
          {c.awards.map((award) => (
            <RecordEntry key={award.title} title={award.title} date={award.date} detail={award.rank}>
              {award.project && <strong className="font-semibold">{award.project} — </strong>}
              {award.desc}
            </RecordEntry>
          ))}
        </RecordSection>
        <RecordSection title={c.ui.ventureTitle}>
          <RecordEntry title={c.studio.name} date={c.ui.studioMeta} detail={
            <>{c.ui.studioBadge} · <RecordLink href={c.studio.fullUrl}>{c.studio.url}</RecordLink></>
          }>
            {c.studio.desc}
          </RecordEntry>
          {c.activities.map((activity) => (
            <RecordEntry key={activity.name} title={activity.name} date={activity.period} detail={
              <>
                {activity.group} · {activity.role}
                {activity.link && <> · <RecordLink href={`https://${activity.link}`}>{activity.link}</RecordLink></>}
              </>
            }>
              {linkifyDesc(activity.desc, activity.descLinks)}
            </RecordEntry>
          ))}
        </RecordSection>
      </DocPage>

      <DocPage className="resume-sheet" n={4} total={PAGE_COUNT} c={c}>
        <RecordSection title={c.ui.exhibitionsTitle}>
          {c.showcases.map((event) => (
            <RecordEntry key={event.name} title={event.name} date={event.date}
              detail={<>{event.role}{event.place && ` · ${event.place}`}</>}>
              {event.desc}
            </RecordEntry>
          ))}
        </RecordSection>
      </DocPage>
    </article>
  );
}
