import type { ReactNode } from "react";
import { getContent, type Lang } from "@/lib/content";
import type { RelatedLink } from "@/lib/portfolio";
import { militaryServiceLinks, resumeCareer, resumeCopy, resumeSkills } from "@/lib/resume";
import { projectPages, type ResumeProject } from "@/lib/resume-projects";
import { DocPage, ResumeHeader, SectionHead, SkillSection } from "./document-parts";
import { linkifyDesc } from "./refs";

const PAGE_COUNT = projectPages.length + 3;

function RecordSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-6 break-keep last:mb-0">
      <h2 className="mb-3 border-b border-[#ccc] pb-1.5 text-[20px] font-bold text-fg">{title}</h2>
      <ul className="space-y-3">{children}</ul>
    </section>
  );
}

function RecordEntry({ title, date, detail, relatedLinks = [], children }: {
  title: string;
  date: string;
  detail: ReactNode;
  relatedLinks?: RelatedLink[];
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
      {relatedLinks.length > 0 && (
        <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[14px]">
          {relatedLinks.map(({ href, label }) => (
            <li key={href}><RecordLink href={href}>{label}</RecordLink></li>
          ))}
        </ul>
      )}
    </li>
  );
}

function RecordLink({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} className="text-resume-link underline underline-offset-2">{children} ↗</a>;
}

function ProjectDetails({ project, lang, edition }: {
  project: ResumeProject;
  lang: Lang;
  edition?: string;
}) {
  const item = project[lang];
  const t = resumeCopy[lang];
  return (
    <section className={`text-[15px] text-[#333] last:mb-0 ${lang === "en" ? "mb-2 leading-[1.32]" : "mb-4 leading-[1.45]"}`}>
      <header className="flex flex-wrap items-baseline justify-between gap-x-2">
        {edition ? (
          <h4 className="text-[16px] font-semibold text-[#1a1a1a]">{edition}</h4>
        ) : (
          <h3 className="text-[18px] font-bold text-[#1a1a1a]">{item.name} — {item.service}</h3>
        )}
        <p className="ml-auto text-right text-[14px]">{item.role} · {project.year}</p>
      </header>
      <p className="mt-1 text-[#545454]">{item.overview}</p>
      <div className={`flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[13px] ${lang === "en" ? "my-0.5" : "my-1"}`}>
        {project.links.map(({ kind, url }) => (
          <a
            key={url}
            href={url}
            aria-label={`${item.name} · ${t.links[kind]}`}
            className="whitespace-nowrap text-resume-link underline underline-offset-2"
          >
            {t.links[kind]} ↗
          </a>
        ))}
      </div>
      <p className="mt-0.5 text-[14px] text-[#0066cc]">{project.stack}</p>
      <ul className="mt-1 list-disc pl-4">
        {project.features.map((feature) => (
          <li key={feature.en}>
            {feature[lang]}
            {feature.prs.map(({ repository, number }) => (
              <a
                key={`${repository}#${number}`}
                href={`https://github.com/${repository}/pull/${number}`}
                aria-label={`${item.name} · ${repository} PR #${number}`}
                className="ml-1 whitespace-nowrap text-[13px] text-resume-link underline underline-offset-2"
              >
                PR #{number}
              </a>
            ))}
          </li>
        ))}
      </ul>
      {project.customers && (
        <p className="mt-1.5 text-[14px] text-[#545454]">
          <strong className="mr-2 font-semibold text-[#333]">{t.customers}</strong>
          <span lang="ko">{project.customers.join(" · ")}</span>{" "}{t.customersSuffix}
        </p>
      )}
    </section>
  );
}

