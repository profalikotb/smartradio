import { editDistance, normalize } from "./normalize";

/**
 * Tolerant Arabic/Latin matching for the in-app lists and the global search:
 * every query word must appear somewhere (any order); «ال»/«و»/«بال»/«لل» prefixes, spacing
 * («عبدالوهاب» = «عبد الوهاب»), hamza/ta-marbuta/alef-maqsura and diacritics are ignored,
 * and one typo is forgiven in words of 5+ letters.
 */
const PREFIX = /^(?:وال|بال|فال|كال|لل|ال|و)(?=..)/;

function variants(w: string): string[] {
  const out = new Set([w]);
  const s = w.replace(PREFIX, "");
  out.add(s);
  if (s.length > 3 && /ه$/.test(s)) out.add(s.slice(0, -1)); // «تمثيليه» ~ «تمثيلي»
  return [...out].filter((x) => x.length >= 1);
}

export interface Matcher {
  (text: string): boolean;
  empty: boolean;
}

export function makeMatcher(query: string): Matcher {
  const nq = normalize(query);
  const words = nq.split(" ").filter(Boolean);
  const joined = nq.replace(/ /g, "");
  const m = ((text: string) => {
    if (!words.length) return true;
    const h = normalize(text);
    if (!h) return false;
    const hs = h.replace(/ /g, "");
    if (joined.length >= 3 && hs.includes(joined)) return true;
    let hw: string[] | undefined;
    return words.every((w) => {
      const vs = variants(w);
      if (vs.some((v) => h.includes(v) || (v.length >= 3 && hs.includes(v)))) return true;
      if (w.length < 5) return false;
      hw ??= h.split(" ").map((x) => x.replace(PREFIX, ""));
      const core = w.replace(PREFIX, "");
      return hw.some((x) => Math.abs(x.length - core.length) <= 1 && editDistance(x, core, 1) <= 1);
    });
  }) as Matcher;
  m.empty = !words.length;
  return m;
}
