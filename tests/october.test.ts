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
  it("groups the unique sketches into titled episodes with exact file names", () => {
    expect(LAUGH_SONGS).toHaveLength(13);
    const files = LAUGH_SONGS.flatMap((e) => e.parts!.map((p) => p.file));
    expect(files).toHaveLength(74);
    expect(new Set(files).size).toBe(74);
    expect(LAUGH_SONGS.every((e) => e.title && e.parts!.every((p) => p.title && p.dur > 30))).toBe(true);
    expect(LAUGH.idsOf(LAUGH_SONGS[0]!)[0]).toBe("laugh-1.1");
    expect(LAUGH.songOf("laugh-1.3")?.title).toBe(LAUGH_SONGS[0]!.title);
    expect(LAUGH.cfg.category).toBe("culture");
  });
});

import { ZEKRAYAT, ZEKRAYAT_SONGS } from "@/lib/october";
describe("حديث الذكريات", () => {
  it("one episode per guest, real archive files, encoded URLs", () => {
    expect(ZEKRAYAT_SONGS.length).toBe(55);
    expect(new Set(ZEKRAYAT_SONGS.map((s) => s.title)).size).toBe(55);
    const shadia = ZEKRAYAT_SONGS.find((s) => s.title === "شادية")!;
    expect(shadia.parts![0]!.item).toBe("01._20190802_20190802_1725");
    expect(ZEKRAYAT.cfg.category).toBe("culture");
  });
});

import { SHAHED, SHAHED_SONGS } from "@/lib/october";
describe("شاهد على العصر", () => {
  it("one entry per guest; two-part interviews kept together", () => {
    expect(SHAHED_SONGS.length).toBe(50);
    expect(new Set(SHAHED_SONGS.map((s) => s.title)).size).toBe(50);
    const z = SHAHED_SONGS.find((s) => s.title === "د. أحمد زويل")!;
    expect(z.parts).toHaveLength(2);
    expect(SHAHED.idsOf(z)).toHaveLength(2);
    expect(SHAHED_SONGS.every((s) => s.parts!.every((p) => p.dur > 300))).toBe(true);
  });
});

import { JAHIN, JAHIN_SONGS } from "@/lib/october";
describe("صلاح جاهين", () => {
  it("rubaiyat and radio programs, no other poets", () => {
    expect(JAHIN_SONGS.length).toBe(13);
    expect(JAHIN_SONGS.filter((s) => s.singer === "الرباعيات").length).toBe(5);
    expect(JAHIN_SONGS.some((s) => /حراجي|يا منة/.test(s.title))).toBe(false);
    expect(JAHIN.idsOf(JAHIN_SONGS[0]!)).toHaveLength(2);
  });
});

import { TASGEELAT, TASGEELAT_SONGS } from "@/lib/october";
describe("تسجيلات من زمن فات", () => {
  it("unique titled episodes with dd/MM/yyyy dates", () => {
    expect(TASGEELAT_SONGS.length).toBe(63);
    expect(new Set(TASGEELAT_SONGS.map((s) => s.title)).size).toBe(63);
    expect(TASGEELAT_SONGS.every((s) => !/\\d{4}-\\d\\d/.test(s.note ?? ""))).toBe(true);
    expect(TASGEELAT_SONGS.some((s) => /^حلقة \d\d\/\d\d\/\d{4}$/.test(s.note ?? ""))).toBe(true);
    expect(TASGEELAT.cfg.search).toBe(true);
  });
});

import { FATTAH, FATTAH_SONGS } from "@/lib/october";
describe("عبد الفتاح مصطفى", () => {
  it("four groups, Al-Aghani series as one multi-part entry", () => {
    expect(FATTAH_SONGS.length).toBe(27);
    for (const g of FATTAH.cfg.singers!) expect(FATTAH_SONGS.some((s) => s.singer === g)).toBe(true);
    const ag = FATTAH_SONGS.find((s) => s.title.startsWith("الأغاني للأصفهاني"))!;
    expect(FATTAH.idsOf(ag)).toHaveLength(149);
    expect(ag.parts!.at(-1)!.title).toBe("الحلقة 150");
  });
});

import { MAKTABA, MAKTABA_SONGS } from "@/lib/october";
describe("زيارة إلى مكتبة فلان", () => {
  it("one entry per guest, multi-part visits joined", () => {
    expect(MAKTABA_SONGS.length).toBe(49);
    expect(new Set(MAKTABA_SONGS.map((s) => s.title)).size).toBe(49);
    expect(MAKTABA.idsOf(MAKTABA_SONGS.find((s) => s.title === "الشاعر نزار قباني")!)).toHaveLength(2);
  });
});

