/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from "react";
import type { Content } from "@/lib/content";
import { profilePhoto } from "@/lib/assets";

export function DocPage({
  n,
  total,
  c,
  footer = c.profile.footer,
  children,
  className = "",
}: {
  className?: string;
  n: number;
  total: number;
  c: Content;
  footer?: string;
  children: ReactNode;
}) {
  return (
    <div className={`doc-page page-doc flex flex-col text-fg ${className}`}>
      <div className="flex min-h-0 flex-1 flex-col">{children}</div>
      <div className="mt-6 flex items-center justify-between border-t border-line pt-2.5 text-[8.5px] tracking-wide text-dim">
        <span>{footer}</span>
        <span>
          {String(n).padStart(2, "0")} &nbsp;/&nbsp; {String(total).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}

/** Section header — title left, English label right, hairline under. */
export function SectionHead({ title, label }: { title: string; label: string }) {
  return (
    <div className="mb-2.5 flex items-baseline justify-between border-b border-fg/20 pb-2">
      <h2 className="text-[15px] in-[.resume-profile]:text-[19px] font-bold tracking-tight">{title}</h2>
      <span className="text-[8.5px] in-[.resume-profile]:text-[11px] font-bold uppercase tracking-[0.2em] text-dim">
        {label}
      </span>
    </div>
  );
}

/** Meta-left / content-right entry row (Brittany Chiang pattern). */
export function Entry({ meta, children }: { meta: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[26mm_1fr] gap-5">
      <span className="pt-[3px] text-[8.5px] in-[.resume-profile]:text-[11px] font-semibold uppercase tracking-wide text-dim">
        {meta}
      </span>
      <div>{children}</div>
    </div>
  );
}

function ProfilePortrait({ name, className }: { name: string; className: string }) {
  const src = profilePhoto();
  const frame = `rounded-lg ${className}`;
  return src ? (
    <img src={src} alt={name} className={`${frame} object-cover`} />
  ) : (
    <div className={`${frame} flex items-center justify-center bg-fg`}>
      <span className="text-[40px] font-extrabold text-bg">{name.charAt(0)}</span>
    </div>
  );
}

function ProfileContacts({ c: { profile, ui }, className, birthLabel }: {
  c: Content;
  className: string;
  birthLabel?: string;
}) {
  const { contact } = profile;
  const entries: [label: string, value: string, href?: string][] = [
    [ui.contactEmail, contact.email, `mailto:${contact.email}`],
    [ui.contactPhone, contact.phone, `tel:${contact.phone.replace(/[^\d+]/g, "")}`],
  ];
  if (birthLabel) entries.push([birthLabel, profile.birth]);
  entries.push(
    ["GitHub", contact.github, contact.githubUrl],
    ["LinkedIn", contact.linkedin, contact.linkedinUrl],
    [ui.contactAppStore, ui.viewAppStore, contact.appStore],
  );

  return (
    <dl className={className}>
      {entries.map(([label, value, href]) => (
        <div key={label} className="flex items-baseline gap-2">
          <dt className="w-[13mm] shrink-0 text-[9px] font-bold uppercase tracking-wide text-dim in-[.resume-profile]:w-[18mm] in-[.resume-profile]:whitespace-nowrap in-[.resume-profile]:text-[11px] in-[.resume-profile]:text-muted">
            {label}
          </dt>
          <dd className="text-[12.5px] font-semibold in-[.resume-profile]:text-[14px]">
            {href ? (
              <a href={href} target="_blank" rel="noreferrer" className={href === contact.appStore ? "text-accent" : "text-fg"}>
                {value}
              </a>
            ) : value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function ResumeHeader({ c, role, summary, birthLabel }: {
  c: Content;
  role: string;
  summary: string;
  birthLabel: string;
}) {
  return (
    <header>
      <div className="grid grid-cols-[minmax(0,1fr)_40mm] gap-6">
        <div>
          <h1 className="text-[36px] font-bold leading-tight tracking-tight [text-box:trim-start_cap_alphabetic]">{c.profile.name}</h1>
          <p lang="en" className="mt-2 text-[17px] text-muted">{role}</p>
          <p className="mt-3 break-keep text-[15px] leading-[1.7] text-[#333] [text-box:trim-end_cap_alphabetic]">{summary}</p>
        </div>
        <div className="relative">
          <ProfilePortrait name={c.profile.name} className="absolute inset-0 size-full" />
        </div>
      </div>
      <ProfileContacts c={c} birthLabel={birthLabel} className="mt-[17px] grid grid-cols-3 gap-x-4 gap-y-1 border-t border-fg/20 pt-2 [&_a]:text-resume-link" />
    </header>
  );
}

export function ProfileHeader({
  c,
  label,
  headline,
  summary,
}: {
  c: Content;
  label: string;
  headline: string;
  summary: string;
}) {
  const { profile } = c;
  return (
    <header>
      <div className="text-[8.5px] in-[.resume-profile]:text-[11px] font-bold uppercase tracking-[0.22em] text-dim">
        <span>{label}</span>
      </div>

      <div className="mt-5 flex items-start justify-between gap-8">
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-3">
            <h1 className="text-[36px] in-[.resume-profile]:text-[40px] font-extrabold leading-[1] tracking-[-0.04em]">
              {profile.name}
            </h1>
            <span className="text-[13px] in-[.resume-profile]:text-[15px] font-bold uppercase tracking-[0.18em] text-dim">
              {profile.nameEn}
            </span>
          </div>
          <div className="mt-2.5 flex items-baseline gap-2.5">
            <p className="text-[15px] in-[.resume-profile]:text-[19px] font-bold text-accent">
              {profile.role}
            </p>
            <span className="text-[10px] in-[.resume-profile]:text-[12px] text-dim">·</span>
            <span className="text-[10px] in-[.resume-profile]:text-[12px] text-dim">{profile.birth}</span>
          </div>
          <p className="mt-3 max-w-[110mm] text-[20px] in-[.resume-profile]:text-[24px] font-extrabold leading-[1.4] tracking-[-0.015em]">
            {headline}
          </p>
          <p className="mt-2 max-w-[116mm] text-[11px] in-[.resume-profile]:text-[15px] leading-[1.6] text-muted">
            {summary}
          </p>
        </div>
        <ProfilePortrait name={profile.name} className="-mt-4 h-[52mm] w-[40mm] shrink-0" />
      </div>

      <ProfileContacts c={c} className="mt-3 grid grid-cols-3 gap-x-6 gap-y-1 border-t border-fg/20 pt-2" />
    </header>
  );
}

export function SkillSection({ title, skills }: { title: string; skills: Content["skillGroups"] }) {
  return (
    <section className="mt-4 in-[.resume-profile]:mt-[21px]">
      <SectionHead title={title} label="Stack" />
      <div className="space-y-2 in-[.resume-profile]:space-y-[3px]">
        {skills.map((g) => (
          <Entry key={g.label} meta={g.label}>
            <p className="text-[10.5px] in-[.resume-profile]:text-[14px] leading-[1.7]">
              {g.items.map((it, i) => (
                <span key={it}>
                  {i > 0 && <span className="text-dim"> · </span>}
                  <span className="text-fg">{it}</span>
                </span>
              ))}
            </p>
          </Entry>
        ))}
      </div>
    </section>
  );
}

export function ProfileSections({ c: { career, skillGroups, awards, ui } }: { c: Content }) {
  return (
    <>
      <section className="mt-4">
        <SectionHead title={ui.careerTitle} label="Career" />
        <div className="space-y-2">
          {career.map((ci) => (
            <Entry key={ci.company} meta={ci.period}>
              <h3 className="text-[12.5px] in-[.resume-profile]:text-[15px] font-bold">
                {ci.company}
                {ci.badge ? (
                  <span className="ml-2 rounded-full bg-accent-soft px-2 py-[2px] text-[8px] in-[.resume-profile]:text-[10.5px] font-bold text-accent">
                    {ci.badge}
                  </span>
                ) : null}
              </h3>
              <p className="mt-0.5 text-[10.5px] in-[.resume-profile]:text-[14px] text-muted">{ci.role}</p>
            </Entry>
          ))}
        </div>
      </section>

      <SkillSection title={ui.stackTitle} skills={skillGroups} />

      <section className="mt-4">
        <SectionHead title={ui.awardsTitle} label="Awards" />
        <div className="space-y-1.5">
          {awards.map((a) => (
            <Entry key={a.title} meta={a.date}>
              <h4 className="text-[12px] font-bold">
                {a.title}
                <span className="ml-2 text-[9px] font-bold text-accent">
                  {a.rank}
                </span>
              </h4>
              <p className="mt-0.5 text-[10px] leading-[1.6] text-muted">
                {a.project ? (
                  <span className="font-semibold text-fg">
                    {a.project}{" — "}
                  </span>
                ) : null}
                {a.desc}
              </p>
            </Entry>
          ))}
        </div>
      </section>
    </>
  );
}
