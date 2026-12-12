import { describe, expect, it } from "vitest";
import { makeMatcher } from "@/lib/search/match";
import { searchContent } from "@/lib/search/content";

describe("tolerant matcher", () => {
  const m = (q: string, t: string) => makeMatcher(q)(t);
  it("any word order, articles, spacing, spelling variants, one typo", () => {
    expect(m("الشعراوي شاهد", "شاهد على العصر: الشيخ محمد متولي الشعراوي")).toBe(true);
    expect(m("عبدالوهاب", "محمد عبد الوهاب")).toBe(true);
    expect(m("الشعراوى", "الشيخ محمد متولي الشعراوي")).toBe(true);
    expect(m("مصطفي محمود", "د. مصطفى محمود")).toBe(true);
    expect(m("زيارة لمكتبه", "زيارة لمكتبة فلان")).toBe(true);
    expect(m("الف ليله", "ألف ليلة وليلة")).toBe(true);
    expect(m("المسيرى", "د. عبد الوهاب المسيري")).toBe(true);
    expect(m("شهرذاد", "أحلام شهرزاد")).toBe(true);
    expect(m("وطنيات", "الأغاني الوطنية")).toBe(false);
    expect(m("كوكب", "سمارة")).toBe(false);
  });
});

describe("global search covers the sections", () => {
  const titles = (q: string) => searchContent(q, 500).map((h) => `${h.section}|${h.title}`);
  it("finds serials by actor, Shahed episodes, Qutuf topics, YouTube items and sections", () => {
    expect(titles("فؤاد المهندس").some((t) => t.startsWith("المسلسلات الإذاعية|"))).toBe(true);
    expect(titles("الشعراوي").some((t) => t.includes("شاهد على العصر"))).toBe(true);
    expect(titles("زارع المعروف").length).toBeGreaterThan(0);
    expect(titles("قال الفيلسوف")[0]).toContain("قسم|قال الفيلسوف");
    expect(titles("شنبو")).toContain("المسلسلات الإذاعية|شنبو في المصيدة");
  });
});
