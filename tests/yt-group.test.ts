import { describe, expect, it } from "vitest";
import { groupVideos } from "@/lib/yt/group";
import { SERIALS_YT_SERIES } from "@/lib/khilafa";

describe("groupVideos", () => {
  it("groups by serial, lifts cast and source, shortens episode labels", () => {
    const g = groupVideos([
      { id: "a", i: 0, title: "الزهور تتفتح في الخريف (تمثيلية · قناة الإذاعة المصرية)" },
      { id: "b", i: 1, title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 1 من 51 · 13 د (الإذاعة المصرية)" },
      { id: "c", i: 2, title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 2 من 51 · 14 د (الإذاعة المصرية)" },
    ]);
    expect(g.map((x) => x.name)).toEqual(["الزهور تتفتح في الخريف", "دماء على الصحراء"]);
    expect(g[0]!.source).toBe("تمثيلية · قناة الإذاعة المصرية");
    expect(g[1]!.sub).toBe("عبد الله غيث، كريمة مختار");
    expect(g[1]!.source).toBe("الإذاعة المصرية");
    expect(g[1]!.eps.map((e) => e.label)).toEqual(["الحلقة 1", "الحلقة 2"]);
    expect(g[1]!.eps[0]!.meta).toBe("13 د");
  });
  it("serials page: every video lands in a named group", () => {
    const v = SERIALS_YT_SERIES.cfg.videos!;
    const g = groupVideos(v.map((x, i) => ({ id: x.id, i, title: x.title })));
    expect(g.reduce((a, x) => a + x.eps.length, 0)).toBe(v.length);
    expect(g.map((x) => x.name)).toEqual(expect.arrayContaining(["عجبي", "مش معقول", "قشتمر", "دماء على الصحراء"]));
    const agaby = g.find((x) => x.name === "عجبي")!;
    expect(new Set(agaby.eps.map((e) => e.section))).toEqual(new Set(["بطولة حسن عابدين وخيرية أحمد", "بطولة يحيى الفخراني وخيرية أحمد"]));
    const mesh = g.find((x) => x.name === "مش معقول")!;
    expect(mesh.eps[0]!.section).toBe("بطولة حسن عابدين");
    expect(g.length).toBeLessThan(15);
  });
});
