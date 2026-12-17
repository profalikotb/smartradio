"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "./Icon";
import { BottomPlayer } from "./Player";
import { EmbedHost } from "./OfficialPlayer";
import { useOnline, useT } from "@/lib/ui";
import { useEffect } from "react";
import { wireTafsirProgress } from "@/lib/tafsir/client";
import "@/lib/umm/client"; // registers the Umm Kulthum section for progress saving
import "@/lib/october"; // registers the October songs section
import { update } from "@/lib/store";

const NAV = [
  { href: "/", key: "home", icon: "home" },
  { href: "/search", key: "search", icon: "search" },
  { href: "/favorites", key: "favorites", icon: "star" },
  { href: "/tafsir", key: "tafsir", icon: "quran" },
  { href: "/settings", key: "settings", icon: "gear" },
] as const;

const isOn = (path: string, href: string) => path === href || (href !== "/" && path.startsWith(href + "/"));

export function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const t = useT();
  const online = useOnline();
  // Saves Tafsir listening position (periodically, on pause, on episode change, when hidden).
  useEffect(() => wireTafsirProgress(), []);
  if (path === "/login") return <>{children}</>;
  const immersive = path === "/focus" || path === "/drive";

  return (
    <div className={`shell ${immersive ? "is-immersive" : ""}`}>
      {!immersive && (
        <header className="topbar">
          <Link href="/" className="brand" aria-label={t.home}>
            <span className="brand-mark" aria-hidden>
              <Icon name="radio" size={20} />
            </span>
            <span className="brand-text">{t.appName}</span>
          </Link>
          <div className="topbar-actions">
            <Link href="/drive" className="icon-btn" aria-label={t.drive} title={t.drive}>
              <Icon name="car" />
            </Link>
            <button
              className="chip-btn"
              onClick={() => update((s) => ({ ...s, settings: { ...s.settings, lang: s.settings.lang === "ar" ? "en" : "ar" } }))}
              aria-label="Language / اللغة"
            >
              <Icon name="globe" size={18} /> {t.langSwitch}
            </button>
          </div>
        </header>
      )}

      {!online && (
        <div className="banner banner-offline" role="status">
          <Icon name="wifiOff" size={18} /> {t.offlineBanner}
        </div>
      )}

      <div className="layout">
        {!immersive && (
          <nav className="sidenav" aria-label="Main">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className={`nav-item ${isOn(path, n.href) ? "active" : ""}`} aria-current={isOn(path, n.href) ? "page" : undefined}>
                <Icon name={n.icon} />
                <span>{t[n.key]}</span>
              </Link>
            ))}
            <Link href="/umm" className={`nav-item ${isOn(path, "/umm") ? "active" : ""}`}>
              <Icon name="music" />
              <span>{t.umm}</span>
            </Link>
            <Link href="/halim" className={`nav-item ${isOn(path, "/halim") ? "active" : ""}`}>
              <Icon name="music" />
              <span>{t.halim}</span>
            </Link>
            <Link href="/fairuz" className={`nav-item ${isOn(path, "/fairuz") ? "active" : ""}`}>
              <Icon name="music" />
              <span>{t.fairuz}</span>
            </Link>
            <Link href="/refaat" className={`nav-item ${isOn(path, "/refaat") ? "active" : ""}`}>
              <Icon name="quran" />
              <span>{t.refaat}</span>
            </Link>
            <Link href="/qurra" className={`nav-item ${isOn(path, "/qurra") ? "active" : ""}`}>
              <Icon name="quran" />
              <span>{t.qurra}</span>
            </Link>
            <Link href="/arabic" className={`nav-item ${isOn(path, "/arabic") ? "active" : ""}`}>
              <Icon name="quran" />
              <span>{t.arabic}</span>
            </Link>
            <Link href="/religious-songs" className={`nav-item ${isOn(path, "/religious-songs") ? "active" : ""}`}>
              <Icon name="music" />
              <span>{t.religious}</span>
            </Link>
            <Link href="/ibtihalat" className={`nav-item ${isOn(path, "/ibtihalat") ? "active" : ""}`}>
              <Icon name="quran" />
              <span>{t.ibtihalat}</span>
            </Link>
            <Link href="/behtimi" className={`nav-item ${isOn(path, "/behtimi") ? "active" : ""}`}>
              <Icon name="quran" />
              <span>{t.behtimi}</span>
            </Link>
            <Link href="/serials" className={`nav-item ${isOn(path, "/serials") ? "active" : ""}`}>
              <Icon name="quran" />
              <span>{t.serials}</span>
            </Link>
            <Link href="/andalus" className={`nav-item ${isOn(path, "/andalus") ? "active" : ""}`}>
              <Icon name="quran" />
              <span>{t.andalus}</span>
            </Link>
            <Link href="/elm-iman" className={`nav-item ${isOn(path, "/elm-iman") ? "active" : ""}`}>
              <Icon name="quran" />
              <span>{t.elmiman}</span>
            </Link>
            <Link href="/kelmeteen" className={`nav-item ${isOn(path, "/kelmeteen") ? "active" : ""}`}>
              <Icon name="quran" />
              <span>{t.kelmeteen}</span>
            </Link>
            <Link href="/zakireen" className={`nav-item ${isOn(path, "/zakireen") ? "active" : ""}`}>
              <Icon name="quran" />
              <span>{t.zakireen}</span>
            </Link>
            <Link href="/ghinaa" className={`nav-item ${isOn(path, "/ghinaa") && !path.startsWith("/ghinaa-yt") ? "active" : ""}`}>
              <Icon name="quran" />
              <span>{t.ghinaa}</span>
            </Link>
            <Link href="/qal" className={`nav-item ${isOn(path, "/qal") ? "active" : ""}`}>
              <Icon name="quran" />
              <span>{t.qal}</span>
            </Link>
            <Link href="/qutuf" className={`nav-item ${isOn(path, "/qutuf") ? "active" : ""}`}>
              <Icon name="quran" />
              <span>{t.qutuf}</span>
            </Link>
            <Link href="/maktaba" className={`nav-item ${isOn(path, "/maktaba") ? "active" : ""}`}>
              <Icon name="quran" />
              <span>{t.maktaba}</span>
            </Link>
            <Link href="/fattah" className={`nav-item ${isOn(path, "/fattah") ? "active" : ""}`}>
              <Icon name="edit" />
              <span>{t.fattah}</span>
            </Link>
            <Link href="/tasgeelat" className={`nav-item ${isOn(path, "/tasgeelat") ? "active" : ""}`}>
              <Icon name="radio" />
              <span>{t.tasgeelat}</span>
            </Link>
            <Link href="/jahin" className={`nav-item ${isOn(path, "/jahin") ? "active" : ""}`}>
              <Icon name="edit" />
              <span>{t.jahin}</span>
            </Link>
            <Link href="/shahed" className={`nav-item ${isOn(path, "/shahed") ? "active" : ""}`}>
              <Icon name="radio" />
              <span>{t.shahed}</span>
            </Link>
            <Link href="/zekrayat" className={`nav-item ${isOn(path, "/zekrayat") ? "active" : ""}`}>
              <Icon name="radio" />
              <span>{t.zekrayat}</span>
            </Link>
            <Link href="/laugh" className={`nav-item ${isOn(path, "/laugh") ? "active" : ""}`}>
              <Icon name="radio" />
              <span>{t.laugh}</span>
            </Link>
            <Link href="/wataniyat" className={`nav-item ${isOn(path, "/wataniyat") ? "active" : ""}`}>
              <Icon name="music" />
              <span>{t.wataniyat}</span>
            </Link>
            <Link href="/october" className={`nav-item ${isOn(path, "/october") ? "active" : ""}`}>
              <Icon name="music" />
              <span>{t.october}</span>
            </Link>
            <Link href="/assal" className={`nav-item ${isOn(path, "/assal") ? "active" : ""}`}>
              <Icon name="info" />
              <span>{t.assal}</span>
            </Link>
            <Link href="/khilafa" className={`nav-item ${isOn(path, "/khilafa") ? "active" : ""}`}>
              <Icon name="info" />
              <span>{t.khilafa}</span>
            </Link>
            <Link href="/drive" className={`nav-item ${path === "/drive" ? "active" : ""}`}>
              <Icon name="car" />
              <span>{t.drive}</span>
            </Link>
            <Link href="/help" className={`nav-item ${path === "/help" ? "active" : ""}`}>
              <Icon name="info" />
              <span>{t.help}</span>
            </Link>
          </nav>
        )}
        <main className="content" id="main">
          {children}
        </main>
      </div>

      <BottomPlayer hidden={immersive} />
      <EmbedHost />

      {!immersive && (
        <nav className="tabbar" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className={`tab ${isOn(path, n.href) ? "active" : ""}`} aria-current={isOn(path, n.href) ? "page" : undefined}>
              <Icon name={n.icon} size={22} />
              <span>{t[n.key]}</span>
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
