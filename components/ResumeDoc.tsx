import { getContent, type Lang } from "@/lib/content";
import { DocPage, Entry, ProfileHeader, SectionHead, SkillSection } from "./document-parts";

const copy = {
  ko: {
    label: "이력서",
    headline: "iOS 앱과 사내 업무 도구를 만듭니다.",
    summary: "기숙사 외출 앱 GOMS의 기획과 iOS 개발을 맡아 App Store에 배포했습니다. 매주 400명 이상의 학생이 사용합니다.",
    experience: "경력",
    education: "학력",
  },
  en: {
    label: "Résumé",
    headline: "I build iOS apps and internal tools.",
    summary: "I led product planning and worked on the iOS app for GOMS, a dormitory check-out service. I shipped it to the App Store. More than 400 students use it each week.",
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
