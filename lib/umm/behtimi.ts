import type { ParseOpts } from "./parse";
import { quranGrouper, quranOrder } from "./refaat";

/**
 * Sheikh Kamel Youssef El-Behtimi: titles like «alkabbah.com002 - ابراهيم 31-48 مسجد الحسين»,
 * «005 - إبراهيم 31-48 مسجد الامام الحسين عام 1961م» → grouped by surah (Mushaf order); the same recording
 * uploaded to several items is kept once (dedupeSeconds).
 */
export const BEHTIMI_MISC = "تلاوات أخرى";
const NAME = /alkabbah\.com\s*\d*|www\.kamilyusuf\.org|(?:فضيل[ةه]\s+)?(?:القار[ئي]\s+)?(?:الشيخ\s+|للشيخ\s+)?كامل\s+يوسف\s+البهتيم[يى]|(?:الشيخ\s+|للشيخ\s+)?البهتيم[يى]|kamil\s+yusuf|bahtimi|tilawat|نسخ[ةه]\s+أصلي[ةه]|نسخ[ةه]\s+اصلي[ةه]/gi;

/** Not tajweed: adhan, ibtihalat / qasaid, documentaries. */
const NOT_TILAWA = /ابتهال|توشيح|حوار|لقاء|برنامج|سير[ةه]|حلق[ةه]|حلقتين|الاذان|الأذان|البرد[ةه]|اهواكى|اهواكي|رسول الحق|سريت من حرم|شهدت على|فؤاد[ىي]|مصطفى اسماعيل|يا راحلين/;
const grouper = quranGrouper(NAME, BEHTIMI_MISC, NOT_TILAWA);

export function behtimiGroup(title: string): { song: string; detail: string } | null {
  const t = title
    .replace(/([\u0621-\u064A])(\d)/g, "$1 $2") // «الاسراء3» → «الاسراء 3»
    .replace(/(^|\s)فطر(?=\s|$)/g, "$1فاطر")
    .replace(/(^|\s)محمد(?=\s*\d)/g, "$1سورة محمد");
  const g = grouper(t);
  // Latin-only names that name no surah carry nothing useful.
  if (g && g.song === BEHTIMI_MISC && !/[\u0621-\u064A]/.test(g.detail.replace(/نسخ[ةه]\s*\d+/g, ""))) return null;
  return g;
}

export const BEHTIMI_PARSE: ParseOpts = {
  translit: [],
  stripPrefix: /^$/,
  exclude: NOT_TILAWA,
  group: behtimiGroup,
  order: quranOrder(BEHTIMI_MISC),
  dedupeSeconds: 2,
  fixMojibake: true,
};
