/** Ayah-by-ayah memorisation player (تكرار الآيات للحفظ) — pure logic, no DOM. */

/** Number of ayat in each surah (Hafs, Madani count). */
export const AYAH_COUNTS = [
  7, 286, 200, 176, 120, 165, 206, 75, 129, 109, 123, 111, 43, 52, 99, 128, 111, 110, 98, 135, 112, 78, 118, 64, 77, 227, 93, 88, 69, 60,
  34, 30, 73, 54, 45, 83, 182, 88, 75, 85, 54, 53, 89, 59, 37, 35, 38, 29, 18, 45, 60, 49, 62, 55, 78, 96, 29, 22, 24, 13, 14, 11, 11, 18,
  12, 12, 30, 52, 52, 44, 28, 28, 20, 56, 40, 31, 50, 40, 46, 42, 29, 19, 36, 25, 22, 17, 19, 26, 30, 20, 15, 21, 11, 8, 8, 19, 5, 8, 8, 11,
  11, 8, 3, 9, 5, 4, 7, 3, 6, 3, 5, 4, 5, 6,
] as const;

export type HifzVoice = "murattal" | "muallim";

export const VOICES: Record<HifzVoice, { ar: string; en: string; dir: string }> = {
  murattal: { ar: "الحصري – المصحف المرتل", en: "El-Husary — murattal", dir: "Husary_128kbps" },
  muallim: { ar: "الحصري – المصحف المعلّم (مع ترديد الأطفال)", en: "El-Husary — teaching (with children repeating)", dir: "Husary_Muallim_128kbps" },
};

const pad = (n: number) => String(n).padStart(3, "0");

/** Per-ayah audio from EveryAyah (one file per ayah, 128 kbps). */
export function ayahUrl(voice: HifzVoice, surah: number, ayah: number): string {
  return `https://everyayah.com/data/${VOICES[voice].dir}/${pad(surah)}${pad(ayah)}.mp3`;
}

/** The basmala recited before a surah (EveryAyah convention: Al-Fatiha 1). */
export const bismillahUrl = (voice: HifzVoice) => ayahUrl(voice, 1, 1);

export interface HifzSettings {
  surah: number;
  from: number;
  to: number;
  /** times each ayah is heard */
  perAyah: number;
  /** times the whole range is heard; 0 = endless */
  rounds: number;
  /** silence after each ayah: seconds, or "echo" = as long as the ayah (time to repeat after the sheikh) */
  gap: number | "echo";
  voice: HifzVoice;
}

export const DEFAULT_SETTINGS: HifzSettings = { surah: 1, from: 1, to: 7, perAyah: 3, rounds: 1, gap: 0, voice: "murattal" };

export interface HifzStep {
  kind: "bismillah" | "ayah" | "gap";
  ayah: number;
  /** 1-based repetition of the current ayah */
  rep: number;
  /** 1-based round over the range */
  round: number;
}

/** Clamp a settings object to valid values. */
export function normalize(s: HifzSettings): HifzSettings {
  const surah = Math.min(114, Math.max(1, Math.round(s.surah) || 1));
  const max = AYAH_COUNTS[surah - 1]!;
  const from = Math.min(max, Math.max(1, Math.round(s.from) || 1));
  const to = Math.min(max, Math.max(from, Math.round(s.to) || from));
  const perAyah = Math.min(50, Math.max(1, Math.round(s.perAyah) || 1));
  const rounds = Math.min(50, Math.max(0, Math.round(s.rounds) || 0));
  const gap = s.gap === "echo" ? "echo" : Math.min(30, Math.max(0, Math.round(Number(s.gap)) || 0));
  const voice: HifzVoice = s.voice === "muallim" ? "muallim" : "murattal";
  return { surah, from, to, perAyah, rounds, gap, voice };
}

/** The basmala is read once before ayah 1 of every surah except Al-Fatiha (it is ayah 1) and At-Tawba. */
export const needsBismillah = (s: HifzSettings) => s.from === 1 && s.surah !== 1 && s.surah !== 9;

export function firstStep(s: HifzSettings): HifzStep {
  return needsBismillah(s) ? { kind: "bismillah", ayah: s.from, rep: 1, round: 1 } : { kind: "ayah", ayah: s.from, rep: 1, round: 1 };
}

/** The step after `cur`, or null when the session is finished. */
export function nextStep(s: HifzSettings, cur: HifzStep): HifzStep | null {
  const hasGap = s.gap === "echo" || s.gap > 0;
  if (cur.kind === "bismillah") return { kind: "ayah", ayah: s.from, rep: 1, round: cur.round };
  if (cur.kind === "ayah" && hasGap) return { ...cur, kind: "gap" };
  // after an ayah (no gap) or after its gap
  if (cur.rep < s.perAyah) return { kind: "ayah", ayah: cur.ayah, rep: cur.rep + 1, round: cur.round };
  if (cur.ayah < s.to) return { kind: "ayah", ayah: cur.ayah + 1, rep: 1, round: cur.round };
  if (s.rounds === 0 || cur.round < s.rounds) return { kind: "ayah", ayah: s.from, rep: 1, round: cur.round + 1 };
  return null;
}

/** Strip the basmala the text API prefixes to ayah 1 of surahs 2–114 (except 9). */
export function stripBasmala(text: string, surah: number, ayah: number): string {
  if (ayah !== 1 || surah === 1 || surah === 9) return text;
  const plain = text.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, "");
  if (!/^بسم\s+[ٱا]لله\s+[ٱا]لرحم[ٰا]?ن\s+[ٱا]لرحيم/.test(plain)) return text;
  // drop the first four words
  return text.split(/\s+/).slice(4).join(" ").trim() || text;
}

/** A silent mono 8-bit WAV of `seconds` (keeps the audio session alive on a locked phone during gaps). */
export function silenceWav(seconds: number): Uint8Array {
  const rate = 8000;
  const n = Math.max(1, Math.round(seconds * rate));
  const buf = new Uint8Array(44 + n);
  const dv = new DataView(buf.buffer);
  const w = (o: number, s: string) => [...s].forEach((c, i) => dv.setUint8(o + i, c.charCodeAt(0)));
  w(0, "RIFF");
  dv.setUint32(4, 36 + n, true);
  w(8, "WAVE");
  w(12, "fmt ");
  dv.setUint32(16, 16, true);
  dv.setUint16(20, 1, true);
  dv.setUint16(22, 1, true);
  dv.setUint32(24, rate, true);
  dv.setUint32(28, rate, true);
  dv.setUint16(32, 1, true);
  dv.setUint16(34, 8, true);
  w(36, "data");
  dv.setUint32(40, n, true);
  buf.fill(128, 44);
  return buf;
}
