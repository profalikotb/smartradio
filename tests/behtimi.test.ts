import { describe, expect, it } from "vitest";
import { buildLibrary, fixMojibake } from "@/lib/umm/parse";
import { BEHTIMI_PARSE, behtimiGroup, BEHTIMI_MISC } from "@/lib/umm/behtimi";
import { ARTISTS } from "@/lib/umm/artists";

describe("الشيخ البهتيمي", () => {
  it("groups recitations by surah and drops non-tajweed", () => {
    expect(behtimiGroup("alkabbah.com003 - ابراهيم 31-48 مسجد الحسين")).toEqual({ song: "سورة إبراهيم", detail: "31-48 مسجد الحسين" });
    expect(behtimiGroup("005 - إبراهيم 31-48 مسجد الامام الحسين عام 1961م")?.song).toBe("سورة إبراهيم");
    expect(behtimiGroup("الاسراء3 نادره")?.song).toBe("سورة الإسراء");
    expect(behtimiGroup("فطر 1-15 استديو")?.song).toBe("سورة فاطر");
    expect(behtimiGroup("محمد 7-23 استديو")?.song).toBe("سورة محمد");
    expect(behtimiGroup("القصار 1")?.song).toBe(BEHTIMI_MISC);
    expect(behtimiGroup("البرده")).toBeNull();
    expect(behtimiGroup("حلقة الجزيره الوثائقيه")).toBeNull();
    expect(behtimiGroup("Al Kahf Al")).toBeNull();
  });
  it("repairs cp1256 mojibake titles", () => {
    expect(fixMojibake("ÇáÃÍÒÇÈ 45 - 54")).toBe("الأحزاب 45 - 54");
    expect(fixMojibake("سورة النمل")).toBe("سورة النمل");
    expect(fixMojibake("Unknown")).toBe("Unknown");
  });
  it("keeps one copy of a recording uploaded to several items", () => {
    const src = (k: string) => ({ key: k, item: k, name: k, url: "", kind: "mixed" as const });
    const f = (name: string, title: string, length: string) => ({ name, title, length, source: "original", format: "VBR MP3" });
    const lib = buildLibrary(
      [
        { source: src("a"), files: [f("1.mp3", "يوسف 1-22 مسجد السيدة زينب 1968", "1700.5")] },
        { source: src("b"), files: [f("x.mp3", "alkabbah.com9 - يوسف 1-22", "1701.2"), f("y.mp3", "alkabbah.com10 - يوسف 23-40", "1500")] },
      ] as never,
      new Date(),
      BEHTIMI_PARSE,
    );
    expect(lib.songs).toHaveLength(1);
    expect(lib.songs[0]!.versions).toHaveLength(2);
  });
  it("is a Quran section without a live radio", () => {
    expect(ARTISTS.behtimi.quran).toBe(true);
    expect(ARTISTS.behtimi.liveId).toBe("");
    expect(ARTISTS.behtimi.sources.length).toBe(6);
  });
});
