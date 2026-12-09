import EmptyLandscapePage from "@/components/EmptyLandscapePage";
import { ui } from "@/lib/ui";

export default async function PortfolioPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const lang = (await searchParams).lang === "en" ? "en" : "ko";
  return <EmptyLandscapePage lang={lang} title={ui[lang].portfolioLabel} />;
}
