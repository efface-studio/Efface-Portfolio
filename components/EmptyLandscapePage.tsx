import Controls from "@/components/Controls";
import type { Lang } from "@/lib/ui";

export default function EmptyLandscapePage({ lang, title }: { lang: Lang; title: string }) {
  return (
    <main className="stage px-8 pb-28 pt-14">
      <h1 className="sr-only">{title}</h1>
      <div aria-hidden="true" className="empty-landscape slide page-deck mx-auto" />
      <Controls lang={lang} />
    </main>
  );
}
