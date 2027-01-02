"use client";
import { useSyncExternalStore } from "react";
import ASSAL_EPISODES from "@/data/assal-episodes.json";

/**
 * «الخلافة الإسلامية في 1000 عام» — د. إبراهيم العسال مع الصحفي سيد جبيل، قناة «نعرف» (Ne3raf) على يوتيوب.
 * Played through YouTube's official player (the official playlist), so it is video, not a radio stream:
 * no background / lock-screen audio, and YouTube may show its own ads. Progress is kept per episode on this device.
 */
export const KHILAFA = {
  playlistId: "PL4-hDbT07cQB0NlnFwwWT3tfce-DjZaLI",
  playlistUrl: "https://www.youtube.com/playlist?list=PL4-hDbT07cQB0NlnFwwWT3tfce-DjZaLI",
  channelUrl: "https://www.youtube.com/@Ne3rafChannel",
};

export interface KEpisode {
  pos: number;
  dur: number;
  done?: boolean;
  at: number;
}
export interface KState {
  /** Video ids in playlist order (from the official player). */
  ids: string[];
  titles: Record<string, string>;
  eps: Record<string, KEpisode>;
  last?: { id: string; index: number; pos: number; at: number };
  newestFirst?: boolean;
  /** Episodes found later in the channel feed (fixed-list series), in upload order. */
  extra?: string[];
}

export interface YtSeriesConfig {
  slug: string;
  route: string;
  storeKey: string;
  titleAr: string;
  titleEn: string;
  subAr: string;
  subEn: string;
  mark: string;
  /** Either an official playlist… */
  playlistId?: string;
  /** …or a fixed list of official videos (in series order). */
  videos?: { id: string; title: string }[];
  /** Fixed-list series: also pick up new official episodes from /api/yt-feed?s=<feed>. */
  feed?: string;
  sourceUrl: string;
  sourceLabelAr: string;
  channelUrl: string;
  channelLabelAr: string;
  /** Show the fixed list grouped by serial (title before the first " – "). */
  grouped?: boolean;
  /** Arabic words for grouped lists, e.g. { item: "أغنية", group: "مطربًا", open: "اضغط على اسم المطرب لعرض أغانيه" }. */
  wordsAr?: { item: string; group: string; open: string };
  tabs?: { href: string; labelAr: string; labelEn: string }[];
}

export interface YtSeries {
  cfg: YtSeriesConfig;
  getK(): KState;
  updateK(fn: (s: KState) => KState): void;
  useK(): KState;
  recordK(id: string, index: number, pos: number, dur: number, title?: string): void;
  addFromFeed(items: { id: string; title: string }[]): void;
}

export function createYtSeries(cfg: YtSeriesConfig): YtSeries {
  const base: KState = cfg.videos
    ? { ids: cfg.videos.map((v) => v.id), titles: Object.fromEntries(cfg.videos.map((v) => [v.id, v.title])), eps: {} }
    : { ids: [], titles: {}, eps: {} };
  let state: KState = base;
  let loaded = false;
  const subs = new Set<() => void>();
  const load = () => {
    if (loaded || typeof window === "undefined") return;
    loaded = true;
    try {
      const raw = localStorage.getItem(cfg.storeKey);
      if (raw) state = { ...base, ...(JSON.parse(raw) as KState) };
    } catch {
      /* private mode */
    }
    // A fixed series always shows its own list and titles (they may grow with new episodes).
    if (cfg.videos) {
      const extra = (state.extra ?? []).filter((id) => !base.ids.includes(id));
      state = { ...state, extra, ids: [...base.ids, ...extra], titles: { ...state.titles, ...base.titles } };
    }
  };
  const getK = () => {
    load();
    return state;
  };
  const updateK = (fn: (s: KState) => KState) => {
    load();
    state = fn(state);
    try {
      localStorage.setItem(cfg.storeKey, JSON.stringify(state));
    } catch {
      /* full */
    }
    subs.forEach((f) => f());
  };
  function useK(): KState {
    return useSyncExternalStore(
      (f) => (subs.add(f), () => subs.delete(f)),
      getK,
      () => base,
    );
  }
  const recordK = (id: string, index: number, pos: number, dur: number, title?: string) => {
    if (!id) return;
    const p = Math.max(0, Math.floor(pos));
    const d = Math.max(0, Math.floor(dur));
    const done = d > 0 && p >= d - 20;
    updateK((s) => ({
      ...s,
      titles: title && !cfg.videos && s.titles[id] !== title ? { ...s.titles, [id]: title } : s.titles,
      eps: { ...s.eps, [id]: { pos: done ? 0 : p, dur: d || s.eps[id]?.dur || 0, done: done || s.eps[id]?.done, at: Date.now() } },
      last: { id, index, pos: done ? 0 : p, at: Date.now() },
    }));
  };
  /** Add episodes published after the fixed list (from the channel feed). */
  const addFromFeed = (items: { id: string; title: string }[]) => {
    const s = getK();
    const fresh = items.filter((x) => isYtId(x.id) && !s.ids.includes(x.id));
    if (!fresh.length) return;
    updateK((st) => ({
      ...st,
      extra: [...(st.extra ?? []), ...fresh.map((x) => x.id)],
      ids: [...st.ids, ...fresh.map((x) => x.id)],
      titles: { ...st.titles, ...Object.fromEntries(fresh.map((x) => [x.id, x.title])) },
    }));
  };
  return { cfg, getK, updateK, useK, recordK, addFromFeed };
}

export const KHILAFA_SERIES = createYtSeries({
  slug: "khilafa",
  route: "/khilafa",
  storeKey: "smart-radio:khilafa:v1",
  titleAr: "الخلافة الإسلامية في 1000 عام",
  titleEn: "The Islamic Caliphate in 1000 years",
  subAr: "د. إبراهيم العسال مع الصحفي سيد جبيل · قناة «نعرف»",
  subEn: "Dr Ibrahim El-Assal with Sayed Gobeil · Ne3raf",
  mark: "📜",
  playlistId: KHILAFA.playlistId,
  sourceUrl: KHILAFA.playlistUrl,
  sourceLabelAr: "افتح قائمة الحلقات على يوتيوب",
  channelUrl: KHILAFA.channelUrl,
  channelLabelAr: "قناة «نعرف» على يوتيوب",
});

/**
 * «جدليات مع إبراهيم عيسى» — حلقات د. إبراهيم العسال، قناة «تكوين» الرسمية. Only the official uploads;
 * re-uploads and 2-hour compilations on other channels («مختلف عليه»…) repeat these same episodes.
 */
export const ASSAL_EISSA_SERIES = createYtSeries({
  slug: "assal",
  route: "/assal",
  storeKey: "smart-radio:assal-eissa:v1",
  titleAr: "د. إبراهيم العسال مع إبراهيم عيسى",
  titleEn: "Dr Ibrahim El-Assal with Ibrahim Eissa",
  subAr: "الفتنة الكبرى بلا أساطير · بودكاست «جدليات» على قناة «تكوين»",
  subEn: "The Great Fitna — Jadaliyat podcast, Takween",
  mark: "⚔️",
  // Updated weekly by .github/workflows/assal-weekly.yml (scripts/update-assal.py).
  videos: ASSAL_EPISODES,
  feed: "assal",
  sourceUrl: "https://www.youtube.com/@ta9ueen",
  sourceLabelAr: "افتح قناة «تكوين» على يوتيوب",
  channelUrl: "https://www.youtube.com/@ta9ueen",
  channelLabelAr: "قناة «تكوين» على يوتيوب",
});

// ---------- «الخلافة» names kept for existing imports ----------
export const getK = KHILAFA_SERIES.getK;
export const updateK = KHILAFA_SERIES.updateK;
export const useK = KHILAFA_SERIES.useK;
export const recordK = KHILAFA_SERIES.recordK;

/** Where to resume: the saved episode (by id, so new uploads don't shift it) and second. */
export function resumePoint(s: KState): { index: number; pos: number } | null {
  if (!s.last) return null;
  const i = s.ids.indexOf(s.last.id);
  const ep = s.eps[s.last.id];
  const index = i >= 0 ? i : s.last.index;
  if (ep?.done && !ep.pos && index + 1 < (s.ids.length || Infinity)) return { index: index + 1, pos: 0 };
  return { index, pos: ep && !ep.done ? ep.pos : s.last.pos };
}

export const isYtId = (id: string) => /^[\w-]{11}$/.test(id);

/** «شاهد على العصر» episodes that exist only (or longer) on the official Egyptian Radio / Maspero Zaman channels. */
export const SHAHED_YT_SERIES = createYtSeries({
  slug: "shahedyt",
  route: "/shahed-yt",
  storeKey: "smart-radio:shahed-yt:v1",
  titleAr: "شاهد على العصر – حلقات يوتيوب",
  titleEn: "Shahed Ala El-Asr — YouTube episodes",
  subAr: "نسخ أطول وحلقات غير موجودة في الأرشيف · قناتا «ماسبيرو زمان» و«الإذاعة المصرية» الرسميتان",
  subEn: "Longer versions and extra episodes from the official Maspero Zaman and Egyptian Radio channels",
  mark: "📺",
  videos: [
    { id: "oNoflCcVXSw", title: "أحمد بهجت (النسخة الكاملة – 62 دقيقة)" },
    { id: "BG4O9jSs9do", title: "أنيس منصور" },
    { id: "Mbm0lrU2wx8", title: "حلمي بكر" },
    { id: "Q9-UiJsWkG8", title: "د. عبد القادر حاتم – أسرار حرب أكتوبر 1973" },
    { id: "PDvGf5gvqbU", title: "صلاح طاهر (نسخة أطول – 25 دقيقة)" },
    { id: "2kBXOfMfORY", title: "الشيخ محمد متولي الشعراوي (نسخة أطول – 27 دقيقة)" },
    { id: "eQHvPPU33Mo", title: "محمود أمين العالم – الجزء 1" },
    { id: "h-2P9BWBQwQ", title: "محمود أمين العالم – الجزء 2" },
  ],
  sourceUrl: "https://www.youtube.com/playlist?list=PLUOtJ4Uut5UKCHz5GzpUfmAIb6_nXhbiA",
  sourceLabelAr: "افتح قائمة «شاهد على العصر» على ماسبيرو زمان",
  channelUrl: "https://www.youtube.com/playlist?list=PLU-ZPntr7KxZzuelmG-4Uf2zjk4vildhy",
  channelLabelAr: "قائمة «شاهد على العصر» على قناة الإذاعة المصرية",
});