import { QUTUF, QUTUF_SONGS } from "@/lib/october";
describe("قطوف الأدب من كلام العرب", () => {
  it("94 distinct titled episodes", () => {
    expect(QUTUF_SONGS.length).toBe(94);
    expect(new Set(QUTUF_SONGS.map((s) => s.title)).size).toBe(94);
    expect(new Set(QUTUF_SONGS.map((s) => s.parts![0]!.file)).size).toBe(94);
    expect(QUTUF.cfg.search).toBe(true);
  });
});


import { SHAHED_YT_SERIES, isYtId } from "@/lib/khilafa";
describe("شاهد على العصر: excerpt labels + YouTube episodes", () => {
  it("labels the short excerpts in شاهد على العصر only", () => {
    const short = SHAHED_SONGS.filter((s) => (s.parts ?? []).reduce((a, p) => a + p.dur, 0) < 1300);
    for (const s of short) expect(s.note, s.title).toBeTruthy();
    expect(ZEKRAYAT_SONGS.some((s) => s.note?.includes("مقتطف فقط"))).toBe(false);
  });
  it("lists only valid official video ids", () => {
    const v = SHAHED_YT_SERIES.cfg.videos!;
    expect(v).toHaveLength(8);
    for (const x of v) expect(isYtId(x.id)).toBe(true);
  });
});

import { SERIALS_SONGS } from "@/lib/serials";
describe("المسلسلات الإذاعية", () => {
  it("has unique complete serials with real files", () => {
    const titles = SERIALS_SONGS.map((s) => s.title);
    expect(new Set(titles).size).toBe(titles.length);
    expect(SERIALS_SONGS.length).toBeGreaterThan(90);
    for (const s of SERIALS_SONGS) {
      expect(s.parts?.length, s.title).toBeGreaterThan(0);
      for (const p of s.parts!) expect(p.dur, s.title).toBeGreaterThan(300);
      expect(s.title).not.toMatch(/موشيه|Sobibor|Y2meta|نسخة مجمعة/);
    }
    expect(titles).toContain("شنبو في المصيدة");
    expect(titles).toContain("سمارة");
  });
});

import { QAL_SONGS } from "@/lib/qal";
describe("قال الفيلسوف", () => {
  it("has unique topics and real files", () => {
    expect(QAL_SONGS.length).toBeGreaterThan(200);
    const t = QAL_SONGS.map((s) => s.title);
    expect(new Set(t).size).toBe(t.length);
    for (const s of QAL_SONGS) expect(s.parts![0]!.dur).toBeGreaterThan(120);
  });
});


import { GHINAA_SONGS } from "@/lib/ghinaa";
describe("البرامج الغنائية الإذاعية (صوت)", () => {
  it("has unique works in three groups with real files", () => {
    expect(GHINAA_SONGS.length).toBe(93);
    const t = GHINAA_SONGS.map((s) => s.title);
    expect(new Set(t).size).toBe(t.length);
    for (const s of GHINAA_SONGS) {
      expect(["برامج غنائية", "صور غنائية", "أوبريتات"]).toContain(s.singer);
      expect(s.parts![0]!.dur).toBeGreaterThan(120);
    }
    for (const x of ["زارع المعروف", "عواد باع أرضه", "وَعْد الحُر", "الشاطر حسن"]) expect(t).toContain(x);
  });
});

import { ZAKIREEN_SONGS } from "@/lib/zakireen";
describe("مع الذاكرين", () => {
  it("has 53 titled episodes plus dated broadcasts, unique titles, real files", () => {
    expect(ZAKIREEN_SONGS.filter((s) => s.singer === "الحلقات المعنونة")).toHaveLength(53);
    expect(ZAKIREEN_SONGS.length).toBeGreaterThan(140);
    const t = ZAKIREEN_SONGS.map((s) => s.title);
    expect(new Set(t).size).toBe(t.length);
    for (const s of ZAKIREEN_SONGS) expect(s.parts![0]!.dur).toBeGreaterThan(200);
  });
});

import { KELMETEEN_SONGS } from "@/lib/kelmeteen";
import { KELMETEEN_YT_SERIES } from "@/lib/khilafa";
describe("كلمتين وبس", () => {
  it("has each archive episode once, and the YouTube-only ones apart", () => {
    const t = KELMETEEN_SONGS.map((s) => s.title);
    expect(t).toHaveLength(36);
    expect(new Set(t).size).toBe(36);
    expect(t.filter((x) => x === "أضرار التدخين")).toHaveLength(1);
    const yt = KELMETEEN_YT_SERIES.cfg.videos!.map((v) => v.title.replace(" *", ""));
    for (const x of yt) expect(t).not.toContain(x);
  });
});

