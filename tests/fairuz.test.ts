import { describe, expect, it } from "vitest";
import { buildLibrary, FAIRUZ_PARSE, identify, type IaFile } from "@/lib/umm/parse";
import { ARTISTS, artistOf, FAIRUZ_SOURCES } from "@/lib/umm/artists";
import { catalogById } from "@/lib/catalog";

const f = (name: string, extra: Partial<IaFile> = {}): IaFile => ({ name, source: "original", format: "VBR MP3", length: "240", ...extra });
const id = (n: string) => identify(f(n), new Map(), FAIRUZ_PARSE);

describe("Fairuz file names (as on archive.org)", () => {
  it("strips the singer name and album tags", () => {
    expect(id("فيروز - احترف الحزن والإنتظار أغاني الحنين ( Fairuz ).mp3")!.song).not.toMatch(/فيروز|الحنين|Fairuz/i);
    expect(id("فيروز - احترف الحزن والإنتظار أغاني الحنين ( Fairuz ).mp3")!.song).toContain("الحزن");
    expect(id("سكن الليل.mp3")!.song).toBe("سكن الليل");
  });
  it("maps CamelCase transliterations to Arabic titles", () => {
    expect(id("Fairouz-BhebakMaBaarif.mp3")!.song).toBe("بحبك ما بعرف");
    expect(id("Fairouz-AatenyElNayWaGhany.mp3")!.song).toBe("أعطني الناي وغنِّ");
  });
  it("skips medleys", () => {
    expect(id("The Best Of Fairuz.mp3")).toBeNull();
  });
  it("builds a library and wires the section", () => {
    const lib = buildLibrary([{ source: ARTISTS.fairuz.sources[0]!, files: [f("شادي.mp3"), f("Fairouz-Shady.mp3")] }], new Date(), FAIRUZ_PARSE);
    expect(lib.songs.length).toBeGreaterThan(0);
    expect(artistOf("fairuz:s:x")?.slug).toBe("fairuz");
    expect(catalogById.get("fairuz-live")).toBeTruthy();
  });
});

describe("فيروز – بكتب اسمك يا حبيبي", () => {
  it("is taken alone from its mixed upload and titled cleanly", () => {
    const src = ARTISTS.fairuz.sources.find((s) => s.key === "bektob")!;
    expect(src.only!.test("بكتب اسمك يا حبيبي - فيروز _ Bektoub Esmak Ya Habiby  - Fairuz(MP3_160K).mp3")).toBe(true);
    expect(src.only!.test("Konna Netlaka(MP3_160K).mp3")).toBe(false);
    const f = { name: "بكتب اسمك يا حبيبي - فيروز _ Bektoub Esmak Ya Habiby  - Fairuz(MP3_160K).mp3", title: "بكتب اسمك يا حبيبي - فيروز | Bektoub Esmak Ya Habiby - Fairuz", source: "original", format: "VBR MP3", length: "275.57" } as IaFile;
    const r = identify(f, new Map(), FAIRUZ_PARSE)!;
    expect(r.song).toBe("بكتب اسمك يا حبيبي");
    expect(r.detail).not.toMatch(/Bektoub|فيروز|\|/);
  });
});

describe("فيروز – أنا وشادي", () => {
  it("single file, tidy title", () => {
    const src = ARTISTS.fairuz.sources.find((s) => s.key === "shadi")!;
    expect(src.only!.test("Ana_We_Shadi.mp3")).toBe(true);
    const r = identify({ name: "Ana_We_Shadi.mp3", title: src.title, source: "original", format: "VBR MP3", length: "155.83" } as IaFile, new Map(), FAIRUZ_PARSE)!;
    expect(r.song).toBe("أنا وشادي");
  });
});

import { sourcesVersion } from "@/lib/umm/client";
describe("library cache busting", () => {
  it("version changes when sources change", () => {
    const a = sourcesVersion(ARTISTS.fairuz);
    const b = sourcesVersion({ ...ARTISTS.fairuz, sources: ARTISTS.fairuz.sources.slice(1) });
    expect(a).not.toBe(b);
  });
});

describe("Fairuz batch (16inteeer_gmail_MP3 + 160k singles)", () => {
  const id = (name: string, title = "") => identify({ name, title, source: "original", format: "VBR MP3", length: "200" } as never, new Map(), FAIRUZ_PARSE)?.song;
  it("strips «تحميل MP3», numbered copies and site prefixes", () => {
    expect(id("فيروز - وحدون - تحميل MP3.mp3")).toBe("وحدون");
    expect(id("فيروز - حبيتك تنسيت النوم - تحميل MP3_2.mp3")).toBe("حبيتك تنسيت النوم");
    expect(id("فيروز - يوم و يومين - تحميل MP3.mp3")).toBe("يوم و يومين");
    expect(id("Alarab_Fayrouz_Ragaen Ya Hawa.mp3", "www.alarab.net")).toBe("راجعين يا هوى");
    expect(id("اسامينا.mp3", "Tarabyon.com_Fairouz - 04 Asamina")).toBe("أسامينا");
  });
  it("lists the new sources, excluding the rehearsal take", () => {
    const z = FAIRUZ_SOURCES.find((s) => s.key === "zahra")!;
    expect(z.only!.test("فيروز - كيفك انت - بروفة - تحميل MP3.mp3")).toBe(false);
    expect(z.only!.test("فيروز - كيفك انت - تحميل MP3.mp3")).toBe(true);
    // Mislabeled: «Ragaen Ya Hawa» is really «على جسر اللوزية»; «ورقه الاصفر» is the same file as «شهر ايلول».
    expect(z.only!.test("Alarab_Fayrouz_Ragaen Ya Hawa.mp3")).toBe(false);
    expect(z.only!.test("فيروز - ورقه الاصفر - تحميل MP3.mp3")).toBe(false);
    expect(FAIRUZ_SOURCES.find((s) => s.key === "rajeen")!.only!.test("Rajeen Ya Hawa(MP3_160K).mp3")).toBe(true);
    for (const k of ["sabah", "shatwiye", "netlaka", "rayt", "tayr"]) expect(FAIRUZ_SOURCES.find((s) => s.key === k)?.title).toBeTruthy();
  });
});
