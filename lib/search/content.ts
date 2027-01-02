"use client";
import { COLLECTIONS } from "@/lib/october";
import { ASSAL_EISSA_SERIES, GHINAA_YT_SERIES, KELMETEEN_YT_SERIES, KHILAFA_SERIES, RELIGIOUS_YT_SERIES, RELIGIOUS_TATR_SERIES, PLAYS_YT_SERIES, AUTOGRAPH_SERIES, RADIO_CLASSICS_SERIES, ARABIC_YT_SERIES, IMAM_CAMERA_SERIES, SERIALS_YT_SERIES, SHAHED_YT_SERIES } from "@/lib/khilafa";
import { ARTIST_LIST } from "@/lib/umm/artists";
import { CLIENTS } from "@/lib/umm/client";
import { makeMatcher } from "./match";

/** One hit inside the app's own sections (episodes, songs, serials, YouTube series, section names). */
export interface ContentHit {
  key: string;
  section: string;
  title: string;
  sub?: string;
  /** Section page, filtered to the query. */
  href: string;
  play?: () => void;
}

const SERIES = [KHILAFA_SERIES, ASSAL_EISSA_SERIES, SHAHED_YT_SERIES, SERIALS_YT_SERIES, GHINAA_YT_SERIES, KELMETEEN_YT_SERIES, RELIGIOUS_YT_SERIES, RELIGIOUS_TATR_SERIES, PLAYS_YT_SERIES, AUTOGRAPH_SERIES, RADIO_CLASSICS_SERIES, ARABIC_YT_SERIES, IMAM_CAMERA_SERIES];

export function searchContent(query: string, limit = 60): ContentHit[] {
  const match = makeMatcher(query);
  if (match.empty || query.trim().length < 2) return [];
  const q = encodeURIComponent(query.trim());
  const hits: ContentHit[] = [];
  const sections: ContentHit[] = [];

  for (const c of Object.values(COLLECTIONS)) {
    const cfg = c.cfg;
    if (match(`${cfg.titleAr} ${cfg.titleEn}`)) sections.push({ key: `sec:${cfg.slug}`, section: "قسم", title: cfg.titleAr, sub: cfg.subAr, href: cfg.route });
    cfg.songs.forEach((s, i) => {
      if (match(`${s.title} ${s.singer} ${s.note ?? ""} ${s.parts?.map((p) => p.title ?? "").join(" ") ?? ""}`))
        hits.push({ key: `${cfg.slug}:${s.n}`, section: cfg.titleAr, title: s.title, sub: s.singer || s.note, href: `${cfg.route}?q=${q}`, play: () => c.play(i) });
    });
  }
  for (const S of SERIES) {
    const cfg = S.cfg;
    if (match(`${cfg.titleAr} ${cfg.titleEn}`)) sections.push({ key: `sec:${cfg.slug}`, section: "قسم", title: cfg.titleAr, sub: cfg.subAr, href: cfg.route });
    const k = S.getK();
    k.ids.forEach((id, i) => {
      const t = k.titles[id] ?? "";
      if (t && match(t)) hits.push({ key: `${cfg.slug}:${id}`, section: cfg.titleAr, title: t, sub: `حلقة ${i + 1} · يوتيوب`, href: `${cfg.route}?q=${q}` });
    });
  }
  for (const a of ARTIST_LIST) {
    if (match(`${a.titleAr} ${a.nameAr} ${a.titleEn}`)) sections.push({ key: `sec:${a.slug}`, section: "قسم", title: a.titleAr, sub: a.subtitleAr, href: a.route });
    const lib = CLIENTS[a.slug]?.getLibrary();
    for (const s of lib?.songs ?? []) {
      if (match(`${s.title} ${s.versions.map((v) => v.label).join(" ")}`))
        hits.push({ key: `${a.slug}:${s.key}`, section: a.titleAr, title: s.title, sub: `${s.versions.length} تسجيل`, href: `${a.route}?q=${q}` });
    }
  }
  // Hits whose title itself matches come first, then those matched by cast / notes; section order kept.
  const tm = hits.map((h) => match(h.title));
  const order = hits.map((_, i) => i).sort((a, b) => Number(!tm[a]) - Number(!tm[b]) || a - b);
  const sorted = order.map((i) => hits[i]!);
  return [...sections, ...sorted].slice(0, limit);
}
