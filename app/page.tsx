import type { Metadata } from "next";
import ResumeDoc from "@/components/ResumeDoc";
import PortraitStage from "@/components/PortraitStage";
import { getContent } from "@/lib/content";
import { resumeCopy } from "@/lib/resume";

type HomeProps = { searchParams: Promise<{ lang?: string }> };

export async function generateMetadata({ searchParams }: HomeProps): Promise<Metadata> {
  const lang = (await searchParams).lang === "en" ? "en" : "ko";
  const { role, summary } = resumeCopy[lang];
  return { title: `${getContent(lang).profile.name} · ${role}`, description: summary };
}

export default async function Home({ searchParams }: HomeProps) {
  const lang = (await searchParams).lang === "en" ? "en" : "ko";
  return (
    <PortraitStage lang={lang} asideIntro={resumeCopy[lang].asideIntro}>
      <ResumeDoc lang={lang} />
    </PortraitStage>
  );
}
