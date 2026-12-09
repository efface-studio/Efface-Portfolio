import VerticalDoc from "@/components/VerticalDoc";
import PortraitStage from "@/components/PortraitStage";

export default async function DraftPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const lang = (await searchParams).lang === "en" ? "en" : "ko";
  return (
    <PortraitStage lang={lang}>
      <VerticalDoc lang={lang} />
    </PortraitStage>
  );
}
