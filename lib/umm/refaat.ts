import { SURAHS } from "../surahs";
import { normalize } from "../search/normalize";
import type { ParseOpts } from "./parse";

/**
 * Sheikh Mohamed Refaat: archive titles are free text («الإسراء 1-21 مسجد الحسين 1937»,
 * «الشيخ محمد رفعت سوره الكهف ابداع فوق الوصف»). Each recording is filed under the first surah it names
 * (Mushaf order); the rest of the title becomes the recording's label. Adhan, tawasheeh and
 * unnamed selections go to one group at the end. Biographies / talks are skipped.
 */
export const REFAAT_MISC = "الأذان والتواشيح وتلاوات مختارة";
const NAME = /(?:فضيل[ةه]\s+)?(?:القار[ئي]\s+)?(?:الشيخ\s+|للشيخ\s+|الاستاذ\s+|الأستاذ\s+)?محمد\s+رفعت|mohamm?ed\s+refaa?t|shaikh|quran karim/gi;
const NOISE = /ما\s*تيسر\s+من(?:\s+سور[ةه]?)?|من\s+سور[ةه]?(?=\s)|سور[ةه]|رحم[هة]\s*الله|رحمة الله|جود[ةه]\s+عالي[ةه]|\bHD\b|بـ*صوت|تلاو[ةه]|احمد عبده ومدارس التلاو[ةه]|محمد الشرقاوي|[.…]{2,}|[_$|]+/gi;

const SN = SURAHS.map((s, i) => ({ i, ar: s, n: normalize(s).split(" ") }));
const AMBIG = new Set(["ص", "ق", "محمد"]);

function findSurah(title: string): { i: number; at: number; len: number } | null {
  const toks = normalize(title).split(" ");
  let best: { i: number; at: number; len: number } | null = null;
  for (let t = 0; t < toks.length; t++) {
    for (const s of SN) {
      const w = s.n;
      const hit = w.every((x, k) => {
        const tok = toks[t + k] ?? "";
        return tok === x || (k === 0 && tok === "و" + x);
      });
      if (!hit) continue;
      // Short / common words only count after «سورة».
      if (AMBIG.has(s.ar) && !/^سور[هة]?$/.test(toks[t - 1] ?? "")) continue;
      if (!best || t < best.at || (t === best.at && w.length > best.len)) best = { i: s.i, at: t, len: w.length };
    }
    if (best) break;
  }
  return best;
}

function tidy(s: string): string {
  return s
    .replace(/[\u064B-\u0652]/g, "")
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(NAME, " ")
    .replace(NOISE, " ")
    .replace(/[()\[\]{}]/g, " ")
    .replace(/\s+/g, " ")
    .replace(/^[-–—،,:\s]+|[-–—،,:\s]+$/g, "")
    .trim();
}

/** Drop stray punctuation tokens and dangling «من», shorten long labels. */
function finish(s: string): string {
  const d = s
    .split(" ")
    .filter((t) => t && !/^[-–—.،,:;!?]+$/.test(t))
    .join(" ")
    .replace(/(^|\s)من$/, "")
    .replace(/^[-–—،,.\s]+|[-–—،,.\s]+$/g, "")
    .trim();
  return d.length > 70 ? d.slice(0, 68) + "…" : d;
}

/** Group a reciter's recordings by the first surah named (Mushaf order); unnamed ones go to `misc`. */
export function quranGrouper(name: RegExp, misc: string, skip = /سير[ةه] حيا[ةه]|قص[ةه] حيا[ةه]|يرويها|حوار|لقاء|برنامج/) {
  const tidyN = (s: string) => tidy(s.replace(name, " "));
  return (title: string): { song: string; detail: string } | null => {
    const raw = title.replace(/^\s*\d{1,3}\s*[-.]\s*/, "").replace(name, " ");
    if (skip.test(raw)) return null;
    const s = findSurah(raw);
    if (!s) return { song: misc, detail: finish(tidyN(raw)) };
    return { song: `سورة ${SURAHS[s.i]}`, detail: cutSurah(tidyN(raw), s.i) };
  };
}

export function quranOrder(misc: string) {
  return (songTitle: string): number => {
    if (songTitle === misc) return 999;
    const i = SURAHS.indexOf(songTitle.replace(/^سورة /, "") as (typeof SURAHS)[number]);
    return i >= 0 ? i : 998;
  };
}

function cutSurah(tidied: string, si: number): string {
  const toks = tidied.split(" ");
  const nt = toks.map((t) => normalize(t));
  const target = SN[si]!.n;
  let cut = -1;
  for (let t = 0; t < nt.length && cut < 0; t++) if (target.every((x, k) => nt[t + k] === x || (k === 0 && nt[t + k] === "و" + x))) cut = t;
  return finish((cut >= 0 ? [...toks.slice(0, cut), ...toks.slice(cut + target.length)] : toks).join(" "));
}

export function refaatGroup(title: string): { song: string; detail: string } | null {
  const raw = title.replace(/^\s*\d{1,3}\s*[-.]\s*/, "");
  if (/سير[ةه] حيا[ةه]|قص[ةه] حيا[ةه]|يرويها|حوار|لقاء|برنامج/.test(raw)) return null;
  const s = findSurah(raw.replace(NAME, " "));
  if (!s) {
    const d = tidy(raw);
    return { song: REFAAT_MISC, detail: finish(d) };
  }
  // Remove the matched surah name (first occurrence) from the label.
  const toks = tidy(raw).split(" ");
  const nt = toks.map((t) => normalize(t));
  const target = SN[s.i]!.n;
  let cut = -1;
  for (let t = 0; t < nt.length && cut < 0; t++) if (target.every((x, k) => nt[t + k] === x || (k === 0 && nt[t + k] === "و" + x))) cut = t;
  const detail = finish((cut >= 0 ? [...toks.slice(0, cut), ...toks.slice(cut + target.length)] : toks).join(" "));
  return { song: `سورة ${SURAHS[s.i]}`, detail };
}

export function refaatOrder(songTitle: string): number {
  if (songTitle === REFAAT_MISC) return 999;
  const i = SURAHS.indexOf(songTitle.replace(/^سورة /, "") as (typeof SURAHS)[number]);
  return i >= 0 ? i : 998;
}

export const REFAAT_PARSE: ParseOpts = {
  translit: [],
  stripPrefix: /^$/,
  exclude: /سير[ةه] حيا[ةه]|قص[ةه] حيا[ةه]|يرويها/,
  group: refaatGroup,
  order: refaatOrder,
};
