import { describe, expect, it } from "vitest";
import { AYAH_COUNTS, ayahUrl, firstStep, nextStep, normalize, silenceWav, stripBasmala, DEFAULT_SETTINGS, type HifzStep } from "@/lib/hifz";

const run = (s: Parameters<typeof firstStep>[0]) => {
  const out: string[] = [];
  let st: HifzStep | null = firstStep(s);
  while (st && out.length < 200) {
    out.push(`${st.kind[0]}${st.ayah}.${st.rep}.${st.round}`);
    st = nextStep(s, st);
  }
  return out;
};

describe("تكرار الآيات للحفظ", () => {
  it("has the 6236 ayat of the mushaf", () => {
    expect(AYAH_COUNTS).toHaveLength(114);
    expect(AYAH_COUNTS.reduce((a, b) => a + b, 0)).toBe(6236);
  });
  it("builds EveryAyah urls", () => {
    expect(ayahUrl("murattal", 2, 255)).toBe("https://everyayah.com/data/Husary_128kbps/002255.mp3");
  });
  it("repeats each ayah, then the range, with basmala once", () => {
    const s = normalize({ ...DEFAULT_SETTINGS, surah: 112, from: 1, to: 2, perAyah: 2, rounds: 2, gap: 0 });
    expect(run(s)).toEqual(["b1.1.1", "a1.1.1", "a1.2.1", "a2.1.1", "a2.2.1", "a1.1.2", "a1.2.2", "a2.1.2", "a2.2.2"]);
  });
  it("inserts a gap after every ayah when asked; no basmala for Al-Fatiha/At-Tawba or mid-surah", () => {
    const s = normalize({ ...DEFAULT_SETTINGS, surah: 9, from: 1, to: 1, perAyah: 2, rounds: 1, gap: "echo" });
    expect(run(s)).toEqual(["a1.1.1", "g1.1.1", "a1.2.1", "g1.2.1"]);
    expect(firstStep(normalize({ ...DEFAULT_SETTINGS, surah: 2, from: 5, to: 6 })).kind).toBe("ayah");
  });
  it("clamps settings and strips the API's basmala prefix", () => {
    const s = normalize({ ...DEFAULT_SETTINGS, surah: 108, from: 9, to: 1 });
    expect([s.from, s.to]).toEqual([3, 3]);
    expect(stripBasmala("بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ قُلْ هُوَ ٱللَّهُ أَحَدٌ", 112, 1)).toBe("قُلْ هُوَ ٱللَّهُ أَحَدٌ");
    expect(stripBasmala("بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ", 1, 1)).toBe("بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ");
  });
  it("makes a valid silent wav", () => {
    const w = silenceWav(1);
    expect(String.fromCharCode(...w.slice(0, 4))).toBe("RIFF");
    expect(w.length).toBe(44 + 8000);
  });
});