import { ELMIMAN_SONGS } from "@/lib/elmiman";
describe("العلم والإيمان", () => {
  it("has 184 episodes in broadcast order with unique titles", () => {
    expect(ELMIMAN_SONGS).toHaveLength(184);
    expect(new Set(ELMIMAN_SONGS.map((s) => s.title)).size).toBe(184);
    expect(ELMIMAN_SONGS[0]!.title).toBe("الجهاز العصبي");
    expect(ELMIMAN_SONGS[0]!.note).toBe("الحلقة 1");
  });
});

import { ANDALUS_SONGS } from "@/lib/andalus";
describe("الأندلس – السرجاني", () => {
  it("has the 12 lectures in order", () => {
    expect(ANDALUS_SONGS.map((s) => s.n)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    expect(ANDALUS_SONGS[11]!.title).toBe("سقوط الأندلس");
  });
});

import { IBTIHALAT_SONGS } from "@/lib/ibtihalat";
describe("الابتهالات", () => {
  it("has the three munshids, unique titles per munshid, no Quran recitations", () => {
    for (const w of ["النقشبندي", "نصر الدين طوبار", "طه الفشني"]) {
      const s = IBTIHALAT_SONGS.filter((x) => x.singer === w);
      expect(s.length).toBeGreaterThan(40);
      expect(new Set(s.map((x) => x.title)).size).toBe(s.length);
    }
    expect(IBTIHALAT_SONGS.some((x) => /سورة|تلاوة|أذان/.test(x.title))).toBe(false);
  });
});

import { RELIGIOUS_SONGS } from "@/lib/religious";
describe("الأغاني الدينية", () => {
  it("has every category, unique recordings, credits", () => {
    for (const c of ["رمضان", "المديح النبوي", "الحج", "دعاء وتسابيح"]) expect(RELIGIOUS_SONGS.some((s) => s.singer.endsWith(c))).toBe(true);
    const keys = RELIGIOUS_SONGS.map((s) => `${s.parts![0]!.item}/${s.parts![0]!.file}`);
    expect(new Set(keys).size).toBe(keys.length);
    expect(new Set(RELIGIOUS_SONGS.map((s) => s.title + s.singer)).size).toBe(RELIGIOUS_SONGS.length);
    expect(RELIGIOUS_SONGS.find((s) => s.title === "رمضان جانا")!.note).toContain("محمود الشريف");
  });
});

import { RELIGIOUS_YT_SERIES } from "@/lib/khilafa";
describe("شادية ونجاة – الأغاني الدينية", () => {
  it("audio + YouTube", () => {
    expect(RELIGIOUS_SONGS.filter((s) => s.singer.startsWith("شادية")).length).toBe(4);
    expect(RELIGIOUS_SONGS.some((s) => s.title === "كريم يا شهر الصيام")).toBe(true);
    expect(RELIGIOUS_YT_SERIES.cfg.videos!.length).toBe(13);
  });
});

import { MINSHAWI1967_SONGS } from "@/lib/minshawi1967";
describe("المصحف المرتل الجديد – المنشاوي", () => {
  it("has all 114 surahs in order, Baqara is the 1967 recording", () => {
    expect(MINSHAWI1967_SONGS.map((s) => s.n)).toEqual(Array.from({ length: 114 }, (_, i) => i + 1));
    expect(MINSHAWI1967_SONGS[1]!.title).toBe("سورة البقرة");
    expect(MINSHAWI1967_SONGS[1]!.parts![0]!.dur).toBe(10187);
    expect(MINSHAWI1967_SONGS[113]!.title).toBe("سورة الناس");
  });
});

import { HUSARY_KHATMA_SONGS } from "@/lib/husarykhatma";
describe("ختمات الحصري – حفص وورش", () => {
  it("has 114 surahs for each riwaya", () => {
    for (const r of ["رواية حفص", "رواية ورش"]) {
      const s = HUSARY_KHATMA_SONGS.filter((x) => x.singer === r);
      expect(s).toHaveLength(114);
      expect(s[1]!.title).toBe("سورة البقرة");
      expect(s[113]!.title).toBe("سورة الناس");
    }
    expect(HUSARY_KHATMA_SONGS.find((x) => x.singer === "رواية ورش" && x.title === "سورة البقرة")!.parts![0]!.file).toContain("AlBaqarah");
  });
});

import { BANNA_KHATMA_SONGS } from "@/lib/bannakhatma";
describe("المصحف المرتل – البنا", () => {
  it("has 114 surahs in order", () => {
    expect(BANNA_KHATMA_SONGS.map((s) => s.n)).toEqual(Array.from({ length: 114 }, (_, i) => i + 1));
    expect(BANNA_KHATMA_SONGS[1]!.title).toBe("سورة البقرة");
    expect(BANNA_KHATMA_SONGS[1]!.parts![0]!.dur).toBe(8003);
    expect(BANNA_KHATMA_SONGS.every((s) => s.parts![0]!.file.includes("بدون صدى"))).toBe(true);
  });
});

import { ARABIC_SONGS } from "@/lib/arabic";
import { ARABIC_YT_SERIES } from "@/lib/khilafa";
describe("اللغة العربية", () => {
  it("audio programmes + YouTube", () => {
    const by = (p: string) => ARABIC_SONGS.filter((s) => s.singer === p).length;
    expect(by("لغتنا الجميلة")).toBeGreaterThan(500);
    expect(by("لسان العرب")).toBe(22);
    expect(by("قول على قول")).toBe(17);
    expect(by("قل ولا تقل")).toBe(14);
    expect(ARABIC_SONGS.some((s) => /[A-Za-z]/.test(s.title))).toBe(false);
    const v = ARABIC_YT_SERIES.cfg.videos!;
    expect(new Set(v.map((x) => x.id)).size).toBe(v.length);
    expect(v.filter((x) => x.title.startsWith("لسان العرب")).length).toBe(45);
  });
});

describe("قل ولا تقل – الإذاعة المصرية", () => {
  it("has the official clips and the archive channel clips, grouped by presenter", () => {
    const v = ARABIC_YT_SERIES.cfg.videos!.filter((x) => x.title.startsWith("قل ولا تقل"));
    expect(v.length).toBeGreaterThanOrEqual(55);
    expect(v.filter((x) => x.title.includes("القناة الرسمية")).length).toBe(4);
    expect(v.some((x) => x.title.includes("بصوت علي عيسى"))).toBe(true);
  });
});

import { OLO_SONGS } from "@/lib/ololazm";
describe("أولو العزم + Ramadan songs", () => {
  it("has 65 dated episodes across three stories, no duplicates", () => {
    expect(OLO_SONGS.length).toBe(65);
    expect(new Set(OLO_SONGS.map((s) => s.title + s.singer)).size).toBe(65);
    expect(OLO_SONGS.filter((s) => s.singer.includes("إبراهيم")).length).toBe(35);
    expect(OLO_SONGS.every((s) => /^الحلقة \d+ · \d\d\/\d\d\/2025$/.test(s.title))).toBe(true);
  });
  it("has the old Ramadan songs", () => {
    const r = RELIGIOUS_SONGS.filter((s) => s.singer.endsWith("رمضان"));
    expect(r.length).toBeGreaterThanOrEqual(58);
    for (const t of ["وحوي يا وحوي", "مرحب شهر الصوم", "أهو جه يا ولاد", "الكحكة أم سكر", "نداء المسحراتي"]) expect(r.some((s) => s.title === t)).toBe(true);
  });
});

import { RELIGIOUS_TATR_SERIES } from "@/lib/khilafa";
describe("religious serial themes", () => {
  it("groups themes by serial, unique ids", () => {
    const v = RELIGIOUS_TATR_SERIES.cfg.videos!;
    expect(new Set(v.map((x) => x.id)).size).toBe(v.length);
    for (const n of ["محمد رسول الله", "إمام الدعاة", "الخواجة عبد القادر", "الكعبة المشرفة", "لا إله إلا الله"]) expect(v.some((x) => x.title.startsWith(n + " – "))).toBe(true);
    expect(v.every((x) => x.title.split(" – ").length >= 2 && /\(قناة «.+»\)$/.test(x.title))).toBe(true);
  });
});

import { THAQAFI_SONGS } from "@/lib/thaqafi";
describe("Second Programme plays", () => {
  it("lists archive-backed plays with categories", () => {
    expect(THAQAFI_SONGS.length).toBe(41);
    expect(new Set(THAQAFI_SONGS.map((s) => s.archive)).size).toBe(41);
    expect(THAQAFI_SONGS.every((s) => /^[A-Za-z0-9._-]{3,100}$/.test(s.archive ?? "") && / · (مسرح عربي|مسرح عالمي|سهرات درامية)$/.test(s.singer))).toBe(true);
  });
});
