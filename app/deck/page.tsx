import EmptyLandscapePage from "@/components/EmptyLandscapePage";
import { ui } from "@/lib/ui";

export default async function DeckPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const lang = (await searchParams).lang === "en" ? "en" : "ko";
  return <EmptyLandscapePage lang={lang} title={ui[lang].deckLabel} />;
}
