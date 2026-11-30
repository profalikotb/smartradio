"use client";
import type { PlayableStation } from "./types";
import { createProgressStore, type ProgressStore } from "./tafsir/progress";
import { playTrack, registerSection } from "./ondemand";

/**
 * Hand-picked song collections from one Internet Archive item (fixed file list, no server needed):
 * play all in order or shuffled, resume each song at the second, favorites. Used by «أغاني نصر أكتوبر»
 * and «وطنيات أم كلثوم وعبد الحليم وشادية».
 */
export interface ColSong {
  n: number;
  title: string;
  singer: string;
  /** Exact file name in the item when it isn't cfg.file(n). */
  file?: string;
}

export interface CollectionConfig {
  slug: string;
  route: string;
  prefix: string;
  item: string;
  file: (n: number) => string;
  titleAr: string;
  titleEn: string;
  subAr: string;
  subEn: string;
  mark: string;
  sourceNameAr: string;
  storeKeys: [string, string];
  songs: ColSong[];
  /** Singer filter chips (label → singer value). */
  singers?: string[];
  category?: "music" | "culture";
  /** Wording: «أغنية» (default) or «حلقة». */
  unit?: "song" | "episode";
}

export interface Collection {
  cfg: CollectionConfig;
  store: ProgressStore;
  allId: string;
  mixId: string;
  source: string;
  url(n: number): string;
  urlOf(s: ColSong): string;
  epId(n: number): string;
  label(s: ColSong): string;
  songOf(epId: string): ColSong | undefined;
  play(index: number, opts?: { shuffle?: boolean; fromStart?: boolean; at?: number; songs?: ColSong[] }): void;
  continueLast(): boolean;
}

export function createCollection(cfg: CollectionConfig): Collection {
  const store = createProgressStore(cfg.storeKeys[0], cfg.storeKeys[1]);
  const allId = `${cfg.prefix}all`;
  const mixId = `${cfg.prefix}mix`;
  const url = (n: number) => `https://archive.org/download/${cfg.item}/${cfg.file(n)}`;
  const urlOf = (s: ColSong) => (s.file ? `https://archive.org/download/${cfg.item}/${s.file}` : url(s.n));
  const epId = (n: number) => `${cfg.slug === "october" ? "oct" : cfg.slug}-${n}`;
  const label = (s: ColSong) => (s.singer ? `${s.title} – ${s.singer}` : s.title);

  const station = (id: string, songs: ColSong[], mix: boolean): PlayableStation => ({
    id,
    nameAr: mix ? `${cfg.titleAr} – عشوائي` : cfg.titleAr,
    nameEn: mix ? `${cfg.titleEn} — shuffle` : cfg.titleEn,
    country: "EG",
    category: cfg.category ?? "music",
    identity: "unverified",
    playlist: true,
    onDemand: true,
    loop: true,
    streams: songs.map((s) => ({ url: urlOf(s), id: epId(s.n), label: label(s), source: "playlist" as const, codec: "MP3" })),
  });

  let mix: ColSong[] | null = null;
  const shuffled = (songs: ColSong[]) => {
    const m = [...songs];
    for (let i = m.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [m[i], m[j]] = [m[j]!, m[i]!];
    }
    return m;
  };

  const section = {
    prefix: cfg.prefix,
    store,
    lastOf: (st: PlayableStation, index: number, pos: number) => {
      const ep = st.streams[index];
      return ep?.id ? { stationId: st.id, surah: 0, key: ep.id, episodeId: ep.id, index, pos: Math.floor(pos), at: Date.now() } : null;
    },
  };
  registerSection(section);

  const play: Collection["play"] = (index, opts = {}) => {
    const list = opts.songs ?? cfg.songs;
    if (opts.shuffle) mix = shuffled(list);
    const st = opts.shuffle ? station(mixId, mix!, true) : station(allId, list, false);
    playTrack(section, st, index, opts);
  };

  const continueLast = (): boolean => {
    const last = store.get().last;
    if (!last) return false;
    const st = last.stationId === mixId ? station(mixId, (mix ??= shuffled(cfg.songs)), true) : station(allId, cfg.songs, false);
    let index = st.streams.findIndex((s) => s.id === last.episodeId);
    if (index < 0) {
      // Played from a filtered list: continue that song inside the full list.
      index = Math.max(0, cfg.songs.findIndex((s) => epId(s.n) === last.episodeId));
    }
    const saved = store.get().episodes[last.episodeId];
    playTrack(section, st, index, { at: saved && !saved.done ? saved.pos : last.pos });
    return true;
  };

  return { cfg, store, allId, mixId, source: `https://archive.org/details/${cfg.item}`, url, urlOf, epId, label, songOf: (id) => cfg.songs.find((s) => epId(s.n) === id), play, continueLast };
}
