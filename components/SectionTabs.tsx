"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang } from "@/lib/ui";

/** Segmented tabs between sibling pages of one section (e.g. audio ↔ YouTube). */
export function SectionTabs({ tabs }: { tabs: { href: string; labelAr: string; labelEn: string }[] }) {
  const path = usePathname();
  const ar = useLang() === "ar";
  return (
    <nav className="section-tabs" aria-label={ar ? "أقسام" : "Sections"}>
      {tabs.map((t) => {
        const on = path === t.href;
        return (
          <Link key={t.href} href={t.href} className={`section-tab ${on ? "is-on" : ""}`} aria-current={on ? "page" : undefined}>
            {ar ? t.labelAr : t.labelEn}
          </Link>
        );
      })}
    </nav>
  );
}
