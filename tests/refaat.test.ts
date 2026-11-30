import { describe, expect, it } from "vitest";
import { buildLibrary, type IaFile } from "@/lib/umm/parse";
import { REFAAT_MISC, REFAAT_PARSE, refaatGroup } from "@/lib/umm/refaat";
import { ARTISTS, artistOf } from "@/lib/umm/artists";
import { catalogById } from "@/lib/catalog";

const f = (name: string, title?: string): IaFile => ({ name, title, source: "original", format: "VBR MP3", length: "600" });

describe("الشيخ محمد رفعت", () => {
  it("files each recitation under its surah with the range as label", () => {
    expect(refaatGroup("002-آل عمران 33-51")).toEqual({ song: "سورة آل عمران", detail: "33-51" });
    expect(refaatGroup("الشيخ محمد رفعت - ما تيسر من سوره النساء الايات 58 79 128")?.song).toBe("سورة النساء");
    expect(refaatGroup("محمد رفعت - سورة الواقعة [الاية ١-٣٨]")).toEqual({ song: "سورة الواقعة", detail: "الاية 1-38" });
    expect(refaatGroup("001-آذان الشيخ محمد رفعت")?.song).toBe(REFAAT_MISC);
    expect(refaatGroup("سيرة حياة القارئ الشيخ محمد رفعت")).toBeNull();
  });
  it("builds the library in Mushaf order, extras last", () => {
    const lib = buildLibrary(
      [{ source: ARTISTS.refaat.sources[0]!, files: [f("010.mp3", "010-الإسراء 1-22"), f("002.mp3", "002-آل عمران 33-51"), f("001.mp3", "001-آذان الشيخ محمد رفعت"), f("035.mp3", "035-البقرة 44-73 والبلد")] }],
      new Date(),
      REFAAT_PARSE,
    );
    expect(lib.songs.map((s) => s.title)).toEqual(["سورة البقرة", "سورة آل عمران", "سورة الإسراء", REFAAT_MISC]);
  });
  it("is a religious section with a live-radio row", () => {
    expect(ARTISTS.refaat.quran).toBe(true);
    expect(artistOf("refaat:s:x")?.slug).toBe("refaat");
    expect(catalogById.get("refaat-live")).toBeTruthy();
  });
});
