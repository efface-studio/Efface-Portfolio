import ResumeDoc from "@/components/ResumeDoc";
import PortraitStage from "@/components/PortraitStage";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const lang = (await searchParams).lang === "en" ? "en" : "ko";
  return (
    <PortraitStage lang={lang}>
      <ResumeDoc lang={lang} />
    </PortraitStage>
  );
}
