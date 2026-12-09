/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from "react";
import type { Content } from "@/lib/content";
import { profilePhoto } from "@/lib/assets";

export function DocPage({
  n,
  total,
  c,
  children,
  className = "",
}: {
  className?: string;
  n: number;
  total: number;
  c: Content;
  children: ReactNode;
}) {
  return (
    <div className={`doc-page page-doc flex flex-col text-fg ${className}`}>
      <div className="flex min-h-0 flex-1 flex-col">{children}</div>
      <div className="mt-6 flex items-center justify-between border-t border-line pt-2.5 text-[8.5px] tracking-wide text-dim">
        <span>{c.profile.footer}</span>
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

export function ProfileHeader({
  c: { profile, ui },
  role = profile.role,
  label,
  headline,
  summary,
}: {
  c: Content;
  label: string;
  role?: string;
  headline: string;
  summary: string;
}) {
  const photo = profilePhoto();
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
              {role}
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
        {photo ? (
          <img
            src={photo}
            alt={profile.name}
            className="-mt-4 h-[52mm] w-[40mm] shrink-0 rounded-lg object-cover"
          />
        ) : (
          <div className="-mt-4 flex h-[52mm] w-[40mm] shrink-0 items-center justify-center rounded-lg bg-fg">
            <span className="text-[40px] font-extrabold text-bg">
              {profile.name.charAt(0)}
            </span>
          </div>
        )}
      </div>

      <div className="mt-3 grid grid-cols-3 in-[.resume-profile]:grid-cols-[1.25fr_1fr_1fr] gap-x-6 in-[.resume-profile]:gap-x-3 gap-y-1 border-t border-fg/20 pt-2">
        {[
          [ui.contactEmail, profile.contact.email, `mailto:${profile.contact.email}`],
          [
            ui.contactPhone,
            profile.contact.phone,
            `tel:${profile.contact.phone.replace(/[^\d+]/g, "")}`,
          ],
          ["GitHub", profile.contact.github, profile.contact.githubUrl],
          ["LinkedIn", profile.contact.linkedin, profile.contact.linkedinUrl],
          [ui.contactAppStore, ui.viewAppStore, profile.contact.appStore],
        ].map(([k, v, href]) => (
          <span key={k} className="flex items-baseline gap-2 in-[.resume-profile]:flex-wrap in-[.resume-profile]:gap-y-0">
            <span className="w-[13mm] shrink-0 text-[9px] in-[.resume-profile]:text-[11px] font-bold uppercase tracking-wide text-dim">
              {k}
            </span>
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className={`text-[12.5px] in-[.resume-profile]:text-[15px] font-semibold ${
                  href === profile.contact.appStore
                    ? "text-accent"
                    : "text-fg"
                }`}
              >
                {v}
              </a>
            ) : (
              <span className="text-[12.5px] in-[.resume-profile]:text-[15px] font-semibold">{v}</span>
            )}
          </span>
        ))}
      </div>
    </header>
  );
}

export function ProfileSections({ c: { career, skillGroups, awards, ui }, skills = skillGroups, includeAwards = true }: {
  c: Content;
  skills?: Content["skillGroups"];
  includeAwards?: boolean;
}) {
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

      <section className="mt-4">
        <SectionHead title={ui.stackTitle} label="Stack" />
        <div className="space-y-2">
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

      {includeAwards && (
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
      )}
    </>
  );
}
