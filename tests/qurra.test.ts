import { describe, expect, it } from "vitest";
import { buildLibrary } from "@/lib/umm/parse";
import { BASIT_PARSE, HUSARY_PARSE, ISMAIL_PARSE, MINSHAWI_PARSE, QURRA_MISC } from "@/lib/umm/qurra";
import { ARTISTS } from "@/lib/umm/artists";

const g = (P: typeof ISMAIL_PARSE, t: string) => P.group!(t);

describe("كبار القرّاء: grouping by surah", () => {
  it("reads the uploaders' title styles", () => {
    expect(g(ISMAIL_PARSE, "0130-الاحزاب 38-48 المغرب_uP_bY_mUSLEm")?.song).toBe("سورة الأحزاب");
    expect(g(ISMAIL_PARSE, "1000-ق 31-45 الحاقة 1-24 الاسكندرية 1964_uP_bY_mUSLEm")?.song).toBe("سورة ق");
    expect(g(MINSHAWI_PARSE, "097-1-2 يوسف 1- 24 من مسجد الحسين - نسخة صدى-uP_bY_mUSLEm.eTTounssi")?.song).toBe("سورة يوسف");
    expect(g(MINSHAWI_PARSE, "الأنعام، ليبيا 1956")?.song).toBe("سورة الأنعام");
    expect(g(HUSARY_PARSE, "009 - At-Tawba")?.song).toBe("سورة التوبة");
    expect(g(BASIT_PARSE, "0091-Ahzab (21-48)_1966_South Africa_HQ_uP_bY_mUSLEm")).toBeNull();
    expect(g(BASIT_PARSE, "0264-اذان (2)_uP_bY_mUSLEm")).toBeNull();
    expect(g(MINSHAWI_PARSE, "قصار السور 3")?.song).toBe(QURRA_MISC);
  });
  it("keeps one copy of a recording uploaded twice", () => {
    const src = { key: "a", item: "a", name: "a", url: "", kind: "mixed" as const };
    const f = (name: string, title: string, length: string) => ({ name, title, length, source: "original", format: "VBR MP3" });
    const lib = buildLibrary([{ source: src, files: [f("1.mp3", "0001-يوسف 2_uP_bY_mUSLEm", "2600.92"), f("2.mp3", "0002-يوسف 2 (2)_uP_bY_mUSLEm", "2600.92"), f("3.mp3", "0003-يوسف الكويت_uP_bY_mUSLEm", "1500")] }] as never, new Date(), BASIT_PARSE);
    expect(lib.songs[0]!.versions).toHaveLength(2);
  });
  it("registers the five reciters as Quran sections", () => {
    for (const k of ["ismail", "minshawi", "basit", "husary", "shoaisha"] as const) {
      expect(ARTISTS[k].quran).toBe(true);
      expect(ARTISTS[k].sources.length).toBeGreaterThan(0);
    }
  });
});
