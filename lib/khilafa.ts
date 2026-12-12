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
  ],
  sourceUrl: "https://www.youtube.com/watch?v=niYzBiiazFQ",
  sourceLabelAr: "افتح «الدنيا على جناح يمامة» على يوتيوب",
  channelUrl: "https://www.youtube.com/channel/UCAQnc1YhLYYXa0JLhqRH01A",
  channelLabelAr: "قناة الإذاعة المصرية على يوتيوب",
});

/** Radio song programmes (البرامج الغنائية) found only on the official Egyptian Radio YouTube channel. */
export const GHINAA_YT_SERIES = createYtSeries({
  slug: "ghinaayt",
  route: "/ghinaa-yt",
  storeKey: "smart-radio:ghinaa-yt:v1",
  titleAr: "البرامج الغنائية – يوتيوب فقط",
  titleEn: "Radio song programmes — YouTube",
  subAr: "28 برنامجًا غير موجود صوتًا في أرشيف الإنترنت · قناة الإذاعة المصرية الرسمية",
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
  ],
  sourceUrl: "https://www.youtube.com/playlist?list=PLU-ZPntr7KxY3K92oHAz5wyO4CRue8tjp",
  sourceLabelAr: "قائمة «البرامج الغنائية» على يوتيوب",
  channelUrl: "https://www.youtube.com/channel/UCAQnc1YhLYYXa0JLhqRH01A",
  channelLabelAr: "قناة الإذاعة المصرية على يوتيوب",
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
