import type { ReactNode } from "react";
import type { Lang } from "@/lib/ui";
import Controls from "@/components/Controls";
import PageScaler from "@/components/PageScaler";
import PageLightbox from "@/components/PageLightbox";
import SiteAside from "@/components/SiteAside";

export default function PortraitStage({ lang, asideIntro, children }: { lang: Lang; asideIntro?: string; children: ReactNode }) {
  return (
    <main className="stage px-8 pb-28 pt-14">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-12 lg:flex-row lg:items-start lg:gap-14">
        <SiteAside lang={lang} intro={asideIntro} />
        <div className="min-w-0 flex-1">
          <PageLightbox
            pageSelector=".doc-page"
            pageWidthMm={210}
            pageHeightMm={297}
          >
            <PageScaler widthMm={210}>{children}</PageScaler>
          </PageLightbox>
        </div>
      </div>
      <Controls lang={lang} />
    </main>
  );
}
