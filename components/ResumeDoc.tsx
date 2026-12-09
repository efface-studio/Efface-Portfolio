import { getContent, type Lang } from "@/lib/content";
import { DocPage, Entry, ProfileHeader, SectionHead, SkillSection } from "./document-parts";

const copy = {
  ko: {
    label: "이력서",
    headline: "iOS 앱과 사내 업무 도구를 만듭니다.",
    summary: "기숙사 외출 앱 GOMS의 기획과 iOS 개발을 맡아 App Store에 배포했습니다. 운영 당시 매주 400명 이상의 학생이 사용했습니다.",
    work: "efface 프로젝트",
    qr: "GOMS · QR 중복 스캔 방지",
    overtime: "HiNest · 추가근무 신청서 PDF",
    experience: "경력",
    education: "학력",
  },
  en: {
    label: "Résumé",
    headline: "I build iOS apps and internal tools.",
    summary: "I led product planning and worked on the iOS app for GOMS, a dormitory check-out service. I shipped it to the App Store. It served more than 400 students a week.",
    work: "efface projects",
    qr: "GOMS · Preventing duplicate QR scans",
    overtime: "HiNest · Overtime request PDFs",
    experience: "Work experience",
    education: "Education",
  },
};

export default function ResumeDoc({ lang }: { lang: Lang }) {
  const c = getContent(lang);
  const t = copy[lang];

  return (
    <article lang={lang} aria-label={t.label} className="print-stack">
      <DocPage n={1} total={1} c={c}>
        <ProfileHeader
          c={c}
          label={t.label}
          headline={t.headline}
          summary={t.summary}
        />
        <p className="mt-2 text-[10.5px] font-semibold text-accent">{c.profile.note}</p>

        <ul className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-[9.5px] font-semibold text-accent">
          {[
            [t.work, c.studio.fullUrl + "/#work"],
            [t.qr, "https://github.com/team-haribo/GOMS-iOS-V2/pull/275"],
            [t.overtime, "https://github.com/efface-studio/HiNest/pull/1090"],
          ].map(([label, href]) => (
            <li key={href}>
              <a href={href} target="_blank" rel="noreferrer" className="hover:underline">
                {label} <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>

        <section className="mt-4">
          <SectionHead title={t.experience} label="Experience" />
          <div className="space-y-2.5">
            {c.career.filter((item) => item.kind === "experience").map((item) => (
              <Entry key={item.company} meta={item.period}>
                <h3 className="text-[12.5px] font-bold">
                  {item.company}
                  <span className="ml-2 text-[10px] font-medium text-muted">{item.role}</span>
                </h3>
                {item.detail && <p className="mt-0.5 text-[10.5px] leading-[1.6] text-muted">{item.detail}</p>}
              </Entry>
            ))}
          </div>
        </section>

        <section className="mt-4">
          <SectionHead title={t.education} label="Education" />
          {c.career.filter((item) => item.kind === "education").map((item) => (
            <Entry key={item.company} meta={item.period}>
              <h3 className="text-[12.5px] font-bold">{item.company}</h3>
            </Entry>
          ))}
        </section>

        <SkillSection c={c} />

        <section className="mt-4">
          <SectionHead title={c.ui.awardsTitle} label="Awards" />
          <div className="space-y-1.5">
            {c.awards.map((award) => (
              <Entry key={award.title} meta={award.date}>
                <h3 className="text-[12px] font-bold">
                  {award.title}
                  <span className="ml-2 text-[9px] font-bold text-accent">{award.rank}</span>
                </h3>
              </Entry>
            ))}
          </div>
        </section>
      </DocPage>
    </article>
  );
}
