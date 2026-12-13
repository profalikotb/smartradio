import { SURAHS } from "../surahs";
import type { ParseOpts } from "./parse";
import { quranGrouper, quranOrder } from "./refaat";

/**
 * «كبار القرّاء»: one parser for the mujawwad libraries of the great Egyptian reciters
 * (titles like «0130-الاحزاب 38-48 المغرب_uP_bY_mUSLEm», «097-1-2 يوسف 1- 24 من مسجد الحسين»,
 * «009 - At-Tawba»). Recordings are grouped by the first surah named, in Mushaf order; the same
 * recording uploaded twice is kept once; adhan, ibtihalat, talks and interviews are left out.
 */
export const QURRA_MISC = "تلاوات أخرى";

const NOISE =
  /_?u[pP]_?b[yY]_?m[uU][sS][lL][eE]m(?:\.?e?t+ounss?i)?|-?up_by_muslem\S*|\.?e?TTounss?i|www\.\S+|alkabbah\S*|رفعها\s+\S+(?:\s+\S+)?|نسخ[ةه]\s+(?:منقا[ةه]|منقح[ةه]|اصلي[ةه]|أصلي[ةه]|اخرى|أخرى|صدى)/gi;
const NOT_TILAWA = /اذان|أذان|الأذان|ابتهال|توشيح|تواشيح|يحكي|يحكى|حوار|لقاء|حديث\s+(?:مع|عن)|برنامج|سير[ةه]\s+حيا[ةه]|دعاء\s+ختم|نشيد|قصيد[ةه]/;

/** «009 - At-Tawba» → «سورة التوبة» (complete-mushaf uploads named by surah number). */
function numbered(t: string): string {
  const m = /^\s*(\d{3})(?:\s*[-–.]\s*[A-Za-z'-]|\s*$)/.exec(t);
  if (!m) return t;
  const n = Number(m[1]);
  return n >= 1 && n <= 114 ? `سورة ${SURAHS[n - 1]} (المصحف المجود)` : t;
}

export function makeQurraParse(name: RegExp): ParseOpts {
  const grouper = quranGrouper(name, QURRA_MISC, NOT_TILAWA);
  const group = (title: string) => {
    let t = numbered(title)
      .replace(NOISE, " ")
      .replace(/[،,+]/g, " ")
      .replace(/ابرهيم/g, "ابراهيم")
      .replace(/(^|\s)اخر(?=[\u0621-\u064A]{3})/g, "$1اخر ")
      .replace(/عمرام/g, "عمران")
      .replace(/الاتفال/g, "الانفال")
      .replace(/^\s*\d{1,4}(?:\s*-\s*\d{1,3}){0,2}\s*[-.]\s*/, "") // «097-1-2 » / «0130-»
      .replace(/([ء-ي])(\d)/g, "$1 $2")
      .replace(/(^|\s)(ق|ص)(?=\s+(?:\d|[ء-ي]))/g, "$1سورة $2")
      .replace(/(^|\s)محمد(?=\s*\d)/g, "$1سورة محمد")
      .replace(/\s+/g, " ")
      .trim();
    if (!t) return null;
    const g = grouper(t);
    if (g && g.song === QURRA_MISC && !/[ء-ي]{3}/.test(g.detail)) return null; // nothing readable left
    return g;
  };
  return {
    translit: [],
    stripPrefix: /^$/,
    exclude: NOT_TILAWA,
    group,
    order: quranOrder(QURRA_MISC),
    dedupeSeconds: 2,
    fixMojibake: true,
    groupRawTitles: true,
  };
}

export const ISMAIL_PARSE = makeQurraParse(/(?:الشيخ\s+)?مصطفى\s+[إا]سماعيل|mustafa\s+ismaii?l/gi);
export const MINSHAWI_PARSE = makeQurraParse(/(?:الشيخ\s+)?(?:محمد\s+)?صديق\s+المنشاو[يى]|(?:الشيخ\s+)?المنشاو[يى]/gi);
export const BASIT_PARSE = makeQurraParse(/(?:الشيخ\s+)?عبد\s*الباسط(?:\s+عبد\s*الصمد)?/gi);
export const HUSARY_PARSE = makeQurraParse(/(?:الشيخ\s+)?(?:محمود\s+خليل\s+)?الحصر[يى]/gi);
export const SHOAISHA_PARSE = makeQurraParse(/(?:الشيخ\s+)?أ?ابو\s+العينين\s+شعيشع|شعيشع/gi);
