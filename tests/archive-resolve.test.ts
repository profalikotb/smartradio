import { describe, it, expect, vi } from "vitest";
vi.mock("@/lib/api", () => ({
  apiFetch: vi.fn(async () =>
    new Response(JSON.stringify({ tracks: [
      { url: "https://archive.org/download/ItemA/a1.mp3", label: "a1", seconds: 1200 },
      { url: "https://archive.org/download/ItemA/a2.mp3", label: "a2", seconds: 900 },
      { url: "https://archive.org/download/ItemB/b.mp3", label: "b", seconds: 3000 },
    ] }), { status: 200 }),
  ),
}));
import { createCollection } from "@/lib/collections";

describe("archive-backed collection episodes", () => {
  it("resolves items into parts split by item", async () => {
    const c = createCollection({
      slug: "tst", route: "/tst", prefix: "tst:", item: "ItemA", file: () => "", titleAr: "ت", titleEn: "t", subAr: "", subEn: "", mark: "", sourceNameAr: "", storeKeys: ["tst:v1", "tst"],
      songs: [{ n: 1, title: "أ", singer: "", archive: "ItemA" }, { n: 2, title: "ب", singer: "", archive: "ItemB" }],
    });
    expect(c.idsOf(c.cfg.songs[0]!)).toEqual(["tst-1"]);
    await c.prepare();
    expect(c.idsOf(c.cfg.songs[0]!)).toEqual(["tst-1.1", "tst-1.2"]);
    expect(c.idsOf(c.cfg.songs[1]!)).toEqual(["tst-2"]);
    expect(c.progressOf(c.cfg.songs[0]!, { episodes: {} } as never).total).toBe(2100);
  });
});
