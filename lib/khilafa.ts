"use client";
import { useSyncExternalStore } from "react";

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
  videos: [
    { id: "jcpn3Ttv5W8", title: "لماذا قتلوا عثمان بن عفان؟ (الجزء الأول)" },
    { id: "HW30xyXw3nc", title: "كيف قُتل عثمان بن عفان؟ (الجزء الثاني)" },
    { id: "48kOzo7fXXk", title: "موقعة الجمل: كيف وصل الصحابة إلى ساحة القتال؟" },
    { id: "68iU76s1VXY", title: "معركة صفين: من الحرب إلى خدعة التحكيم" },
  ],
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