/** Radio serials not on the Internet Archive: YouTube only (user-approved sources). */
export const SERIALS_YT_SERIES = createYtSeries({
  slug: "serialsyt",
  route: "/serials-yt",
  storeKey: "smart-radio:serials-yt:v1",
  titleAr: "مسلسلات وتمثيليات من يوتيوب",
  titleEn: "Radio serials on YouTube",
  subAr: "أعمال إذاعية غير موجودة في أرشيف الإنترنت",
  subEn: "Radio dramas not on the Internet Archive",
  mark: "📺",
  videos: [
    { id: "niYzBiiazFQ", title: "الدنيا على جناح يمامة – محمود عبد العزيز، نجلاء فتحي، فاروق الفيشاوي (مسلسل كامل · قناة «كنوز الراديو»)" },
    { id: "c3djUNSez58", title: "الزهور تتفتح في الخريف (تمثيلية · قناة الإذاعة المصرية)" },
    { id: "-LCSgu2jDe0", title: "ينابيع الحب – نور الشريف، سهير البابلي، حسن مصطفى، يوسف شعبان (مسلسل كامل · قناة «ASHRAF ROSHDY»)" },
    { id: "4T6yb3AzgXc", title: "الفردوس المفقود: صفحات من تاريخ الأندلس – الحلقة 1 من 18 · 14 د (قناة «موسوعة الراديو»)" },
    { id: "7wRa-1kFm58", title: "الفردوس المفقود: صفحات من تاريخ الأندلس – الحلقة 2 من 18 · 16 د (قناة «موسوعة الراديو»)" },
    { id: "yqVv-FdANQQ", title: "الفردوس المفقود: صفحات من تاريخ الأندلس – الحلقة 3 من 18 · 14 د (قناة «موسوعة الراديو»)" },
    { id: "Dalp_xNvMWg", title: "الفردوس المفقود: صفحات من تاريخ الأندلس – الحلقة 4 من 18 · 15 د (قناة «موسوعة الراديو»)" },
    { id: "wjwCarETz1M", title: "الفردوس المفقود: صفحات من تاريخ الأندلس – الحلقة 5 من 18 · 16 د (قناة «موسوعة الراديو»)" },
    { id: "AS-2kaJymXk", title: "الفردوس المفقود: صفحات من تاريخ الأندلس – الحلقة 6 من 18 · 16 د (قناة «موسوعة الراديو»)" },
    { id: "WH6W98ofLmM", title: "الفردوس المفقود: صفحات من تاريخ الأندلس – الحلقة 7 من 18 · 16 د (قناة «موسوعة الراديو»)" },
    { id: "_lnEIBaM3CY", title: "الفردوس المفقود: صفحات من تاريخ الأندلس – الحلقة 8 من 18 · 15 د (قناة «موسوعة الراديو»)" },
    { id: "glKdhrufZ_U", title: "الفردوس المفقود: صفحات من تاريخ الأندلس – الحلقة 9 من 18 · 17 د (قناة «موسوعة الراديو»)" },
    { id: "X_8PHARwYP0", title: "الفردوس المفقود: صفحات من تاريخ الأندلس – الحلقة 10 من 18 · 16 د (قناة «موسوعة الراديو»)" },
    { id: "SZZn2O8Pdmo", title: "الفردوس المفقود: صفحات من تاريخ الأندلس – الحلقة 11 من 18 · 16 د (قناة «موسوعة الراديو»)" },
    { id: "1vrdCNUvOxA", title: "الفردوس المفقود: صفحات من تاريخ الأندلس – الحلقة 12 من 18 · 16 د (قناة «موسوعة الراديو»)" },
    { id: "k-k_7q4p36k", title: "الفردوس المفقود: صفحات من تاريخ الأندلس – الحلقة 13 من 18 · 14 د (قناة «موسوعة الراديو»)" },
    { id: "zawks3BtC7c", title: "الفردوس المفقود: صفحات من تاريخ الأندلس – الحلقة 14 من 18 · 16 د (قناة «موسوعة الراديو»)" },
    { id: "T8TZohsw0hQ", title: "الفردوس المفقود: صفحات من تاريخ الأندلس – الحلقة 15 من 18 · 15 د (قناة «موسوعة الراديو»)" },
    { id: "RhunF8eVQow", title: "الفردوس المفقود: صفحات من تاريخ الأندلس – الحلقة 16 من 18 · 16 د (قناة «موسوعة الراديو»)" },
    { id: "34Gfxzuw_4I", title: "الفردوس المفقود: صفحات من تاريخ الأندلس – الحلقة 17 من 18 · 16 د (قناة «موسوعة الراديو»)" },
    { id: "iih2FstgSuQ", title: "الفردوس المفقود: صفحات من تاريخ الأندلس – الحلقة 18 من 18 · 16 د (قناة «موسوعة الراديو»)" },
    { id: "eYDUDotiKeM", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 1 من 51 · 13 د (الإذاعة المصرية)" },
    { id: "d5ojX2h57Lg", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 2 من 51 · 14 د (الإذاعة المصرية)" },
    { id: "BZzK1wfen8A", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 3 من 51 · 13 د (الإذاعة المصرية)" },
    { id: "jdBLHmACOW0", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 4 من 51 · 13 د (الإذاعة المصرية)" },
    { id: "u9OpRSTXmiA", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 5 من 51 · 14 د (الإذاعة المصرية)" },
    { id: "wjIG0Hlcu08", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 6 من 51 · 14 د (الإذاعة المصرية)" },
    { id: "EGplkrD9d_k", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 7 من 51 · 12 د (الإذاعة المصرية)" },
    { id: "e8DscrJuQmA", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 8 من 51 · 13 د (الإذاعة المصرية)" },
    { id: "OS5CgIoIcl8", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 9 من 51 · 13 د (الإذاعة المصرية)" },
    { id: "1Uls0AfYBDU", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 10 من 51 · 13 د (الإذاعة المصرية)" },
    { id: "QuGn9p2BIDU", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 11 من 51 · 13 د (الإذاعة المصرية)" },
    { id: "zQsQSJpdfeU", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 12 من 51 · 12 د (الإذاعة المصرية)" },
    { id: "jC0n0GpI9IM", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 13 من 51 · 11 د (الإذاعة المصرية)" },
    { id: "y293fpyOMSg", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 14 من 51 · 13 د (الإذاعة المصرية)" },
    { id: "5_Db7RdL3kA", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 15 من 51 · 14 د (الإذاعة المصرية)" },
    { id: "ghAB5EwnPHE", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 16 من 51 · 13 د (الإذاعة المصرية)" },
    { id: "juBNuk0oxzo", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 17 من 51 · 12 د (الإذاعة المصرية)" },
    { id: "rl7ZsEJ4w5g", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 18 من 51 · 10 د (الإذاعة المصرية)" },
    { id: "ShDoSnDsPfE", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 19 من 51 · 13 د (الإذاعة المصرية)" },
    { id: "IM7o9vKHNn0", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 20 من 51 · 13 د (الإذاعة المصرية)" },
    { id: "yz6Oi4PyIg4", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 21 من 51 · 12 د (الإذاعة المصرية)" },
    { id: "z07ouPWpDIo", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 22 من 51 · 13 د (الإذاعة المصرية)" },
    { id: "hfwJz9W81j8", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 23 من 51 · 12 د (الإذاعة المصرية)" },
    { id: "fT2pFbhiEIc", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 24 من 51 · 13 د (الإذاعة المصرية)" },
    { id: "FBiVVSPv6Yk", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 25 من 51 · 13 د (الإذاعة المصرية)" },
    { id: "OQQJoM2UKTg", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 26 من 51 · 11 د (الإذاعة المصرية)" },
    { id: "HcamnW8O4pI", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 27 من 51 · 13 د (الإذاعة المصرية)" },
    { id: "Fsz1w2aTQ7E", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 28 من 51 · 12 د (الإذاعة المصرية)" },
    { id: "C-bLHoQNV-k", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 29 من 51 · 12 د (الإذاعة المصرية)" },
    { id: "XZ7f2lxVdG8", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 30 من 51 · 13 د (الإذاعة المصرية)" },
    { id: "RYNO41L_Jic", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 31 من 51 · 12 د (الإذاعة المصرية)" },
    { id: "JsKc4DCsMws", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 32 من 51 · 11 د (الإذاعة المصرية)" },
    { id: "iTk4HUGnQrc", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 33 من 51 · 12 د (الإذاعة المصرية)" },
    { id: "_LlCtcLWgLU", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 34 من 51 · 13 د (الإذاعة المصرية)" },
    { id: "hO4q1f6edcU", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 35 من 51 · 13 د (الإذاعة المصرية)" },
    { id: "KOUIzFml-P8", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 36 من 51 · 12 د (الإذاعة المصرية)" },
    { id: "FlwogsM3HCA", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 37 من 51 · 12 د (الإذاعة المصرية)" },
    { id: "ltwapnSeKzE", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 38 من 51 · 12 د (الإذاعة المصرية)" },
    { id: "857gowaz8Jo", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 39 من 51 · 12 د (الإذاعة المصرية)" },
    { id: "mvHvjlGqsag", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 40 من 51 · 12 د (الإذاعة المصرية)" },
    { id: "XSnc5ltjHIk", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 41 من 51 · 13 د (الإذاعة المصرية)" },
    { id: "eXEvqSUTAe4", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 42 من 51 · 13 د (الإذاعة المصرية)" },
    { id: "MSJcrXuy5cg", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 43 من 51 · 12 د (الإذاعة المصرية)" },
    { id: "UXilb4BM1mY", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 44 من 51 · 11 د (الإذاعة المصرية)" },
    { id: "u3n65oRiG24", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 45 من 51 · 11 د (الإذاعة المصرية)" },
    { id: "MoGScfMoDXU", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 46 من 51 · 12 د (الإذاعة المصرية)" },
    { id: "3cHNusYQtHY", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 47 من 51 · 11 د (الإذاعة المصرية)" },
    { id: "C4_wv_aOq-0", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 48 من 51 · 13 د (الإذاعة المصرية)" },
    { id: "1zUn8rbbfnQ", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 49 من 51 · 13 د (الإذاعة المصرية)" },
    { id: "RPW0TeDkjLM", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 50 من 51 · 13 د (الإذاعة المصرية)" },
    { id: "Yuthi3Lzyy4", title: "دماء على الصحراء – عبد الله غيث، كريمة مختار – الحلقة 51 من 51 · 12 د (الإذاعة المصرية)" },
    { id: "gfnTZb06Vn4", title: "عصر الحب (عن رواية نجيب محفوظ) – المسلسل كاملاً في ملف واحد · 5 ساعات (الإذاعة المصرية)" },
    { id: "ndT6x2bpwEg", title: "عصر الحب (عن رواية نجيب محفوظ) – الحلقة 1 من 30 · 11 د (الإذاعة المصرية)" },
    { id: "E7ReoCdtw9A", title: "عصر الحب (عن رواية نجيب محفوظ) – الحلقة 2 من 30 · 9 د (الإذاعة المصرية)" },
    { id: "6agfwM8_g34", title: "عصر الحب (عن رواية نجيب محفوظ) – الحلقة 3 من 30 · 9 د (الإذاعة المصرية)" },
    { id: "qlB3iFyHoQc", title: "عصر الحب (عن رواية نجيب محفوظ) – الحلقة 4 من 30 · 8 د (الإذاعة المصرية)" },
    { id: "Y61wmmQikV0", title: "عصر الحب (عن رواية نجيب محفوظ) – الحلقة 5 من 30 · 9 د (الإذاعة المصرية)" },
    { id: "Z2wA7n3YNBM", title: "عصر الحب (عن رواية نجيب محفوظ) – الحلقة 6 من 30 · 9 د (الإذاعة المصرية)" },
    { id: "47ONcv3pPws", title: "عصر الحب (عن رواية نجيب محفوظ) – الحلقة 7 من 30 · 10 د (الإذاعة المصرية)" },
    { id: "o5P8wEmAk1I", title: "عصر الحب (عن رواية نجيب محفوظ) – الحلقة 8 من 30 · 9 د (الإذاعة المصرية)" },
    { id: "2Yzuezt2u-4", title: "عصر الحب (عن رواية نجيب محفوظ) – الحلقة 9 من 30 · 10 د (الإذاعة المصرية)" },
    { id: "OXGqXqDUd6I", title: "عصر الحب (عن رواية نجيب محفوظ) – الحلقة 10 من 30 · 10 د (الإذاعة المصرية)" },
    { id: "SxUpopEPkM4", title: "عصر الحب (عن رواية نجيب محفوظ) – الحلقة 11 من 30 · 9 د (الإذاعة المصرية)" },
    { id: "PjaNwmwFDf0", title: "عصر الحب (عن رواية نجيب محفوظ) – الحلقة 12 من 30 · 10 د (الإذاعة المصرية)" },
    { id: "yeonHQbEero", title: "عصر الحب (عن رواية نجيب محفوظ) – الحلقة 13 من 30 · 10 د (الإذاعة المصرية)" },
    { id: "EKKHzkSsYYY", title: "عصر الحب (عن رواية نجيب محفوظ) – الحلقة 14 من 30 · 10 د (الإذاعة المصرية)" },
    { id: "_JJjGRQijcw", title: "عصر الحب (عن رواية نجيب محفوظ) – الحلقة 15 من 30 · 9 د (الإذاعة المصرية)" },
    { id: "pMHNngwteJo", title: "عصر الحب (عن رواية نجيب محفوظ) – الحلقة 16 من 30 · 11 د (الإذاعة المصرية)" },
    { id: "bS0WYZA5kMU", title: "عصر الحب (عن رواية نجيب محفوظ) – الحلقة 17 من 30 · 10 د (الإذاعة المصرية)" },
    { id: "215A17bzOgc", title: "عصر الحب (عن رواية نجيب محفوظ) – الحلقة 18 من 30 · 9 د (الإذاعة المصرية)" },
    { id: "oDZAd-_c3vA", title: "عصر الحب (عن رواية نجيب محفوظ) – الحلقة 19 من 30 · 11 د (الإذاعة المصرية)" },
    { id: "b_2fua4ctqE", title: "عصر الحب (عن رواية نجيب محفوظ) – الحلقة 20 من 30 · 10 د (الإذاعة المصرية)" },
    { id: "bwdR66DHXQQ", title: "عصر الحب (عن رواية نجيب محفوظ) – الحلقة 21 من 30 · 11 د (الإذاعة المصرية)" },
    { id: "J_-Ad7KjJd8", title: "عصر الحب (عن رواية نجيب محفوظ) – الحلقة 22 من 30 · 11 د (الإذاعة المصرية)" },
    { id: "Z5vhUgo5gi8", title: "عصر الحب (عن رواية نجيب محفوظ) – الحلقة 23 من 30 · 10 د (الإذاعة المصرية)" },
    { id: "Mw7H2I7O0Co", title: "عصر الحب (عن رواية نجيب محفوظ) – الحلقة 24 من 30 · 11 د (الإذاعة المصرية)" },
    { id: "tL7a_GuFyCY", title: "عصر الحب (عن رواية نجيب محفوظ) – الحلقة 25 من 30 · 10 د (الإذاعة المصرية)" },
    { id: "jYarwVasyOc", title: "عصر الحب (عن رواية نجيب محفوظ) – الحلقة 26 من 30 · 12 د (الإذاعة المصرية)" },
    { id: "VP9uR2zRMDI", title: "عصر الحب (عن رواية نجيب محفوظ) – الحلقة 27 من 30 · 10 د (الإذاعة المصرية)" },
    { id: "Jn8P1RyWUOw", title: "عصر الحب (عن رواية نجيب محفوظ) – الحلقة 28 من 30 · 10 د (الإذاعة المصرية)" },
    { id: "nZ5cQwBZLl0", title: "عصر الحب (عن رواية نجيب محفوظ) – الحلقة 29 من 30 · 11 د (الإذاعة المصرية)" },
    { id: "5Xgr9-UM5aI", title: "عصر الحب (عن رواية نجيب محفوظ) – الحلقة 30 من 30 · 11 د (الإذاعة المصرية)" },
    { id: "8UE5cFwYvAY", title: "قشتمر (عن رواية نجيب محفوظ) – تتر البداية (الهيئة الوطنية للإعلام)" },
    { id: "rDUeNUsKhSE", title: "قشتمر (عن رواية نجيب محفوظ) – الحلقة 1 من 29 · 11 د (الهيئة الوطنية للإعلام)" },
    { id: "nj7fsm_Nt6k", title: "قشتمر (عن رواية نجيب محفوظ) – الحلقة 2 من 29 · 11 د (الهيئة الوطنية للإعلام)" },
    { id: "j3DhmCH_c-A", title: "قشتمر (عن رواية نجيب محفوظ) – الحلقة 3 من 29 · 11 د (الهيئة الوطنية للإعلام)" },
    { id: "uauWU2x2qzw", title: "قشتمر (عن رواية نجيب محفوظ) – الحلقة 4 من 29 · 11 د (الهيئة الوطنية للإعلام)" },
    { id: "6F928G753PQ", title: "قشتمر (عن رواية نجيب محفوظ) – الحلقة 5 من 29 · 11 د (الهيئة الوطنية للإعلام)" },
    { id: "9CrCLd2yRD4", title: "قشتمر (عن رواية نجيب محفوظ) – الحلقة 6 من 29 · 11 د (الهيئة الوطنية للإعلام)" },
    { id: "AuBkr_vn-4I", title: "قشتمر (عن رواية نجيب محفوظ) – الحلقة 7 من 29 · 10 د (الهيئة الوطنية للإعلام)" },
    { id: "zA-vX7e1jKw", title: "قشتمر (عن رواية نجيب محفوظ) – الحلقة 8 من 29 · 11 د (الهيئة الوطنية للإعلام)" },
    { id: "uFBoNVa9Zs4", title: "قشتمر (عن رواية نجيب محفوظ) – الحلقة 9 من 29 · 11 د (الهيئة الوطنية للإعلام)" },
    { id: "pArdEBXQ5vE", title: "قشتمر (عن رواية نجيب محفوظ) – الحلقة 10 من 29 · 11 د (الهيئة الوطنية للإعلام)" },
    { id: "V6_r1NW9T0k", title: "قشتمر (عن رواية نجيب محفوظ) – الحلقة 11 من 29 · 10 د (الهيئة الوطنية للإعلام)" },
    { id: "HU0heEVMgpA", title: "قشتمر (عن رواية نجيب محفوظ) – الحلقة 12 من 29 · 11 د (الهيئة الوطنية للإعلام)" },
    { id: "Waxi6xwwE84", title: "قشتمر (عن رواية نجيب محفوظ) – الحلقة 13 من 29 · 11 د (الهيئة الوطنية للإعلام)" },
    { id: "8xyPmvd0iSE", title: "قشتمر (عن رواية نجيب محفوظ) – الحلقة 14 من 29 · 11 د (الهيئة الوطنية للإعلام)" },
    { id: "uJjSfsM2rzg", title: "قشتمر (عن رواية نجيب محفوظ) – الحلقة 15 من 29 · 11 د (الهيئة الوطنية للإعلام)" },
    { id: "jo3M58i_k9s", title: "قشتمر (عن رواية نجيب محفوظ) – الحلقة 16 من 29 · 9 د (الهيئة الوطنية للإعلام)" },
    { id: "02YE1gOHQT0", title: "قشتمر (عن رواية نجيب محفوظ) – الحلقة 17 من 29 · 11 د (الهيئة الوطنية للإعلام)" },
    { id: "-fH6h49yEj8", title: "قشتمر (عن رواية نجيب محفوظ) – الحلقة 18 من 29 · 11 د (الهيئة الوطنية للإعلام)" },
    { id: "_JpKF8kQE2g", title: "قشتمر (عن رواية نجيب محفوظ) – الحلقة 19 من 29 · 11 د (الهيئة الوطنية للإعلام)" },
    { id: "yLSpWshQp2g", title: "قشتمر (عن رواية نجيب محفوظ) – الحلقة 20 من 29 · 11 د (الهيئة الوطنية للإعلام)" },
    { id: "Bw2xLVSr3gk", title: "قشتمر (عن رواية نجيب محفوظ) – الحلقة 21 من 29 · 11 د (الهيئة الوطنية للإعلام)" },
    { id: "2fNdRsPeTkc", title: "قشتمر (عن رواية نجيب محفوظ) – الحلقة 22 من 29 · 10 د (الهيئة الوطنية للإعلام)" },
    { id: "e4TBjJVLS34", title: "قشتمر (عن رواية نجيب محفوظ) – الحلقة 23 من 29 · 10 د (الهيئة الوطنية للإعلام)" },
    { id: "1nU2a-YnXNI", title: "قشتمر (عن رواية نجيب محفوظ) – الحلقة 24 من 29 · 11 د (الهيئة الوطنية للإعلام)" },
    { id: "pm89eWPc5kw", title: "قشتمر (عن رواية نجيب محفوظ) – الحلقة 25 من 29 · 11 د (الهيئة الوطنية للإعلام)" },
    { id: "Q6CUMyLnMfM", title: "قشتمر (عن رواية نجيب محفوظ) – الحلقة 26 من 29 · 10 د (الهيئة الوطنية للإعلام)" },
    { id: "erK4QNXgIM8", title: "قشتمر (عن رواية نجيب محفوظ) – الحلقة 27 من 29 · 11 د (الهيئة الوطنية للإعلام)" },
    { id: "BrXtHeqTluA", title: "قشتمر (عن رواية نجيب محفوظ) – الحلقة 28 من 29 · 11 د (الهيئة الوطنية للإعلام)" },
    { id: "lYYrq9u_amc", title: "قشتمر (عن رواية نجيب محفوظ) – الحلقة 29 من 29 · 11 د (الهيئة الوطنية للإعلام)" },
    { id: "I370aiIEYKQ", title: "قشتمر (عن رواية نجيب محفوظ) – تتر النهاية (الهيئة الوطنية للإعلام)" },
    { id: "E0g121sAMBU", title: "عجبي – بطولة حسن عابدين وخيرية أحمد – الحمار المربوط · 7 د (الإذاعة المصرية)" },
    { id: "uBKaToIAp14", title: "عجبي – بطولة حسن عابدين وخيرية أحمد – مع سبق الإصرار · 11 د (الإذاعة المصرية)" },
    { id: "qgSiskkKzMQ", title: "عجبي – بطولة حسن عابدين وخيرية أحمد – حُمَّى الفوازير · 9 د (الإذاعة المصرية)" },
    { id: "kGcEQHkAOa0", title: "عجبي – بطولة حسن عابدين وخيرية أحمد – ديونك يا مصر · 15 د (الإذاعة المصرية)" },
    { id: "fZmy6Ix9R1s", title: "عجبي – بطولة حسن عابدين وخيرية أحمد – بكام كيلو الإنسان؟ · 13 د (الإذاعة المصرية)" },
    { id: "ewsi9eHkvDg", title: "عجبي – بطولة حسن عابدين وخيرية أحمد – الزبون دايمًا على حق · 11 د (الإذاعة المصرية)" },
    { id: "sEEe8Sep0jg", title: "عجبي – بطولة حسن عابدين وخيرية أحمد – 13 حلقة في ملف واحد · ساعتان ونصف (قناة «TAMER_EMAM+2»)" },
    { id: "V9nCL7LZgiQ", title: "عجبي – بطولة يحيى الفخراني وخيرية أحمد – أستاذ كرسي · 16 د (الإذاعة المصرية)" },
    { id: "t_is34z7SUs", title: "عجبي – بطولة يحيى الفخراني وخيرية أحمد – اللعب على كبير · 15 د (الإذاعة المصرية)" },
    { id: "KCYJf28dsYQ", title: "عجبي – بطولة يحيى الفخراني وخيرية أحمد – القاهرة الفاضلة · 15 د (الإذاعة المصرية)" },
    { id: "niuI2QlJEq4", title: "عجبي – بطولة يحيى الفخراني وخيرية أحمد – وِزة على درجة · 14 د (الإذاعة المصرية)" },
    { id: "l0NF-fbXivM", title: "عجبي – بطولة يحيى الفخراني وخيرية أحمد – على الطريقة المصرية · 12 د (الإذاعة المصرية)" },
    { id: "4TwjQwGGayg", title: "عجبي – بطولة يحيى الفخراني وخيرية أحمد – قطاع للبيع · 15 د (الإذاعة المصرية)" },
    { id: "PqQTalqcHes", title: "عجبي – بطولة يحيى الفخراني وخيرية أحمد – واجه الحقيبة · 11 د (الإذاعة المصرية)" },
    { id: "fSgpk5veYaU", title: "عجبي – بطولة يحيى الفخراني وخيرية أحمد – مرشح للرئاسة · 15 د (الإذاعة المصرية)" },
    { id: "NJRA1lfkhxc", title: "عجبي – بطولة يحيى الفخراني وخيرية أحمد – من مالي ولا يهنالي · 12 د (الإذاعة المصرية)" },
    { id: "MH9IoPXfQEM", title: "مش معقول – بطولة حسن عابدين – مناقصة لتوريد راقصة · 25 د · مع خيرية أحمد (قناة «TAMER_EMAM+2»)" },
    { id: "cnCpXdK46Vs", title: "مش معقول – بطولة حسن عابدين – حمى الثانوية العامة · 28 د · مع خيرية أحمد، فاروق نجيب (قناة «TAMER_EMAM+2»)" },
    { id: "P1CDbJFQoA4", title: "مش معقول – بطولة حسن عابدين – برجاء اتخاذ اللازم · 27 د · مع خيرية أحمد، حسن حسني (قناة «TAMER_EMAM+2»)" },
    { id: "KPuesnBU12I", title: "مش معقول – بطولة حسن عابدين – شقاوة كبار · 31 د · مع خيرية أحمد، عبد الرحمن أبو زهرة (قناة «TAMER_EMAM+2»)" },
    { id: "NBeBoNvshZE", title: "مش معقول – بطولة حسن عابدين – دنيا المسلسلات · 28 د · مع عايدة كامل، فاروق نجيب (قناة «TAMER_EMAM+2»)" },
    { id: "NfhMdnMgeOE", title: "مش معقول – بطولة حسن عابدين – العمولة حقي أنا · 27 د · مع خيرية أحمد، حسن حسني (قناة «TAMER_EMAM+2»)" },
    { id: "O7qXHjxB1-M", title: "مش معقول – بطولة حسن عابدين – في بيتنا تليفون · 28 د · مع خيرية أحمد (قناة «TAMER_EMAM+2»)" },
    { id: "VLQqoBAjtc8", title: "مش معقول – بطولة حسن عابدين – إضراب العرسان · 30 د · مع خيرية أحمد، عبد الرحمن أبو زهرة (قناة «TAMER_EMAM+2»)" },
    { id: "XASmoqA8aHo", title: "مش معقول – بطولة حسن عابدين – القاهرة حبي · 30 د · مع فاروق نجيب (قناة «TAMER_EMAM+2»)" },
    { id: "ZlE7pHy5gFc", title: "مش معقول – بطولة حسن عابدين – وبراءة الأطفال في عينيه · 28 د · مع خيرية أحمد (قناة «TAMER_EMAM+2»)" },
    { id: "gmSHTnh41lw", title: "مش معقول – بطولة حسن عابدين – مكتب السفريات · 29 د · مع خيرية أحمد، فاروق نجيب (قناة «TAMER_EMAM+2»)" },
    { id: "oi0lfDbLmb0", title: "مش معقول – بطولة حسن عابدين – شكرًا لرجل البريد · 29 د · مع خيرية أحمد، إنعام سالوسة (قناة «TAMER_EMAM+2»)" },
    { id: "ye3H7sG2v08", title: "مش معقول – بطولة حسن عابدين – مين ما يحبش عطوه · 31 د · مع خيرية أحمد، سناء مظهر، نادية فهمي (قناة «TAMER_EMAM+2»)" },
    { id: "8jYsGAFqSYQ", title: "مش معقول – بطولة يحيى الفخراني – أهلي ولازمالك · 27 د · مع خيرية أحمد، إنعام سالوسة (قناة «TAMER_EMAM+2»)" },
    { id: "XkpSdCMc5OE", title: "مش معقول – بطولة عبد الرحمن أبو زهرة – المهرجان الوطني للزبالة · 29 د · مع خيرية أحمد (قناة «TAMER_EMAM+2»)" },
    { id: "8feM_rMBhfk", title: "مش معقول – مجنون الشهرة · 27 د (الإذاعة المصرية)" },
    { id: "Uv-0fGkvZmg", title: "مش معقول – العُزاب · 26 د (الإذاعة المصرية)" },
    { id: "qvjQd4y490E", title: "مش معقول – حلم ولا علم · 26 د (الإذاعة المصرية)" },
    { id: "7iky8qqfCk0", title: "مش معقول – تسليم القط مفتاح الكرار · 27 د (الإذاعة المصرية)" },
    { id: "51nsARD9III", title: "مش معقول – أوهام الغيرة · 22 د (الإذاعة المصرية)" },
  ],
  sourceUrl: "https://www.youtube.com/watch?v=niYzBiiazFQ",
  sourceLabelAr: "افتح «الدنيا على جناح يمامة» على يوتيوب",
  channelUrl: "https://www.youtube.com/channel/UCAQnc1YhLYYXa0JLhqRH01A",
  channelLabelAr: "قناة الإذاعة المصرية على يوتيوب",
  grouped: true,
  tabs: [
    { href: "/serials", labelAr: "🎧 مسموعة · تعمل والشاشة مقفولة", labelEn: "🎧 Audio · works with screen locked" },
    { href: "/serials-yt", labelAr: "📺 على يوتيوب", labelEn: "📺 On YouTube" },
  ],
});

/** Radio song programmes (البرامج الغنائية) found only on the official Egyptian Radio YouTube channel. */
export const GHINAA_YT_SERIES = createYtSeries({
  slug: "ghinaayt",
  route: "/ghinaa-yt",
  storeKey: "smart-radio:ghinaa-yt:v1",
  titleAr: "البرامج الغنائية – يوتيوب فقط",
  titleEn: "Radio song programmes — YouTube",
  subAr: "برامج غير موجودة صوتًا في أرشيف الإنترنت · قناة الإذاعة المصرية الرسمية وقنوات محبّي الطرب",
  subEn: "Radio operettas not on the Internet Archive — official Egyptian Radio channel",
  mark: "🎶",
  // The three official playlists (البرامج الغنائية · الصور الغنائية · الأوبريتات الغنائية), minus those with an audio copy.
  videos: [
    { id: "wFsgOvSI_n8", title: "برنامج غنائي: الصابرين على خير · 30 د" },
    { id: "z1_u8_WoS5c", title: "برنامج غنائي: كتاب الثورة · 26 د" },
    { id: "2r68ZV3IumI", title: "برنامج غنائي: شهريار · 60 د" },
    { id: "3jJVfQP9G4Y", title: "برنامج غنائي: العَالَم الأكبر · 28 د" },
    { id: "kXqg013l2vI", title: "برنامج غنائي: وحدة الشرق · 21 د" },
    { id: "W3G2UBH_Qmo", title: "برنامج غنائي: عين الحسود · 31 د" },
    { id: "4wc2Bi-EoIw", title: "برنامج غنائي: كذبة واحدة · 29 د" },
    { id: "P_aLU5Tmj4E", title: "برنامج غنائي: العرب للعرب · 23 د" },
    { id: "072Pzu-hBsc", title: "برنامج غنائي: تفاريح رمضان · 22 د" },
    { id: "FiaZAzA4_c4", title: "صورة غنائية: رحلة شباب · 14 د" },
    { id: "Z_sI6-KSQ6w", title: "صورة غنائية: ميلاد الجمهورية العربية المتحدة · 16 د" },
    { id: "YRebQXt7Uqk", title: "صورة غنائية: من ليالي الأندلس · 15 د" },
    { id: "CDxWsyWXz_s", title: "صورة غنائية: الشارع الجديد · 17 د" },
    { id: "mDxiip5sJw4", title: "صورة غنائية: الخبازين · 15 د" },
    { id: "1yLPYtw1sjU", title: "صورة غنائية: الجيش عشرين مليون · 13 د" },
    { id: "0J8FvSf6NLQ", title: "صورة غنائية: أفراح · 29 د" },
    { id: "PN58PXI8iNI", title: "صورة غنائية: بُستان · 28 د" },
    { id: "EedbMrSen2I", title: "صورة غنائية: أجازة سعيدة · 17 د" },
    { id: "oEkHZM7am0M", title: "صورة غنائية: في دُكَّان بَقَّال · 12 د" },
    { id: "AwOq6j77gLI", title: "صورة غنائية: فرح صعيدي · 10 د" },
    { id: "-eegwDGIk8w", title: "صورة غنائية: زفة العروسة · 20 د" },
    { id: "Ohefb4SE-18", title: "صورة غنائية: أرض السلام · 11 د" },
    { id: "IEf7jja2RKs", title: "صورة غنائية: هنا القاهرة · 8 د" },
    { id: "1f6NRYK-agA", title: "صورة غنائية: القرية الخضراء · 21 د" },
    { id: "k5HoSaazRdA", title: "صورة غنائية: خيرات رمضان · 15 د" },
    { id: "DpqR3zGC1Cc", title: "صورة غنائية: يوم الفرح – عفاف راضي – محمد ثروت · 26 د" },
    { id: "BxpZ4sX7uNM", title: "أوبريت: طريق السلامة · 31 د" },
    { id: "Yhb3qw4emcc", title: "أوبريت: الرجل السعيد · 24 د" },
    { id: "S9WjoysoWE4", title: "أوبريت: فجر جديد (فجر 23 يوليو 1962) – شادية، نجاة، فايزة أحمد، فايدة كامل، وردة · كلمات عبد الوهاب محمد · ألحان بليغ حمدي · 9 د (قناة «assim almaghibi»)" },
    { id: "KUd20k3PTXw", title: "أوبريت: أفراح رمضان – سيد إسماعيل، محمد عبد المطلب، محمد رشدي، كارم محمود، صفاء أبو السعود · 20 د (قناة «اذاعتنا-4»)" },
    { id: "9H9M_SmLe-o", title: "أوبريت: ليلة من ألف ليلة · 88 د (قناة «Ibrahim Khalid»)" },
    { id: "2uczALncxRQ", title: "أوبريت: عزيزة ويونس (الجزء الأول) – صباح، محمد جمال · 66 د (قناة «همسة»)" },
    { id: "S5zheGRNGrs", title: "أوبريت: عزيزة ويونس (الجزء الثاني) – صباح، محمد جمال · 57 د (قناة «همسة»)" },
    { id: "DXZTQ82u3O4", title: "أوبريت: ماسية البدوية · 45 د (قناة «محمد ابوعطية»)" },
    { id: "igyQnjg5998", title: "أوبريت: موسم العز (الأخوين رحباني) – صباح، نصري شمس الدين، وديع الصافي · 82 د (قناة «kamaleng1»)" },
  ],
  sourceUrl: "https://www.youtube.com/playlist?list=PLU-ZPntr7KxY3K92oHAz5wyO4CRue8tjp",
  sourceLabelAr: "قائمة «البرامج الغنائية» على يوتيوب",
  channelUrl: "https://www.youtube.com/channel/UCAQnc1YhLYYXa0JLhqRH01A",
  channelLabelAr: "قناة الإذاعة المصرية على يوتيوب",
  tabs: [
    { href: "/ghinaa", labelAr: "🎧 مسموعة · تعمل والشاشة مقفولة", labelEn: "🎧 Audio · works with screen locked" },
    { href: "/ghinaa-yt", labelAr: "📺 على يوتيوب", labelEn: "📺 On YouTube" },
  ],
});

/** «كلمتين وبس» episodes found only on the official Egyptian Radio YouTube playlist (not on the Internet Archive). */
export const KELMETEEN_YT_SERIES = createYtSeries({
  slug: "kelmeteenyt",
  route: "/kelmeteen-yt",
  storeKey: "smart-radio:kelmeteen-yt:v1",
  titleAr: "كلمتين وبس – حلقات يوتيوب",
  titleEn: "Kelmeteen W Bass — YouTube episodes",
  subAr: "حلقات غير موجودة في أرشيف الإنترنت · قناة الإذاعة المصرية الرسمية",
  subEn: "Episodes not on the Internet Archive — official Egyptian Radio channel",
  mark: "🎙",
  videos: [
    { id: "YAFjofsqVkA", title: "الحُب" },
    { id: "1pWpUV_sRIA", title: "مِهَن السيدات" },
    { id: "DPHYjECep_E", title: "سكة السلامة" },
    { id: "iDf5C156IXM", title: "جوازة عجّالي" },
  ],
  sourceUrl: "https://www.youtube.com/playlist?list=PLU-ZPntr7KxbEv2sCOZ7uAk1zxpNkwV67",
  sourceLabelAr: "قائمة «كلمتين وبس» على قناة الإذاعة المصرية",
  channelUrl: "https://www.youtube.com/channel/UCAQnc1YhLYYXa0JLhqRH01A",
  channelLabelAr: "قناة الإذاعة المصرية على يوتيوب",
});

/** Religious songs that are not on the Internet Archive (no official uploads; fan channels). */
export const RELIGIOUS_YT_SERIES = createYtSeries({
  slug: "religiousyt",
  route: "/religious-yt",
  storeKey: "smart-radio:religious-yt:v1",
  titleAr: "الأغاني الدينية – يوتيوب",
  titleEn: "Religious songs — YouTube",
  subAr: "أغانٍ غير موجودة في أرشيف الإنترنت · نجاة الصغيرة · شادية",
  subEn: "Songs not on the Internet Archive — Nagat, Shadia",
  mark: "🕌",
  videos: [
    { id: "6pB_xtia1U8", title: "نجاة الصغيرة – يا حبيب الله والناس يا نور السماء (1950) · ألحان: رياض السنباطي (قناة «خيال السنباطي»)" },
    { id: "5NfAGxMLGmo", title: "نجاة الصغيرة – قصائد دينية من ألحان رياض السنباطي (مجموعة) · 35 د (قناة «العاشق للطرب الأصيل»)" },
    { id: "cXkDfyV2SXE", title: "نجاة الصغيرة – يا رب انصر أمتنا · ألحان: رياض السنباطي (قناة «خيال السنباطي»)" },
    { id: "IDExmRqYU8M", title: "نجاة الصغيرة – ناديت بإيماني · كلمات: عبد الفتاح مصطفى · ألحان: جمال سلامة (قناة «Mohamed shehata»)" },
    { id: "6IRd7noTimE", title: "نجاة الصغيرة – قلوب هداها الله · ألحان: جمال سلامة (قناة «Mohamed shehata»)" },
    { id: "obPxlWcHOms", title: "نجاة الصغيرة – سبّحت يا ربي ذاتك · ألحان: جمال سلامة (قناة «SAKER KW»)" },
    { id: "hXkih4Nzxrs", title: "نجاة الصغيرة – يا رب أبدعت ملكك + قلوب هداها الله (قناة «rafia jalel»)" },
    { id: "dpqPdOZ6t8M", title: "نجاة الصغيرة – يا طاعة الديان (دعاء) (قناة «محمد المرسي»)" },
    { id: "U9rulpUMHY0", title: "نجاة الصغيرة – محمد يا رسول الله (قناة «يحيى جان»)" },
    { id: "Kd9xwpsHVuA", title: "نجاة الصغيرة – نجوى الرسول (قناة «حماد مزيد»)" },
    { id: "kITNU3nMGHI", title: "شادية – خد بإيدي (فيديو حفل الليلة المحمدية 13/11/1986) (قناة «Shadia Forever»)" },
    { id: "lfALAm-XYKg", title: "شادية – دعاء سبحانك (قناة «Haloumme»)" },
    { id: "HTd00VvG5-Q", title: "شادية – سبحانك (من فيلم «ليلة من عمري») (قناة «sho sho»)" },
  ],
  sourceUrl: "https://www.youtube.com/watch?v=6pB_xtia1U8",
  sourceLabelAr: "قنوات محبّي الطرب على يوتيوب (لا توجد رفعات رسمية)",
  channelUrl: "https://www.youtube.com/watch?v=IDExmRqYU8M",
  channelLabelAr: "ناديت بإيماني على يوتيوب",
  grouped: true,
  wordsAr: { item: "أغنية", group: "مطرب", open: "اضغط على اسم المطرب لعرض أغانيه" },
  tabs: [
    { href: "/religious-songs", labelAr: "🎧 مسموعة · تعمل والشاشة مقفولة", labelEn: "🎧 Audio · works with screen locked" },
    { href: "/religious-yt", labelAr: "📺 على يوتيوب", labelEn: "📺 On YouTube" },
    { href: "/religious-tatr", labelAr: "🎬 تترات المسلسلات", labelEn: "🎬 Serial themes" },
  ],
});

/** Arabic-language programmes available only on YouTube. */
export const ARABIC_YT_SERIES = createYtSeries({
  slug: "arabicyt",
  route: "/arabic-yt",
  storeKey: "smart-radio:arabic-yt:v1",
  titleAr: "اللغة العربية – يوتيوب",
  titleEn: "Arabic language — YouTube",
  subAr: "لسان العرب لفراج الطيب · قول على قول لحسن الكرمي · قل ولا تقل من الإذاعة المصرية",
  subEn: "Lisan Al-Arab, Qawl Ala Qawl, Qul wa La Taqul",
  mark: "📚",
  videos: [
    { id: "XvgPIJtJSXk", title: "لسان العرب – فراج الطيب – بشار ابن برد · 10 د (قناة «FARAJ ALTAIB»)" },
    { id: "7P6sBkemHF0", title: "لسان العرب – فراج الطيب – الدنيا · 16 د (قناة «FARAJ ALTAIB»)" },
    { id: "X0BB3LpMWVo", title: "لسان العرب – فراج الطيب – جزاء العاملين · 12 د (قناة «FARAJ ALTAIB»)" },
    { id: "-KJTQyDPyJE", title: "لسان العرب – فراج الطيب – من كلام الأحنف بن قيس · 14 د (قناة «FARAJ ALTAIB»)" },
    { id: "iHf6BHpGWgg", title: "لسان العرب – فراج الطيب – من كلام البلغاء · 8 د (قناة «FARAJ ALTAIB»)" },
    { id: "su2EbMotTV8", title: "لسان العرب – فراج الطيب – من مشاهد الهجرة النبوية · 10 د (قناة «FARAJ ALTAIB»)" },
    { id: "eePL--5rUP4", title: "لسان العرب – فراج الطيب – امية بن أبى الصلت · 9 د (قناة «FARAJ ALTAIB»)" },
    { id: "Ljo5B9ub5TI", title: "لسان العرب – فراج الطيب – سنان بن الفحل · 14 د (قناة «FARAJ ALTAIB»)" },
    { id: "FgBSMW-jpYM", title: "لسان العرب – فراج الطيب – وصف الأسد · 15 د (قناة «FARAJ ALTAIB»)" },
    { id: "PPLPnCuofbk", title: "لسان العرب – فراج الطيب – مشاهير الشعراء · 12 د (قناة «FARAJ ALTAIB»)" },
    { id: "glqO9UDq84Y", title: "لسان العرب – فراج الطيب – من فنون البيان العربي · 12 د (قناة «FARAJ ALTAIB»)" },
    { id: "Ak4PeJBhCp4", title: "لسان العرب – فراج الطيب – من فضائل العلم · 8 د (قناة «FARAJ ALTAIB»)" },
    { id: "oV0Ju9_j7uU", title: "لسان العرب – فراج الطيب – من أقوال العرب · 12 د (قناة «FARAJ ALTAIB»)" },
    { id: "sl6hzCnwiG8", title: "لسان العرب – فراج الطيب – من أحاديث النبي صل الله عليه وسلم · 16 د (قناة «FARAJ ALTAIB»)" },
    { id: "QLT1U89vFPU", title: "لسان العرب – فراج الطيب – من حكم العرب · 14 د (قناة «FARAJ ALTAIB»)" },
    { id: "VAaw93uojwk", title: "لسان العرب – فراج الطيب – خلق الانسان · 16 د (قناة «FARAJ ALTAIB»)" },
    { id: "MIh2DDramVc", title: "لسان العرب – فراج الطيب – من كلام الامام على · 9 د (قناة «FARAJ ALTAIB»)" },
    { id: "DZHOTMewdro", title: "لسان العرب – فراج الطيب – كلام في كتمان الأسرار · 13 د (قناة «FARAJ ALTAIB»)" },
    { id: "Wn9RQQ2p2Ns", title: "لسان العرب – فراج الطيب – جنات عدن · 14 د (قناة «FARAJ ALTAIB»)" },
    { id: "nkTIDxr97NE", title: "لسان العرب – فراج الطيب – عمرو بن كلثوم · 7 د (قناة «FARAJ ALTAIB»)" },
    { id: "8DLZcpZoDJo", title: "لسان العرب – فراج الطيب – فضل العربية وما اختصت به على سائر اللغات · 6 د (قناة «FARAJ ALTAIB»)" },
    { id: "3XXs12AnmuU", title: "لسان العرب – فراج الطيب – الربيع · 5 د (قناة «FARAJ ALTAIB»)" },
    { id: "WbcjKpAxeow", title: "لسان العرب – فراج الطيب – جرير والشعراء · 7 د (قناة «FARAJ ALTAIB»)" },
    { id: "dE7uH8mcyqc", title: "لسان العرب – فراج الطيب – جاء في المثل العربي · 16 د (قناة «FARAJ ALTAIB»)" },
    { id: "EAb062U6p1Y", title: "لسان العرب – فراج الطيب – اسلام عمير بن وهب · 12 د (قناة «FARAJ ALTAIB»)" },
    { id: "Mh8S1j-n8wI", title: "لسان العرب – فراج الطيب – فن المدح · 12 د (قناة «FARAJ ALTAIB»)" },
    { id: "870hhYSHH6k", title: "لسان العرب – فراج الطيب – دعاء الأعراب · 15 د (قناة «FARAJ ALTAIB»)" },
    { id: "_aZifTKrHv8", title: "لسان العرب – فراج الطيب – أشعر شعراء المعلقات · 9 د (قناة «FARAJ ALTAIB»)" },
    { id: "qTWL9qyChSA", title: "لسان العرب – فراج الطيب – الشكر والثناء · 15 د (قناة «FARAJ ALTAIB»)" },
    { id: "9hEOUWflyXQ", title: "لسان العرب – فراج الطيب – الشعر · 17 د (قناة «FARAJ ALTAIB»)" },
    { id: "p1aeTyDaTsk", title: "لسان العرب – فراج الطيب – الشعر والشعراء · 15 د (قناة «FARAJ ALTAIB»)" },
    { id: "HDa7W_wxh0o", title: "لسان العرب – فراج الطيب – الشباب الذاهب · 12 د (قناة «FARAJ ALTAIB»)" },
    { id: "LfnLnkzfWF0", title: "لسان العرب – فراج الطيب – الصدق · 16 د (قناة «FARAJ ALTAIB»)" },
    { id: "m13ZQGKozLM", title: "لسان العرب – فراج الطيب – السجعة الموحدة · 7 د (قناة «FARAJ ALTAIB»)" },
    { id: "roopSdtBWY0", title: "لسان العرب – فراج الطيب – السائل والمسئول · 13 د (قناة «FARAJ ALTAIB»)" },
    { id: "rH3ElSV1kSo", title: "لسان العرب – فراج الطيب – المشورة والمشورة والشورى · 10 د (قناة «FARAJ ALTAIB»)" },
    { id: "FIhG5syLGtU", title: "لسان العرب – فراج الطيب – الكتابة · 10 د (قناة «FARAJ ALTAIB»)" },
    { id: "SxOGkjcye0c", title: "لسان العرب – فراج الطيب – الجبن والفرار · 10 د (قناة «FARAJ ALTAIB»)" },
    { id: "JB2kkmKYDhw", title: "لسان العرب – فراج الطيب – الاستعاذة · 11 د (قناة «FARAJ ALTAIB»)" },
    { id: "PKj8lPCIfmg", title: "لسان العرب – فراج الطيب – الامام على كرم الله وجهه · 12 د (قناة «FARAJ ALTAIB»)" },
    { id: "YW8qdFsgv0s", title: "لسان العرب – فراج الطيب – الاحنف بن قيس · 11 د (قناة «FARAJ ALTAIB»)" },
    { id: "AOVuqZQymhQ", title: "لسان العرب – فراج الطيب – الأعشى بن قيس · 11 د (قناة «FARAJ ALTAIB»)" },
    { id: "rp-9iOLTbcQ", title: "لسان العرب – فراج الطيب – الحلم والغضب · 12 د (قناة «FARAJ ALTAIB»)" },
    { id: "YUkmfV0NMdM", title: "لسان العرب – فراج الطيب – حسب وحسب · 12 د (قناة «FARAJ ALTAIB»)" },
    { id: "zWry9WAG51c", title: "لسان العرب – فراج الطيب – حسان بن ثابت · 13 د (قناة «FARAJ ALTAIB»)" },
    { id: "3cDSx9o9CeQ", title: "قول على قول – حسن الكرمي – حلقة كاملة [4] · 46 د (قناة «عبدالكريم العنزي»)" },
    { id: "lop6h6pi230", title: "قول على قول – حسن الكرمي – حلقة كاملة [5] · 47 د (قناة «عبدالكريم العنزي»)" },
    { id: "XloY6Spv6GA", title: "قول على قول – حسن الكرمي – حلقة كاملة [6] · 47 د (قناة «عبدالكريم العنزي»)" },
    { id: "hh9gO65nmqw", title: "قول على قول – حسن الكرمي – حلقة كاملة [7] · 47 د (قناة «عبدالكريم العنزي»)" },
    { id: "b3BFmQchhN4", title: "قول على قول – حسن الكرمي – حلقة كاملة [8] · 46 د (قناة «عبدالكريم العنزي»)" },
    { id: "6V21gaTyUlU", title: "قول على قول – حسن الكرمي – «البيّنة على من ادّعى» · 28 د (قناة «ارشيف الاذاعات»)" },
    { id: "vG6xr_J1mWw", title: "قل ولا تقل – القناة الرسمية للإذاعة المصرية – صَنف ↔ صِنف · دقيقة (الإذاعة المصرية)" },
    { id: "MYRdd_9qRKk", title: "قل ولا تقل – القناة الرسمية للإذاعة المصرية – مَنخُل ↔ مُنخُل · دقيقة (الإذاعة المصرية)" },
    { id: "xZzf_metv6M", title: "قل ولا تقل – القناة الرسمية للإذاعة المصرية – منسوب ↔ مستوى · دقيقة (الإذاعة المصرية)" },
    { id: "1IPywmKjgg0", title: "قل ولا تقل – القناة الرسمية للإذاعة المصرية – مهبَط ↔ مهبِط · دقيقة (الإذاعة المصرية)" },
    { id: "BePtSf2T0AE", title: "قل ولا تقل – بصوت براء المطيعي – مقطع 1 · 78 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "LV2QeXLdXy4", title: "قل ولا تقل – بصوت براء المطيعي – مقطع 2 · 63 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "j2tWKdGX7Ec", title: "قل ولا تقل – بصوت براء المطيعي – مقطع 3 · 64 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "b3deiV8MgyM", title: "قل ولا تقل – بصوت براء المطيعي – مقطع 4 · 85 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "Ps1ERlV_FDI", title: "قل ولا تقل – بصوت براء المطيعي – مقطع 5 · 86 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "uVvw-SLubKo", title: "قل ولا تقل – بصوت براء المطيعي – مقطع 6 · 74 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "i8GQEweuXOM", title: "قل ولا تقل – بصوت براء المطيعي – مقطع 7 · 80 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "gf8JT8pG2MQ", title: "قل ولا تقل – بصوت براء المطيعي – مقطع 8 · 58 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "eFzkcUShxqw", title: "قل ولا تقل – بصوت براء المطيعي – مقطع 9 · 77 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "MCTXPueDPl4", title: "قل ولا تقل – بصوت براء المطيعي – مقطع 10 · 99 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "FiZYYQYmEb8", title: "قل ولا تقل – بصوت براء المطيعي – مقطع 11 · 66 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "4Z1uofihuHs", title: "قل ولا تقل – بصوت براء المطيعي – مقطع 12 · 63 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "ZFCWS7wVHtI", title: "قل ولا تقل – بصوت براء المطيعي – مقطع 13 · 94 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "GfGSc6XKNOA", title: "قل ولا تقل – بصوت براء المطيعي – مقطع 14 · 85 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "HZ_3mZ-sE3Y", title: "قل ولا تقل – بصوت براء المطيعي – مقطع 15 · 59 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "Qc5berWplOU", title: "قل ولا تقل – بصوت براء المطيعي – مقطع 16 · 70 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "-uoXYar6ohg", title: "قل ولا تقل – بصوت براء المطيعي – مقطع 17 · 84 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "5TQJ951FU34", title: "قل ولا تقل – بصوت براء المطيعي – مقطع 18 · 74 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "_mMBoQe3bcU", title: "قل ولا تقل – بصوت براء المطيعي – مقطع 19 · 74 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "WMo1AhOfkHU", title: "قل ولا تقل – بصوت براء المطيعي – مقطع 20 · 92 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "OxLWeiz5x0c", title: "قل ولا تقل – بصوت براء المطيعي – مقطع 21 · 66 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "W1GKxPuTZDY", title: "قل ولا تقل – بصوت براء المطيعي – مقطع 22 · 64 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "Rr3ogB8YK8g", title: "قل ولا تقل – بصوت براء المطيعي – مقطع 23 · 77 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "W9Jc1z9uwOc", title: "قل ولا تقل – بصوت براء المطيعي – مقطع 24 · 37 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "2fq3gPH65xI", title: "قل ولا تقل – بصوت براء المطيعي – مقطع 25 · 64 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "ekArpy79Ick", title: "قل ولا تقل – بصوت جلال السيد وبراء المطيعي – مقطع 1 · 72 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "AXLxLBg5nFU", title: "قل ولا تقل – بصوت جلال السيد وبراء المطيعي – مقطع 2 · 61 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "j3LRVxDgdtU", title: "قل ولا تقل – بصوت جلال السيد وبراء المطيعي – مقطع 3 · 62 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "P-mBp0b6XSI", title: "قل ولا تقل – بصوت عزت سعد الدين وبراء المطيعي – مقطع 1 · 67 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "hKVvcaEyUec", title: "قل ولا تقل – بصوت علي عيسى – مقطع 1 · 69 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "t7pfZy0oP0A", title: "قل ولا تقل – بصوت علي عيسى – مقطع 2 · 37 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "p_743wzpa_k", title: "قل ولا تقل – بصوت علي عيسى – مقطع 3 · 36 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "NwF9jnKLTtY", title: "قل ولا تقل – بصوت علي عيسى – مقطع 4 · 47 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "Vlz-_JmbeKo", title: "قل ولا تقل – بصوت علي عيسى – مقطع 5 · 73 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "bhUTQFvB7xU", title: "قل ولا تقل – بصوت علي عيسى – مقطع 6 · 47 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "btupBap4P1Y", title: "قل ولا تقل – بصوت علي عيسى – مقطع 7 · 56 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "YWqDgE7F_l8", title: "قل ولا تقل – بصوت علي عيسى – مقطع 8 · 77 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "5k0Xx90_7sA", title: "قل ولا تقل – بصوت علي عيسى – مقطع 9 · 58 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "HapCjrEu5k4", title: "قل ولا تقل – بصوت علي عيسى – مقطع 10 · 56 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "_1ti1wwgv5c", title: "قل ولا تقل – مقاطع أخرى من الإذاعة المصرية – مقطع 1 · 66 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "W5Hc_078ugo", title: "قل ولا تقل – مقاطع أخرى من الإذاعة المصرية – مقطع 2 · 85 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "EEj-eiCVIss", title: "قل ولا تقل – مقاطع أخرى من الإذاعة المصرية – مقطع 3 · 61 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "4QlchAYvCfc", title: "قل ولا تقل – مقاطع أخرى من الإذاعة المصرية – مقطع 4 · 72 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "w7HEWLr2uLg", title: "قل ولا تقل – مقاطع أخرى من الإذاعة المصرية – مقطع 5 · 81 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "GrnXRQv9fuE", title: "قل ولا تقل – مقاطع أخرى من الإذاعة المصرية – مقطع 6 · 66 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "FjkxPQvskmY", title: "قل ولا تقل – مقاطع أخرى من الإذاعة المصرية – مقطع 7 · 69 ث (قناة «همس البيان .. عبدالحكيم قنديل»)" },
    { id: "SrMmTsTfSC4", title: "قل ولا تقل – مقاطع أخرى من الإذاعة المصرية – مقطع 8 · 68 ث (قناة «عبدالله محمد حسين اسماعيل»)" },
    { id: "JRcAohSOMsY", title: "قل ولا تقل – مقاطع أخرى من الإذاعة المصرية – مقطع 9 · 88 ث (قناة «عبدالله محمد حسين اسماعيل»)" },
    { id: "xbef_Y_idAQ", title: "قل ولا تقل – مقاطع أخرى من الإذاعة المصرية – مقطع 10 · 74 ث (قناة «Medhat Gobara»)" },
    { id: "M0gIkAUmHmQ", title: "قل ولا تقل – مقاطع أخرى من الإذاعة المصرية – مقطع 11 · 69 ث (قناة «البنيان المرصوص»)" },
    { id: "vt2MckUC8TY", title: "قل ولا تقل – مقاطع أخرى من الإذاعة المصرية – مقطع 12 · 35 ث (قناة «ربيع زيدان»)" },
    { id: "LoOVD1vVpYc", title: "قل ولا تقل – مقاطع أخرى من الإذاعة المصرية – مقطع 13 · 52 ث (قناة «اوسكار منوعات»)" },
  ],
  sourceUrl: "https://www.youtube.com/playlist?list=PLwwz6Y5EvKe2zdIvfkERA1GJu8g0wUxWy",
  sourceLabelAr: "قائمة «لسان العرب» على قناة فراج الطيب",
  channelUrl: "https://www.youtube.com/channel/UCAQnc1YhLYYXa0JLhqRH01A",
  channelLabelAr: "قناة الإذاعة المصرية على يوتيوب",
  grouped: true,
  wordsAr: { item: "حلقة", group: "برنامج", open: "اضغط على اسم البرنامج لعرض حلقاته" },
  tabs: [
    { href: "/arabic", labelAr: "🎧 مسموعة · تعمل والشاشة مقفولة", labelEn: "🎧 Audio · works with screen locked" },
    { href: "/arabic-yt", labelAr: "📺 على يوتيوب", labelEn: "📺 On YouTube" },
  ],
});

/** Hussein El-Imam's hidden-camera shows (TV, on YouTube). */
export const IMAM_CAMERA_SERIES = createYtSeries({
  slug: "imamcamera",
  route: "/hidden-camera",
  storeKey: "smart-radio:imam-camera:v1",
  titleAr: "الكاميرا الخفية – حسين الإمام",
  titleEn: "Hussein El-Imam — hidden camera",
  subAr: "حسين على الهوا · حسين في الاستديو · ما تيجي أقولك",
  subEn: "Hussein Ala El-Hawa · Hussein Fel Studio · Ma Tigi A'ollak",
  mark: "🎥",
  videos: [
    { id: "Jwf_iLSbRZM", title: "حسين على الهوا – مقلب في حسن الاسمر · 12 د (القاهرة والناس)" },
    { id: "wS9rcW8mwU4", title: "حسين على الهوا – مقلب في نيللي كريم · 12 د (القاهرة والناس)" },
    { id: "L86ekXu8N_M", title: "حسين على الهوا – مقلب في نادية مصطفى · 7 د (القاهرة والناس)" },
    { id: "AMlqkUSlYFM", title: "حسين على الهوا – مقلب في عزة بهاء · 11 د (القاهرة والناس)" },
    { id: "aooWehmIWLY", title: "حسين على الهوا – مقلب في سوسن بدر · 14 د (القاهرة والناس)" },
    { id: "aVQ_PwVbOmM", title: "حسين على الهوا – مقلب في حاتم ذوالفقار · 12 د (القاهرة والناس)" },
    { id: "5ES-QkzbkDU", title: "حسين على الهوا – مقلب في دنيا سمير غانم · 13 د (القاهرة والناس)" },
    { id: "t9ExMqY7JxY", title: "حسين على الهوا – مقلب في هالة فاخر · 12 د (القاهرة والناس)" },
    { id: "qMLCO5Xngu0", title: "حسين على الهوا – مقلب في عزت ابو عوف · 14 د (القاهرة والناس)" },
    { id: "RIVzBxYnSwo", title: "حسين على الهوا – مقلب في حنان سليمان · 12 د (القاهرة والناس)" },
    { id: "9NBMpWNpOwc", title: "حسين على الهوا – مقلب في مريم فخرالدين · 12 د (القاهرة والناس)" },
    { id: "lWXKY7WSQ8Q", title: "حسين على الهوا – مقلب في صلاح عبدالله · 12 د (القاهرة والناس)" },
    { id: "FugFs6hKYF0", title: "حسين على الهوا – مقلب في طارق فؤاد · 13 د (القاهرة والناس)" },
    { id: "ne4a7do5ygo", title: "حسين على الهوا – مقلب في ايناس مكي · 11 د (القاهرة والناس)" },
    { id: "1-2rDW9NmXw", title: "حسين على الهوا – مقلب في مظهر أبوالنجا · 8 د (القاهرة والناس)" },
    { id: "PYlY_WeMLnA", title: "حسين على الهوا – مقلب في حسن كامي · 14 د (القاهرة والناس)" },
    { id: "oMoZLNEMYgw", title: "حسين على الهوا – مقلب في ماجد الكدواني · 12 د (القاهرة والناس)" },
    { id: "J31bxgebGtI", title: "حسين على الهوا – مقلب في حجاج عبدالعظيم · 15 د (القاهرة والناس)" },
    { id: "994U3-6VrXs", title: "حسين على الهوا – مقلب في سيد زيان · 9 د (القاهرة والناس)" },
    { id: "Regn105aH70", title: "حسين على الهوا – مقلب في احمد زاهر · 10 د (القاهرة والناس)" },
    { id: "bLbFWwixoPM", title: "حسين على الهوا – مقلب في حسن مصطفى · 16 د (القاهرة والناس)" },
    { id: "flJaJOAONz4", title: "حسين على الهوا – مقلب في فريدة سيف النصر · 14 د (القاهرة والناس)" },
    { id: "gVzHUTxOVR8", title: "حسين على الهوا – مقلب في ندى بسيوني · 16 د (القاهرة والناس)" },
    { id: "JgaNk5B5N9g", title: "حسين على الهوا – مقلب في نهلة سلامة · 17 د (القاهرة والناس)" },
    { id: "bVz-8sWTUDU", title: "حسين على الهوا – مقلب في ماجد المصري · 14 د (القاهرة والناس)" },
    { id: "t3_LPdEMwsc", title: "حسين على الهوا – مقلب في رانيا يوسف · 14 د (القاهرة والناس)" },
    { id: "_4OoRhwSsss", title: "حسين على الهوا – مقلب في يونس شلبي · 15 د (القاهرة والناس)" },
    { id: "_4cyYe-PHV4", title: "حسين على الهوا – مقلب في سعاد نصر · 12 د (القاهرة والناس)" },
    { id: "pZerMJenlCk", title: "حسين على الهوا – مقلب في سمير الإسكندراني · 12 د (القاهرة والناس)" },
    { id: "GM_AwWZSxHo", title: "حسين على الهوا – مقلب في محمد لطفي · 10 د (القاهرة والناس)" },
    { id: "K8cfHjzE8ZM", title: "حسين على الهوا – مقلب في إيمان · 10 د (القاهرة والناس)" },
    { id: "Lx0-jELvibE", title: "حسين على الهوا – مقلب في سماح أنور · 10 د (القاهرة والناس)" },
    { id: "Unyt9yXPC_Q", title: "حسين على الهوا – مقلب في يوسف داود · 8 د (القاهرة والناس)" },
    { id: "_HrR94b5FvA", title: "حسين على الهوا – مقلب في حسين الشربيني · 14 د (قناة «Nader M»)" },
    { id: "HI-9AtBdX8o", title: "حسين على الهوا – مقلب في وفاء صادق · 14 د (قناة «Nader M»)" },
    { id: "Z8SLhmkloaI", title: "حسين على الهوا – مقلب في شعبان عبد الرحيم · 11 د (قناة «Nader M»)" },
    { id: "Zb10-iWguI0", title: "حسين على الهوا – مقلب في نشوى مصطفى · 8 د (قناة «احمد عطيه»)" },
    { id: "YzHKil1Sq74", title: "حسين في الاستديو – الحلقة 1 – محمد عبد الجواد · 11 د (القاهرة والناس)" },
    { id: "hBS3A0cT7kY", title: "حسين في الاستديو – الحلقة 2 – شرين · 14 د (القاهرة والناس)" },
    { id: "5emCr5t7cWU", title: "حسين في الاستديو – الحلقة 3 – مها احمد · 14 د (القاهرة والناس)" },
    { id: "nwQ90j0IvIQ", title: "حسين في الاستديو – الحلقة 4 – رامز جلال · 13 د (القاهرة والناس)" },
    { id: "KM_wpc1Aurc", title: "حسين في الاستديو – الحلقة 5 – محمد الصاوي · 14 د (القاهرة والناس)" },
    { id: "Xc6FNKl9mlA", title: "حسين في الاستديو – الحلقة 6 – شوقي شامخ · 15 د (القاهرة والناس)" },
    { id: "rMwjdF5yY50", title: "حسين في الاستديو – الحلقة 7 – عبدالله مشرف · 14 د (القاهرة والناس)" },
    { id: "GVO1zx76HFw", title: "حسين في الاستديو – الحلقة 8 – ألفت إمام · 14 د (القاهرة والناس)" },
    { id: "hvN-vFZk3to", title: "حسين في الاستديو – الحلقة 9 – داليا مصطفي · 13 د (القاهرة والناس)" },
    { id: "MWjHadzWa7E", title: "حسين في الاستديو – الحلقة 10 – محمد أبو داود · 12 د (القاهرة والناس)" },
    { id: "1lwbJJWRliY", title: "حسين في الاستديو – الحلقة 11 – خليل مرسي · 14 د (القاهرة والناس)" },
    { id: "fURaIBFT9uQ", title: "حسين في الاستديو – الحلقة 12 – علاء مرسي · 15 د (القاهرة والناس)" },
    { id: "LgAp5i2XugU", title: "حسين في الاستديو – الحلقة 13 – جمال إسماعيل · 11 د (القاهرة والناس)" },
    { id: "IotByh6DZ8s", title: "حسين في الاستديو – الحلقة 14 – ميرنا وليد · 12 د (القاهرة والناس)" },
    { id: "8hb21moZNQ8", title: "حسين في الاستديو – الحلقة 16 – خالد محمود · 13 د (القاهرة والناس)" },
    { id: "SrWn3nEVh3Q", title: "حسين في الاستديو – الحلقة 17 – امل رزق · 15 د (القاهرة والناس)" },
    { id: "UIq13RO-o4I", title: "حسين في الاستديو – الحلقة 18 – هند صبري · 14 د (القاهرة والناس)" },
    { id: "rkf1TdfDuOM", title: "حسين في الاستديو – الحلقة 19 – وفاء عامر · 12 د (القاهرة والناس)" },
    { id: "pX9QnMhyMW4", title: "حسين في الاستديو – الحلقة 20 – روجينا · 14 د (القاهرة والناس)" },
    { id: "IK5G1a7m8IA", title: "حسين في الاستديو – الحلقة 21 – محمد متولي · 15 د (القاهرة والناس)" },
    { id: "rysBhqoAvhs", title: "حسين في الاستديو – الحلقة 22 – حنان شوقي · 14 د (القاهرة والناس)" },
    { id: "VHp7rFtGaMk", title: "حسين في الاستديو – الحلقة 23 – عماد رشاد · 12 د (القاهرة والناس)" },
    { id: "JqSqkhJr_I4", title: "حسين في الاستديو – الحلقة 24 – طارق الدسوقي · 13 د (القاهرة والناس)" },
    { id: "D3Z3y41OqNM", title: "حسين في الاستديو – الحلقة 25 – سهير المرشدي · 11 د (القاهرة والناس)" },
    { id: "WqxHo6RLafo", title: "حسين في الاستديو – الحلقة 26 – فايزة كمال · 13 د (القاهرة والناس)" },
    { id: "FAx0jK8gEAs", title: "حسين في الاستديو – الحلقة 27 – نهي العمروسي · 13 د (القاهرة والناس)" },
    { id: "Jyc3viR9GRc", title: "حسين في الاستديو – الحلقة 28 – أحمد حلاوة · 13 د (القاهرة والناس)" },
    { id: "jyvTGLNX31w", title: "حسين في الاستديو – الحلقة 29 – أحمد ماهر · 15 د (القاهرة والناس)" },
    { id: "DimK7h_izcQ", title: "حسين في الاستديو – الحلقة 30 – محمد يوسف · 11 د (القاهرة والناس)" },
    { id: "gc_v_aCjI-s", title: "ما تيجي أقولك – مقلب في انجى المقدم · 33 د (قناة البرنامج الرسمية)" },
    { id: "1zP2JMruOXM", title: "ما تيجي أقولك – مقلب في محمد سليمان · 25 د (قناة البرنامج الرسمية)" },
    { id: "VlEFUyx8MOI", title: "ما تيجي أقولك – مقلب في ميمي جمال · 33 د (قناة البرنامج الرسمية)" },
    { id: "P4m092TW4Po", title: "ما تيجي أقولك – مقلب في انتصار · 31 د (قناة البرنامج الرسمية)" },
    { id: "Sl5IIT0NtGU", title: "ما تيجي أقولك – مقلب في امينة · 34 د (قناة البرنامج الرسمية)" },
    { id: "F4o45KXaViU", title: "ما تيجي أقولك – مقلب في ايساف · 26 د (قناة البرنامج الرسمية)" },
    { id: "3u40UCRDxkc", title: "ما تيجي أقولك – مقلب في دينا ابو السعود · 35 د (قناة البرنامج الرسمية)" },
    { id: "754d9Fs0tzY", title: "ما تيجي أقولك – مقلب في اسامة اسعد · 33 د (قناة البرنامج الرسمية)" },
    { id: "WGlrE7WOeeQ", title: "ما تيجي أقولك – مقلب في ممدوح فرج · 27 د (قناة البرنامج الرسمية)" },
    { id: "Jimj3VSGUBQ", title: "ما تيجي أقولك – مقلب في ايناس كامل · 36 د (قناة البرنامج الرسمية)" },
    { id: "5_CynDV8gMU", title: "ما تيجي أقولك – مقلب في دنيا المصرى · 8 د (قناة البرنامج الرسمية)" },
    { id: "a5Y1tKb9-O0", title: "ما تيجي أقولك – مقلب في هيثم · 32 د (قناة البرنامج الرسمية)" },
    { id: "l1FlfD9fjJA", title: "ما تيجي أقولك – مقلب في تاتيانا · 26 د (قناة البرنامج الرسمية)" },
    { id: "MBTk1kXusQM", title: "ما تيجي أقولك – مقلب في شريف رمزي وسامح العريان (الحلقة 17) · 11 د (قناة «Elnegmaaaa»)" },
    { id: "KzbFO5aikp8", title: "ما تيجي أقولك – مقلب في ساندي · 32 د (قناة «Ahmedhelmy.sandy.jannat.lovers»)" },
    { id: "VGnKSDWIPPQ", title: "ما تيجي أقولك – مقلب في الحلقة الخامسة (الجزء 1) · 14 د (قناة «HusseinAlimam»)" },
    { id: "Iqp-gC-22qE", title: "ما تيجي أقولك – مقلب في مروى · 15 د (قناة «Marwa Official»)" },
    { id: "MC56CKG5mws", title: "ما تيجي أقولك – مقلب في منار محمود سعد · 14 د (قناة «الموسيقار سامح الأمير»)" },
  ],
  sourceUrl: "https://www.youtube.com/playlist?list=PLLKtYa66k8TOyYuAxjs3wSm8cEStrP3jw",
  sourceLabelAr: "قائمة «حسين على الهوا» على قناة القاهرة والناس",
  channelUrl: "https://www.youtube.com/playlist?list=PLLKtYa66k8TOqtXRJPOXAHTk40jEweX1E",
  channelLabelAr: "قائمة «حسين في الاستديو» على قناة القاهرة والناس",
  grouped: true,
  wordsAr: { item: "حلقة", group: "برنامج", open: "اضغط على اسم البرنامج لعرض حلقاته" },
});

/** Opening/closing themes of classic Egyptian religious TV serials (official Maspero / Sono Cairo channels unless labelled). */
export const RELIGIOUS_TATR_SERIES = createYtSeries({
  slug: "religioustatr",
  route: "/religious-tatr",
  storeKey: "smart-radio:religious-tatr:v1",
  titleAr: "تترات المسلسلات الدينية",
  titleEn: "Religious serial themes",
  subAr: "مقدمات ونهايات المسلسلات الدينية والتاريخية القديمة · ماسبيرو زمان · ماسبيرو دراما · صوت القاهرة",
  subEn: "Opening and closing themes of classic Egyptian religious serials",
  mark: "🎬",
  videos: [
    { id: "77bSvCsmgB4", title: "محمد رسول الله – تتر البداية – الجزء الأول (قناة «صوت القاهرة»)" },
    { id: "tf9PBJ8abUg", title: "محمد رسول الله – تتر البداية – الجزء الثاني (قناة «صوت القاهرة»)" },
    { id: "JqiWMFBIZxY", title: "محمد رسول الله – تتر النهاية – الجزء الثاني (قناة «صوت القاهرة»)" },
    { id: "Ihtdb5NX5AI", title: "محمد رسول الله – تتر المسلسل (قناة «صوت القاهرة»)" },
    { id: "FdjA2KYsrgk", title: "على هامش السيرة – تتر البداية والنهاية · ياسمين الخيام «يا رسول الله يا نعم الأمين» (قناة «Marwa El-Naggar – غير رسمية»)" },
    { id: "OVhqcMz8S5o", title: "لا إله إلا الله – تتر المسلسل · محمد رشدي (قناة «جامع التراث الديني – غير رسمية»)" },
    { id: "Ljk_zY8dzic", title: "الكعبة المشرفة – تتر البداية · محمد قنديل · ألحان محمد الموجي (قناة «ماسبيرو زمان»)" },
    { id: "ykhWrkW1Oak", title: "الكعبة المشرفة – تتر النهاية · محمد قنديل (قناة «ذكريات من عمر فات – التليفزيون المصري»)" },
    { id: "iRVDCjw9V4Y", title: "الأزهر الشريف منارة الإسلام – تتر البداية · محمد رشدي (قناة «ذكريات من عمر فات – التليفزيون المصري»)" },
    { id: "C8Rx2r0FjhE", title: "القضاء في الإسلام – تتر البداية – الجزء الأول (قناة «ماسبيرو زمان»)" },
    { id: "hti7IdFWK-8", title: "القضاء في الإسلام – تتر النهاية – الجزء الأول (قناة «ماسبيرو زمان»)" },
    { id: "a8Sg-2Oz5-A", title: "وجاء الإسلام بالسلام – تتر البداية (قناة «ماسبيرو زمان»)" },
    { id: "efr_TKJ85X8", title: "وجاء الإسلام بالسلام – تتر النهاية (قناة «ماسبيرو زمان»)" },
    { id: "8WpnhhIFCDg", title: "رسول الإنسانية – تتر البداية · علي الحجار · كلمات أحمد شفيق كامل (قناة «ماسبيرو زمان»)" },
    { id: "BXT0WihxJcE", title: "رسول الإنسانية – تتر النهاية (قناة «ماسبيرو زمان»)" },
    { id: "NG_vhChdkMU", title: "نور الإيمان – تتر البداية · ياسمين الخيام · ألحان جمال سلامة (قناة «ماسبيرو زمان»)" },
    { id: "zVjnhmaFyqc", title: "نور الإيمان – تتر النهاية (قناة «ماسبيرو زمان»)" },
    { id: "ZjKCeFuMWzM", title: "مشرق النور – تتر البداية (قناة «ماسبيرو زمان»)" },
    { id: "NVlNWA2lA0A", title: "مشرق النور – تتر النهاية (قناة «ماسبيرو زمان»)" },
    { id: "F_cn_mEl8Y8", title: "الإمام محمد عبده – تتر البداية · كلمات سيد حجاب · ألحان محمد سلطان (قناة «ماسبيرو زمان»)" },
    { id: "stPVQ2c1Neg", title: "الإمام محمد عبده – تتر النهاية (قناة «ماسبيرو زمان»)" },
    { id: "FmmxvVTrWZU", title: "الإمام محمد عبده – تتر البداية (النسخة الأخرى) · علي الحجار · الأبنودي – جمال سلامة (قناة «ماسبيرو دراما»)" },
    { id: "uY8CLsygKcE", title: "عمر بن عبد العزيز – تتر البداية · علي الحجار (قناة «ماسبيرو دراما»)" },
    { id: "I1fVxB61V2I", title: "عمر بن عبد العزيز – تتر النهاية (قناة «ماسبيرو دراما»)" },
    { id: "IcmGKTXdbXM", title: "هارون الرشيد – تتر البداية · علي الحجار · عمار الشريعي (قناة «ماسبيرو دراما»)" },
    { id: "_vLNdI5K6qY", title: "هارون الرشيد – تتر النهاية (قناة «ماسبيرو دراما»)" },
    { id: "2xFl7COil2c", title: "الفرسان – تتر البداية · ألحان جمال سلامة (قناة «ماسبيرو دراما»)" },
    { id: "Qrik7n1JKFg", title: "أبو حنيفة النعمان – تتر البداية (قناة «ماسبيرو دراما»)" },
    { id: "Mj_cGrY5jtE", title: "أبو حنيفة النعمان – تتر النهاية (قناة «ماسبيرو دراما»)" },
    { id: "uZhLU_esTtg", title: "عصر الأئمة – تتر البداية (قناة «ماسبيرو دراما»)" },
    { id: "vu_Vm4Ukybo", title: "عصر الأئمة – تتر النهاية (قناة «ماسبيرو دراما»)" },
    { id: "ZXeiag9MfWc", title: "الإمام مالك عاشق المدينة – تتر البداية · إيمان الطوخي (قناة «ماسبيرو دراما»)" },
    { id: "Eb89ZLI8Sho", title: "الإمام الشافعي – تتر البداية · إيمان البحر درويش «نعيب زماننا» (قناة «ماسبيرو زمان»)" },
    { id: "l64DAkIX4Uw", title: "الإمام الشافعي – تتر النهاية · إيمان البحر درويش (قناة «ba7r tv – غير رسمية»)" },
    { id: "yX2R0tny4b4", title: "الإمام الترمذي – تتر البداية (قناة «ماسبيرو دراما»)" },
    { id: "0HFVXGeF8tI", title: "الإمام الترمذي – تتر النهاية (قناة «ماسبيرو دراما»)" },
    { id: "LiAx8Xn7no0", title: "الإمام ابن حزم – تتر البداية (قناة «ماسبيرو دراما»)" },
    { id: "qTLaKwFxPGU", title: "الإمام ابن حزم – تتر النهاية (قناة «ماسبيرو دراما»)" },
    { id: "bvqCmaTwng8", title: "الإمام الغزالي – تتر البداية · مي فاروق (قناة «ماسبيرو دراما»)" },
    { id: "8EVDXmhVKQw", title: "الإمام الغزالي – تتر النهاية · مي فاروق (قناة «ماسبيرو دراما»)" },
    { id: "OQZ1blr1U-4", title: "الإمام المراغي – تتر البداية · محمد الحلو (قناة «ماسبيرو دراما»)" },
    { id: "uxLVix99DPQ", title: "الإمام المراغي – تتر النهاية · محمد الحلو (قناة «ماسبيرو دراما»)" },
    { id: "BwHJkRogxjI", title: "إمام الدعاة – تتر البداية · محمد فؤاد (قناة «ماسبيرو دراما»)" },
    { id: "qeAqj2x3Qeo", title: "إمام الدعاة – تتر النهاية · محمد فؤاد (قناة «ماسبيرو دراما»)" },
    { id: "WPTwMWe8xDM", title: "الحسن البصري – تتر البداية · علي الحجار (قناة «الطبيب على الحجار – غير رسمية»)" },
    { id: "9WikhF7maKc", title: "الحسن البصري – تتر النهاية · علي الحجار (قناة «الطبيب على الحجار – غير رسمية»)" },
    { id: "1_OG47EMio4", title: "الفتح المبين ـ عقبة بن نافع – تتر البداية · مدحت صالح وهدى عمار ونسرين رشدي (قناة «ماسبيرو دراما»)" },
    { id: "e7PvnMyLI-0", title: "رابعة تعود – تتر البداية (قناة «صوت القاهرة»)" },
    { id: "HcaTNSRGpWA", title: "رابعة تعود – تتر النهاية (قناة «صوت القاهرة»)" },
    { id: "4n94hL1A01M", title: "حدود الله – تتر البداية (قناة «صوت القاهرة»)" },
    { id: "qV4IlSKJnZE", title: "حدود الله – تتر النهاية (قناة «صوت القاهرة»)" },
    { id: "d5VrcgVVpAc", title: "الخواجة عبد القادر – موسيقى المسلسل · عمر خيرت (قناة «Omar Khairat»)" },
    { id: "1uWAJWxUq3g", title: "الخواجة عبد القادر – «والله ما طلعت شمس ولا غربت» · موسيقى المسلسل (قناة «MBC1»)" },
  ],
  sourceUrl: "https://www.youtube.com/channel/UColf1L4k9OVGwzuwNkzEOLg",
  sourceLabelAr: "قنوات ماسبيرو الرسمية وصوت القاهرة على يوتيوب (ما عدا المذكور «غير رسمية»)",
  channelUrl: "https://www.youtube.com/channel/UCrIy5XTmRPwZPOlilXDWacA",
  channelLabelAr: "ماسبيرو دراما على يوتيوب",
  grouped: true,
  wordsAr: { item: "تتر", group: "مسلسل", open: "اضغط على اسم المسلسل لعرض تتراته" },
  tabs: [
    { href: "/religious-songs", labelAr: "🎧 مسموعة", labelEn: "🎧 Audio" },
    { href: "/religious-yt", labelAr: "📺 أغاني يوتيوب", labelEn: "📺 Songs on YouTube" },
    { href: "/religious-tatr", labelAr: "🎬 تترات المسلسلات", labelEn: "🎬 Serial themes" },
  ],
});

/** Filmed stage plays (YouTube only). */
export const PLAYS_YT_SERIES = createYtSeries({
  slug: "playsyt",
  route: "/plays-yt",
  storeKey: "smart-radio:plays-yt:v1",
  titleAr: "مسرحيات مصورة",
  titleEn: "Filmed stage plays",
  subAr: "عروض مسرحية مصرية على يوتيوب · الملك هو الملك · دماء على ستار الكعبة · الخديوي · على الرصيف",
  subEn: "Egyptian stage plays on YouTube",
  mark: "👑",
  videos: [
    { id: "yZY1M2_VY_Y", title: "الملك هو الملك – العرض المسرحي · تأليف سعد الله ونوس (قناة مبادرة «الثقافة بين إيديك» – وزارة الثقافة)" },
    { id: "LDjTHl7SPqE", title: "الملك هو الملك – الفصل الثاني كاملاً · صلاح السعدني ومحمد منير وفايزة كمال وحسين الشربيني · إخراج مراد منير (قناة غير رسمية)" },
    { id: "4FiIs0hS8LQ", title: "الملك هو الملك – أغاني المسرحية كاملة · محمد منير · أشعار أحمد فؤاد نجم · ألحان حمدي رؤوف (قناة غير رسمية)" },
    { id: "qW57ugQ2-NY", title: "دماء على ستار الكعبة – الجزء الأول · تأليف فاروق جويدة · سميحة أيوب ويوسف شعبان وإبراهيم الشامي (قناة غير رسمية)" },
    { id: "iaOID9WC0X0", title: "دماء على ستار الكعبة – الجزء الثاني (قناة غير رسمية)" },
    { id: "gfAaubs541o", title: "دماء على ستار الكعبة – الجزء الثالث (قناة غير رسمية)" },
    { id: "U2vWMx0ikK0", title: "الخديوي – المسرحية كاملة · تأليف فاروق جويدة · بطولة محمود ياسين (رابط أرسله أ.د. على قطب)" },
    { id: "k-6Zcex4Qgo", title: "الخديوي – إعلان المسرحية (1993) (قناة غير رسمية)" },
    { id: "qnAqkykTbk4", title: "الخديوي – فاروق جويدة يتحدث عن محمود ياسين ودور «الخديوي» (قناة TeN الرسمية)" },
    { id: "0KgVOXq9fi8", title: "على الرصيف – المسرحية كاملة · سهير البابلي وأحمد بدير وحسن عابدين (رابط أرسله أ.د. على قطب)" },
  ],
  sourceUrl: "https://www.youtube.com/watch?v=yZY1M2_VY_Y",
  sourceLabelAr: "يوتيوب (وزارة الثقافة وقنوات محبّي محمد منير)",
  channelUrl: "https://www.youtube.com/watch?v=LDjTHl7SPqE",
  channelLabelAr: "الفصل الثاني على يوتيوب",
  grouped: true,
  wordsAr: { item: "فيديو", group: "مسرحية", open: "اضغط على اسم المسرحية لعرض أجزائها" },
  tabs: [
    { href: "/thaqafi-plays", labelAr: "🎭 مسرحيات مسموعة", labelEn: "🎭 Audio plays" },
    { href: "/plays-yt", labelAr: "📺 مسرحيات مصورة", labelEn: "📺 Filmed plays" },
  ],
});

/** «أوتوجراف» — Tarek Habib's interview programme (Maspero Zaman uploads). */
export const AUTOGRAPH_SERIES = createYtSeries({
  slug: "autograph",
  route: "/autograph",
  storeKey: "smart-radio:autograph:v1",
  titleAr: "أوتوجراف – برامج طارق حبيب",
  titleEn: "Autograph – Tarek Habib's programmes",
  subAr: "أوتوجراف · من الألف إلى الياء · اتنين على الهوا — حوارات الإعلامي طارق حبيب من كنوز ماسبيرو",
  subEn: "Tarek Habib's interview programmes from the Maspero archive",
  mark: "✍️",
  videos: [
    { id: "QbCfmgb_wI0", title: "أوتوجراف – موسيقار الأجيال محمد عبد الوهاب" },
    { id: "_PFiu_KTs2Y", title: "أوتوجراف – العندليب الأسمر عبد الحليم حافظ (1976)" },
    { id: "mEqxrEq-9hk", title: "أوتوجراف – الشاعر أحمد رامي (بحضور عبد الفتاح مصطفى)" },
    { id: "M8v5Nl9BLco", title: "أوتوجراف – صلاح جاهين (كاملة)" },
    { id: "6fHvT-cYzRY", title: "أوتوجراف – القارئ الشيخ مصطفى إسماعيل (كاملة)" },
    { id: "I0Xc_6AAMCY", title: "أوتوجراف – الفنان محمود المليجي" },
    { id: "j7QsegYvZzI", title: "أوتوجراف – الفنان عبد الوارث عسر" },
    { id: "I8STxyIGCKs", title: "أوتوجراف – الفنان التشكيلي صلاح طاهر" },
    { id: "7A2x1PfCE4k", title: "أوتوجراف – السيدة جيهان السادات" },
    { id: "LmiGQFaflUw", title: "أوتوجراف – الوزير إبراهيم شكري" },
    { id: "MpIR3X80Cpc", title: "من الألف إلى الياء – النجم العالمي عمر الشريف (ذاكرة ماسبيرو)" },
    { id: "_8sCu1XWtuM", title: "من الألف إلى الياء – الأديب نجيب محفوظ – الجزء الأول" },
    { id: "yqOrgqlQyQQ", title: "من الألف إلى الياء – الأديب نجيب محفوظ – الجزء الثاني" },
    { id: "3TupfbDW0no", title: "من الألف إلى الياء – الموسيقار محمد الموجي" },
    { id: "uRID71NyI6k", title: "من الألف إلى الياء – الفنانة أمينة رزق" },
    { id: "mT94JXbs7uA", title: "من الألف إلى الياء – الفنان يحيى شاهين" },
    { id: "BE0v6QF1mvM", title: "من الألف إلى الياء – الفنان محمود المليجي (جزء)" },
    { id: "2z5xsePj7H4", title: "من الألف إلى الياء – النجم أحمد زكي (جزء)" },
    { id: "8fG0UON8gFA", title: "من الألف إلى الياء – المطرب وديع الصافي (محذوف منه نحو 10 دقائق)" },
    { id: "ho5sBO2xsw0", title: "اتنين على الهوا – مع منى جبر · تحية كاريوكا وسامية جمال" },
    { id: "vZx-aR-v0dA", title: "اتنين على الهوا – مع منى جبر · حسين فهمي ومحمود ياسين" },
  ],
  sourceUrl: "https://www.youtube.com/channel/UColf1L4k9OVGwzuwNkzEOLg/search?query=%D8%B7%D8%A7%D8%B1%D9%82%20%D8%AD%D8%A8%D9%8A%D8%A8",
  sourceLabelAr: "ماسبيرو زمان على يوتيوب",
  channelUrl: "https://www.youtube.com/channel/UColf1L4k9OVGwzuwNkzEOLg",
  channelLabelAr: "قناة ماسبيرو زمان",
  grouped: true,
  wordsAr: { item: "حلقة", group: "برنامج", open: "اضغط على اسم البرنامج لعرض حلقاته" },
});

/** Classic Egyptian Radio entertainment programmes (Taher Abu Zeid, El-Maamoun Abu Shousha) on YouTube. */
export const RADIO_CLASSICS_SERIES = createYtSeries({
  slug: "radioclassics",
  route: "/radio-classics",
  storeKey: "smart-radio:radio-classics:v1",
  titleAr: "برامج الإذاعة زمان",
  titleEn: "Classic radio programmes",
  subAr: "جرب حظك ولقاءات طاهر أبو زيد · صواريخ للمأمون أبو شوشة",
  subEn: "Taher Abu Zeid's «Garrab Hazzak» and El-Maamoun Abu Shousha's «Sawarikh»",
  mark: "📻",
  videos: [
    { id: "zfQ5e9x6qcE", title: "جرب حظك ـ طاهر أبو زيد – الريس متقال القناوي والريس شمندي (قناة غير رسمية)" },
    { id: "1AGu4L_T5Ng", title: "جرب حظك ـ طاهر أبو زيد – الفنان الشعبي أبو داع (قناة غير رسمية)" },
    { id: "hy6ZfEnAlfw", title: "جرب حظك ـ طاهر أبو زيد – الشاعر أحمد رامي (16) (قناة غير رسمية)" },
    { id: "VS-2ps4Kd-k", title: "لقاءات طاهر أبو زيد – حوار مع أم كلثوم – آخر حديث لها عن الفن (قناة غير رسمية)" },
    { id: "r_nX6rJUE_s", title: "لقاءات طاهر أبو زيد – طاهر أبو زيد ضيف عواطف البدري في «أيام مع الميكروفون» (قناة غير رسمية)" },
    { id: "N_kMn-IAN3c", title: "صواريخ ـ المأمون أبو شوشة – محمد فوزي (قناة غير رسمية)" },
    { id: "xVFwI6RorMA", title: "صواريخ ـ المأمون أبو شوشة – عبد الفتاح القصري (قناة غير رسمية)" },
    { id: "6ivEJOOko0M", title: "صواريخ ـ المأمون أبو شوشة – حسن فايق (قناة غير رسمية)" },
    { id: "SUCZClJ1DNA", title: "صواريخ ـ المأمون أبو شوشة – ميمي شكيب (قناة غير رسمية)" },
  ],
  sourceUrl: "https://www.youtube.com/channel/UCAQnc1YhLYYXa0JLhqRH01A",
  sourceLabelAr: "يوتيوب (قنوات محبّي الإذاعة)",
  channelUrl: "https://www.youtube.com/channel/UCAQnc1YhLYYXa0JLhqRH01A",
  channelLabelAr: "قناة الإذاعة المصرية الرسمية",
  grouped: true,
  wordsAr: { item: "حلقة", group: "برنامج", open: "اضغط على اسم البرنامج لعرض حلقاته" },
});
