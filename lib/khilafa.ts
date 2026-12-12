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
  titleAr: "البرامج الغنائية الإذاعية – يوتيوب",
  titleEn: "Radio song programmes — YouTube",
  subAr: "63 برنامجًا: البرامج الغنائية والصور الغنائية والأوبريتات · قناة الإذاعة المصرية الرسمية",
  subEn: "Radio operettas not on the Internet Archive — official Egyptian Radio channel",
  mark: "🎶",
  // The three official playlists (البرامج الغنائية · الصور الغنائية · الأوبريتات الغنائية). * = Arabic title translated from the English one on YouTube.
  videos: [
    { id: "gN8J8Thy5sk", title: "برنامج غنائي: العين والعافية · 31 د" },
    { id: "uFB-EUxnNeQ", title: "برنامج غنائي: الصديق الوفي * · 24 د" },
    { id: "gtBLi0li6ZA", title: "برنامج غنائي: زارع المعروف · 30 د" },
    { id: "wFsgOvSI_n8", title: "برنامج غنائي: الصابرين على خير · 30 د" },
    { id: "7cb54DG7QFU", title: "برنامج غنائي: أفراح العيلة · 10 د" },
    { id: "0mThu4tqxP8", title: "برنامج غنائي: قصة الغار · 24 د" },
    { id: "rzHEJKNjRzE", title: "برنامج غنائي: انتصار السلام * · 16 د" },
    { id: "_xMPfCh9AqQ", title: "برنامج غنائي: المَوْكِب · 22 د" },
    { id: "nXhhPTtEOh8", title: "برنامج غنائي: صلاح الدين · 15 د" },
    { id: "TZwpeeWdVuc", title: "برنامج غنائي: المكن · 12 د" },
    { id: "OFTTa3-AdKQ", title: "برنامج غنائي: أهل الوفا · 40 د" },
    { id: "owSFzAwzR7M", title: "برنامج غنائي: هو النصيب * · 28 د" },
    { id: "Kc12sex1tW4", title: "برنامج غنائي: مصانع ومَزارِع · 14 د" },
    { id: "3wXw4Z11kSs", title: "برنامج غنائي: فرحة التأميم · 13 د" },
    { id: "7TvWBWIERvk", title: "برنامج غنائي: سهرة في الحسين · 17 د" },
    { id: "sTvsNqlsLRg", title: "برنامج غنائي: رمسيس · 15 د" },
    { id: "z1_u8_WoS5c", title: "برنامج غنائي: كتاب الثورة · 26 د" },
    { id: "2r68ZV3IumI", title: "برنامج غنائي: شهريار · 60 د" },
    { id: "3jJVfQP9G4Y", title: "برنامج غنائي: العالم الأكبر * · 28 د" },
    { id: "kXqg013l2vI", title: "برنامج غنائي: وحدة الشرق · 21 د" },
    { id: "W3G2UBH_Qmo", title: "برنامج غنائي: عين الحسود · 31 د" },
    { id: "4wc2Bi-EoIw", title: "برنامج غنائي: كذبة واحدة · 29 د" },
    { id: "P_aLU5Tmj4E", title: "برنامج غنائي: العرب للعرب · 23 د" },
    { id: "072Pzu-hBsc", title: "برنامج غنائي: تفاريح رمضان · 22 د" },
    { id: "FiaZAzA4_c4", title: "صورة غنائية: رحلة شباب * · 14 د" },
    { id: "SFBWopwjxnE", title: "صورة غنائية: أصل الحكاية – محمد قنديل · 17 د" },
    { id: "dijqbba7UQM", title: "صورة غنائية: الفاروق عمر · 19 د" },
    { id: "Z_sI6-KSQ6w", title: "صورة غنائية: ميلاد الجمهورية العربية المتحدة · 16 د" },
    { id: "YRebQXt7Uqk", title: "صورة غنائية: من ليالي الأندلس · 15 د" },
    { id: "UqaXqDHHhdg", title: "صورة غنائية: ضيوف الرحمن · 25 د" },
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
    { id: "C4Z6IsGV8Sc", title: "صورة غنائية: الراعي · 14 د" },
    { id: "IEf7jja2RKs", title: "صورة غنائية: هنا القاهرة · 8 د" },
    { id: "1f6NRYK-agA", title: "صورة غنائية: القرية الخضراء · 21 د" },
    { id: "k5HoSaazRdA", title: "صورة غنائية: خيرات رمضان · 15 د" },
    { id: "DpqR3zGC1Cc", title: "صورة غنائية: يوم الفرح – عفاف راضي – محمد ثروت · 26 د" },
    { id: "quiyH5W5Nvk", title: "صورة غنائية: رمضان كريم · 17 د" },
    { id: "BxpZ4sX7uNM", title: "أوبريت: طريق السلامة * · 31 د" },
    { id: "mPU-OuTZ5Cg", title: "أوبريت: عواد باع أرضه – سعاد مكاوي وسيد إسماعيل (مرسي جميل عزيز · كمال الطويل) · 26 د" },
    { id: "Yhb3qw4emcc", title: "أوبريت: الرجل السعيد · 24 د" },
    { id: "g9EfeZcEceU", title: "أوبريت: غيطان الدهب · 28 د" },
    { id: "TuZdVQfE-sk", title: "أوبريت: بنت السلطان – فايدة كامل – محمد قنديل · 18 د" },
    { id: "Mw1u6M9hp4g", title: "أوبريت: فِتْنَة · 28 د" },
    { id: "W_G8nNbJgJw", title: "أوبريت: وَعْد الحُر – عبد الله غيث · 56 د" },
    { id: "rQsxts-3kcg", title: "أوبريت: رُمّان الجناين · 29 د" },
    { id: "GOwDLp2FADY", title: "أوبريت: يا سيد · 14 د" },
    { id: "fgL2Jzq6Vog", title: "أوبريت: متحف الشمع · 21 د" },
    { id: "wN_HsqwEabw", title: "أوبريت: المعرض · 22 د" },
    { id: "BpWLW-nIiUs", title: "أوبريت: الطمع · 30 د" },
    { id: "1AdW0y4PiDo", title: "أوبريت: الزمان والحُب · 27 د" },
    { id: "_yZkhr9qxVo", title: "أوبريت: مَولِد الصباح · 13 د" },
    { id: "uRTfLeLN9ac", title: "أوبريت: في بساتين الفن والأدب · 47 د" },
    { id: "eT1eo7CPsao", title: "أوبريت: كرسي البرلمان · 16 د" },
    { id: "ADcLthUXa_Q", title: "أوبريت: زارع الخير · 32 د" },
  ],
  sourceUrl: "https://www.youtube.com/playlist?list=PLU-ZPntr7KxY3K92oHAz5wyO4CRue8tjp",
  sourceLabelAr: "قائمة «البرامج الغنائية» على يوتيوب",
  channelUrl: "https://www.youtube.com/channel/UCAQnc1YhLYYXa0JLhqRH01A",
  channelLabelAr: "قناة الإذاعة المصرية على يوتيوب",
});
