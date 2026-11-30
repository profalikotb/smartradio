import { describe, expect, it } from "vitest";
import { OCTOBER_SONGS, octUrl, OCTOBER_SOURCE } from "@/lib/october";

describe("أغاني نصر أكتوبر", () => {
  it("points at real files of the archive item", () => {
    expect(OCTOBER_SOURCE).toBe("https://archive.org/details/Album_Wataniyat_Songs");
    expect(octUrl(9)).toBe("https://archive.org/download/Album_Wataniyat_Songs/Mazagna_com_9.mp3");
    const ns = OCTOBER_SONGS.map((s) => s.n);
    expect(new Set(ns).size).toBe(ns.length);
    expect(ns.every((n) => n >= 1 && n <= 299)).toBe(true);
    expect(OCTOBER_SONGS.map((s) => s.title)).toContain("عاش اللي قال");
  });
});

import { WATANIYAT, WATANIYAT_SONGS } from "@/lib/october";
describe("وطنيات أم كلثوم وعبد الحليم وشادية", () => {
  it("has the three singers, unique files from the same item", () => {
    const ns = WATANIYAT_SONGS.map((s) => s.n);
    expect(new Set(ns).size).toBe(ns.length);
    for (const sg of WATANIYAT.cfg.singers!) expect(WATANIYAT_SONGS.some((s) => s.singer.includes(sg))).toBe(true);
    expect(WATANIYAT.url(22)).toBe("https://archive.org/download/Album_Wataniyat_Songs/Mazagna_com_22.mp3");
    expect(WATANIYAT.epId(22)).toBe("wataniyat-22");
  });
});

import { LAUGH, LAUGH_SONGS } from "@/lib/october";
describe("ساعة لقلبك", () => {
  it("lists the 129 recordings of the archive item with exact file names", () => {
    expect(LAUGH_SONGS).toHaveLength(129);
    expect(new Set(LAUGH_SONGS.map((s) => s.file)).size).toBe(129);
    expect(LAUGH.urlOf(LAUGH_SONGS[0]!)).toBe("https://archive.org/download/LaughHour_Radio_Of_Cairo/0004_64kb.mp3");
    expect(LAUGH_SONGS.find((s) => s.file === "bakheel_64kb.mp3")?.title).toBe("البخيل");
    expect(LAUGH.cfg.category).toBe("culture");
  });
});
