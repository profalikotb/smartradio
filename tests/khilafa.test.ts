import { describe, expect, it } from "vitest";
import { isYtId, KHILAFA, resumePoint, type KState } from "@/lib/khilafa";

const base: KState = { ids: ["aaaaaaaaaaa", "bbbbbbbbbbb", "ccccccccccc"], titles: {}, eps: {} };

describe("الخلافة الإسلامية في 1000 عام", () => {
  it("uses the official Ne3raf playlist", () => {
    expect(KHILAFA.playlistId).toBe("PL4-hDbT07cQB0NlnFwwWT3tfce-DjZaLI");
    expect(isYtId("iOx3p3Wft2Y")).toBe(true);
    expect(isYtId("bad id")).toBe(false);
  });
  it("resumes the same episode at the saved second, by id", () => {
    const s: KState = { ...base, ids: ["zzzzzzzzzzz", ...base.ids], eps: { bbbbbbbbbbb: { pos: 754, dur: 3600, at: 1 } }, last: { id: "bbbbbbbbbbb", index: 1, pos: 754, at: 1 } };
    expect(resumePoint(s)).toEqual({ index: 2, pos: 754 });
  });
  it("moves to the next episode after one finished", () => {
    const s: KState = { ...base, eps: { aaaaaaaaaaa: { pos: 0, dur: 3600, done: true, at: 1 } }, last: { id: "aaaaaaaaaaa", index: 0, pos: 0, at: 1 } };
    expect(resumePoint(s)).toEqual({ index: 1, pos: 0 });
    expect(resumePoint(base)).toBeNull();
  });
});

import { ASSAL_EISSA_SERIES, KHILAFA_SERIES } from "@/lib/khilafa";
describe("د. إبراهيم العسال مع إبراهيم عيسى", () => {
  it("official Takween episodes only, in series order, no duplicates", () => {
    const v = ASSAL_EISSA_SERIES.cfg.videos!;
    expect(v.map((x) => x.id).slice(0, 5)).toEqual(["jcpn3Ttv5W8", "HW30xyXw3nc", "48kOzo7fXXk", "68iU76s1VXY", "Qd8Lccd2LS0"]);
    expect(new Set(v.map((x) => x.id)).size).toBe(v.length);
    expect(v.every((x) => isYtId(x.id))).toBe(true);
    expect(ASSAL_EISSA_SERIES.getK().ids).toHaveLength(v.length);
    expect(KHILAFA_SERIES.cfg.playlistId).toBe(KHILAFA.playlistId);
  });
});

describe("العسال: new episodes from the channel feed", () => {
  it("appends only unknown ids, after the fixed list, and keeps them", () => {
    const S = ASSAL_EISSA_SERIES;
    const n = S.cfg.videos!.length;
    S.addFromFeed([{ id: "68iU76s1VXY", title: "dup" }, { id: "abcdefghijk", title: "حلقة جديدة مع د. إبراهيم العسال" }]);
    const k = S.getK();
    expect(k.ids).toHaveLength(n + 1);
    expect(k.ids.at(-1)).toBe("abcdefghijk");
    expect(k.titles["68iU76s1VXY"]).not.toBe("dup");
    S.addFromFeed([{ id: "abcdefghijk", title: "x" }]);
    expect(S.getK().ids).toHaveLength(n + 1);
  });
});

import { GHINAA_YT_SERIES } from "@/lib/khilafa";
describe("البرامج الغنائية الإذاعية (يوتيوب)", () => {
  it("lists the three official playlists once each", () => {
    const v = GHINAA_YT_SERIES.cfg.videos!;
    expect(v).toHaveLength(35);
    expect(new Set(v.map((x) => x.id)).size).toBe(35);
    expect(v.some((x) => x.title.includes("عزيزة ويونس"))).toBe(true);
    expect(v.every((x) => isYtId(x.id))).toBe(true);
    // Items with an audio copy moved to the audio section «البرامج الغنائية».
    expect(v.some((x) => x.title.includes("زارع المعروف"))).toBe(false);
  });
});

import { SERIALS_YT_SERIES } from "@/lib/khilafa";
describe("المسلسلات (يوتيوب): الفردوس المفقود", () => {
  it("has all 18 episodes in order, once each", () => {
    const v = SERIALS_YT_SERIES.cfg.videos!.filter((x) => x.title.startsWith("الفردوس المفقود"));
    expect(v).toHaveLength(18);
    v.forEach((x, i) => expect(x.title).toContain(`الحلقة ${i + 1} من 18`));
    expect(new Set(SERIALS_YT_SERIES.cfg.videos!.map((x) => x.id)).size).toBe(SERIALS_YT_SERIES.cfg.videos!.length);
  });
});

describe("دماء على الصحراء · عصر الحب · قشتمر", () => {
  const v = SERIALS_YT_SERIES.cfg.videos!;
  it("has every episode in order", () => {
    for (const [name, total] of [["دماء على الصحراء", 51], ["عصر الحب", 30], ["قشتمر", 29]] as const) {
      const eps = v.filter((x) => x.title.startsWith(name) && /الحلقة \d+ من/.test(x.title));
      expect(eps.map((x) => Number(/الحلقة (\d+)/.exec(x.title)![1]))).toEqual(Array.from({ length: total }, (_, i) => i + 1));
    }
  });
});

describe("عجبي · مش معقول", () => {
  const v = SERIALS_YT_SERIES.cfg.videos!;
  it("has the Hassan Abdeen episodes", () => {
    expect(v.filter((x) => x.title.startsWith("عجبي – بطولة حسن عابدين")).length).toBeGreaterThanOrEqual(7);
    expect(v.filter((x) => x.title.startsWith("مش معقول")).length).toBeGreaterThanOrEqual(20);
    expect(new Set(v.map((x) => x.id)).size).toBe(v.length);
  });
});

import { IMAM_CAMERA_SERIES } from "@/lib/khilafa";
import { groupVideos } from "@/lib/yt/group";
describe("الكاميرا الخفية – حسين الإمام", () => {
  it("has the three shows, unique videos", () => {
    const v = IMAM_CAMERA_SERIES.cfg.videos!;
    expect(new Set(v.map((x) => x.id)).size).toBe(v.length);
    const g = groupVideos(v.map((x, i) => ({ id: x.id, i, title: x.title })));
    expect(g.map((x) => x.name)).toEqual(["حسين على الهوا", "حسين في الاستديو", "ما تيجي أقولك"]);
    expect(v.some((x) => /[|�]/.test(x.title))).toBe(false);
  });
});