function ProjectList({ lang, projects, pageNumber }: {
  lang: Lang;
  projects: (typeof projectPages)[number];
  pageNumber: number;
}) {
  const t = resumeCopy[lang];
  const continued = pageNumber > 1;
  const id = continued ? `projects-${pageNumber}` : "projects";
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="break-keep">
      <h2 id={`${id}-title`} aria-label={continued ? t.continued : t.projects} lang="en" className="mb-3 border-b border-[#ccc] pb-1.5 text-[20px] font-bold tracking-[0.08em] uppercase">
        {continued ? "Projects (continued)" : "Projects"}
      </h2>

      {projects.map((project) => {
        if (!project.admin) {
          return <ProjectDetails key={project.en.name} project={project} lang={lang} />;
        }

        const item = project[lang];
        const adminService = project.admin[lang].service;
        return (
          <section key={project.en.name} className="mb-4 last:mb-0">
            <h3 className="mb-2 text-[18px] font-bold text-[#1a1a1a]">{item.name} — {item.service}</h3>
            <ProjectDetails project={project} lang={lang} edition={t.userEdition} />
            <ProjectDetails
              project={project.admin}
              lang={lang}
              edition={adminService === item.service ? t.adminEdition : `${t.adminEdition} — ${adminService}`}
            />
          </section>
        );
      })}
    </section>
  );
}

export default function ResumeDoc({ lang }: { lang: Lang }) {
  const c = getContent(lang);
  const t = resumeCopy[lang];
  const pageProps = { c, total: PAGE_COUNT, className: "resume-sheet", footer: t.footer };

  return (
    <article lang={lang} aria-label={t.label} className="print-stack flex flex-col items-center gap-10">
      <DocPage {...pageProps} n={1}>
        <div className="resume-profile [--accent:#0066cc] [--accent-soft:#0066cc0d]">
          <ResumeHeader c={c} role={t.role} summary={t.summary} birthLabel={t.birthLabel} />
          <section id="career" className="mt-[26px]">
            <SectionHead title={c.ui.careerTitle} label="Career" />
            <ul className="space-y-3">
              {resumeCareer.map((entry) => {
                const { name, role, period } = entry[lang];
                return (
                  <li key={entry.domain} className="grid grid-cols-[8rem_minmax(0,1fr)] items-baseline gap-x-4">
                    <span className="text-[13px] tabular-nums text-muted">{period}</span>
                    <div>
                      <h3 className="text-[15px] font-semibold">
                        {lang === "ko" && entry.ko.mark && <span className="resume-company-mark">{entry.ko.mark}</span>}
                        {name}
                      </h3>
                      <div className="mt-0.5 flex items-baseline justify-between gap-x-4">
                        <p className="text-[14px] text-muted">{role}</p>
                        <a href={`https://${entry.domain}/`} className="text-[14px] text-resume-link underline underline-offset-4">
                          {entry.domain}
                        </a>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
          <SkillSection title={c.ui.stackTitle} skills={resumeSkills} />
        </div>
      </DocPage>

      {projectPages.map((projects, index) => (
        <DocPage key={projects[0].en.name} {...pageProps} n={index + 2}>
          <ProjectList lang={lang} projects={projects} pageNumber={index + 1} />
        </DocPage>
      ))}

      <DocPage {...pageProps} n={PAGE_COUNT - 1}>
        <RecordSection title={c.ui.awardsTitle}>
          {c.awards.map((award) => (
            <RecordEntry key={award.title} title={award.title} date={award.date} detail={award.rank} relatedLinks={award.relatedLinks}>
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
                {activity.links.map((link) => (
                  <span key={link}> · <RecordLink href={`https://${link}`}>
                    {link.startsWith("github.com/") ? link.slice("github.com/".length).toLowerCase() : link}
                  </RecordLink></span>
                ))}
              </>
            }>
              {linkifyDesc(activity.desc, activity.descLinks)}
            </RecordEntry>
          ))}
        </RecordSection>
      </DocPage>

      <DocPage {...pageProps} n={PAGE_COUNT}>
        <RecordSection title={c.ui.exhibitionsTitle}>
          {c.showcases.map((event) => (
            <RecordEntry key={event.name} title={event.name} date={event.date} relatedLinks={event.relatedLinks}
              detail={<>{event.role}{event.place && ` · ${event.place}`}</>}>
              {event.desc}
            </RecordEntry>
          ))}
        </RecordSection>
        <div id="military-service" className="mt-auto text-[14px]">
          <p className="font-semibold text-[#0066cc]">{c.profile.note}</p>
          <p className="mt-1 break-keep text-[#454545]">{t.militaryServiceDetail}</p>
          <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-muted">
            {militaryServiceLinks.map((link) => (
              <li key={link.href}><RecordLink href={link.href}>{link[lang]}</RecordLink></li>
            ))}
          </ul>
        </div>
      </DocPage>
    </article>
  );
}
