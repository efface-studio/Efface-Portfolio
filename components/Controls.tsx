"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ui, type Lang } from "@/lib/ui";

function DownloadIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3v12" />
      <path d="m7 11 5 5 5-5" />
      <path d="M5 21h14" />
    </svg>
  );
}

function SegLink({
  href,
  active,
  label,
  sub,
}: {
  href: string;
  active: boolean;
  label: string;
  sub?: string;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[12px] font-semibold transition-colors sm:px-3 ${
        active ? "bg-accent text-white" : "text-muted hover:text-fg"
      }`}
    >
      {label}
      {sub ? (
        <span
          className={`hidden font-mono text-[9.5px] font-medium sm:inline ${
            active ? "text-white/70" : "text-dim"
          }`}
        >
          {sub}
        </span>
      ) : null}
    </Link>
  );
}

/** Floating control bar — view toggle + language toggle + PDF action. */
export default function Controls({ lang }: { lang: Lang }) {
  const pathname = usePathname() ?? "/";
  const isPlan = pathname === "/business-plan";
  const hasPdf = pathname === "/" || pathname === "/draft-1" || isPlan;
  const t = ui[lang];
  const langQuery = lang === "en" ? "?lang=en" : "";

  function printDocument() {
    if (pathname === "/") {
      const previousTitle = document.title;
      const today = new Date();
      const month = String(today.getMonth() + 1).padStart(2, "0");
      const day = String(today.getDate()).padStart(2, "0");
      const name = lang === "ko" ? "서지완-이력서" : "Jiwan-Seo-Resume";
      document.title = `${name} (${today.getFullYear()}-${month}-${day}).pdf`;
      window.addEventListener("afterprint", () => { document.title = previousTitle; }, { once: true });
    }
    window.print();
  }

  // Hide the bar while a lightbox is open — the lightboxes mark this by
  // adding a `lightbox-open` class to <html>.
  const [lightboxOpen, setLightboxOpen] = useState(false);
  useEffect(() => {
    const root = document.documentElement;
    const sync = () => setLightboxOpen(root.classList.contains("lightbox-open"));
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const actionClass =
    "flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[12px] font-semibold text-fg transition-colors hover:bg-surface-2 sm:px-3.5";

  if (lightboxOpen) return null;

  return (
    <div className="no-print fixed inset-x-0 bottom-5 z-50 flex justify-center px-4">
      <div className="flex max-w-full flex-wrap items-center justify-center gap-1 rounded-2xl border border-line-2 bg-bg/90 p-1.5 shadow-[0_10px_30px_-10px_rgba(16,16,24,0.32)] backdrop-blur-md sm:rounded-full">
        <nav aria-label={lang === "ko" ? "문서 선택" : "Documents"} className="flex max-w-full flex-wrap justify-center rounded-full bg-surface-2 p-0.5">
          <SegLink
            href={"/" + langQuery}
            active={pathname === "/"}
            label={t.docLabel}
            sub={t.docSub}
          />
          <SegLink
            href={"/draft-1" + langQuery}
            active={pathname === "/draft-1"}
            label={t.draftLabel}
          />
          <SegLink
            href={"/deck" + langQuery}
            active={pathname === "/deck"}
            label={t.deckLabel}
            sub={t.deckSub}
          />
          <SegLink
            href={"/portfolio" + langQuery}
            active={pathname === "/portfolio"}
            label={t.portfolioLabel}
            sub={t.portfolioSub}
          />
          <SegLink
            href={"/business-plan" + langQuery}
            active={isPlan}
            label={t.planLabel}
            sub="efface"
          />
        </nav>
        <div className="mx-0.5 hidden h-6 w-px bg-line-2 sm:block" />
        <div className="flex items-center rounded-full bg-surface-2 p-0.5">
          <SegLink href={pathname} active={lang === "ko"} label="KR" />
          <SegLink href={pathname + "?lang=en"} active={lang === "en"} label="EN" />
        </div>
        {hasPdf && <div className="mx-0.5 h-6 w-px bg-line-2" />}
        {isPlan ? (
          <a
            href={`/docs/efface-business-plan-${lang}.pdf`}
            download
            aria-label={t.pdf}
            className={actionClass}
          >
            <DownloadIcon />
            <span className="hidden sm:inline">{t.pdf}</span>
          </a>
        ) : hasPdf ? (
          <button
            type="button"
            onClick={printDocument}
            title={t.printHint}
            aria-label={t.pdf}
            className={actionClass}
          >
            <DownloadIcon />
            <span className="hidden sm:inline">{t.pdf}</span>
          </button>
        ) : null}
      </div>
    </div>
  );
}
