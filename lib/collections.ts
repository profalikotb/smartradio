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
  /** An episode made of several consecutive files, played back to back (seconds per part). */
  parts?: { file: string; dur: number; title?: string; /** Another archive item than cfg.item. */ item?: string }[];
  /** Short description shown under the title. */
  note?: string;
  /** Whole Internet Archive item whose MP3 files make this episode, resolved at runtime via /api/archive. */
  archive?: string;
}

type ResolvedPart = { url: string; label: string; seconds?: number };
const RESOLVED_KEY = "smart-radio:archive-parts:v1";
const resolved: Map<string, ResolvedPart[]> = (() => {
  try {
    if (typeof localStorage === "undefined") return new Map();
    return new Map(Object.entries(JSON.parse(localStorage.getItem(RESOLVED_KEY) ?? "{}") as Record<string, ResolvedPart[]>));
  } catch {
    return new Map();
  }
})();
function saveResolved() {
  try {
    localStorage.setItem(RESOLVED_KEY, JSON.stringify(Object.fromEntries(resolved)));
  } catch {
    /* storage full or blocked */
  }
}
/** Fetches the track lists of archive-backed episodes (8 items per request) and caches them on the device. */
export async function resolveArchiveItems(ids: string[]): Promise<void> {
  const todo = [...new Set(ids)].filter((id) => !resolved.has(id));
  if (!todo.length) return;
  const { apiFetch } = await import("./api");
  const batches: string[][] = [];
  for (let i = 0; i < todo.length; i += 8) batches.push(todo.slice(i, i + 8));
  await Promise.all(
    batches.map(async (batch) => {
      try {
        const r = await apiFetch(`/api/archive?ids=${batch.map(encodeURIComponent).join(",")}`);
        if (!r.ok) return;
        const { tracks } = (await r.json()) as { tracks: ResolvedPart[] };
        for (const id of batch) {
          const mine = tracks.filter((t) => t.url.startsWith(`https://archive.org/download/${id}/`));
          if (mine.length) resolved.set(id, mine);
        }
      } catch {
        /* offline: try again next visit */
      }
    }),
  );
  saveResolved();
}

import type { ListenProgress } from "./tafsir/progress";

export interface SectionTab {
  href: string;
  labelAr: string;
  labelEn: string;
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
  /** Wording: «أغنية» (default), «حلقة» or «مسلسل». */
  unit?: "song" | "episode" | "serial" | "play";
  /** Show a search box over the list. */
  search?: boolean;
  /** A related section (e.g. official YouTube episodes) linked under the header. */
  related?: { href: string; labelAr: string; labelEn: string };
  /** Sibling pages shown as tabs (e.g. audio ↔ YouTube). */
  tabs?: SectionTab[];
  /** Show the performer on its own line (when notes hold the credits). */
  showSinger?: boolean;
  /** Arabic placeholder of the search box. */
  searchHintAr?: string;
  /** Outside links (e.g. a Telegram library) opened in their own app/tab. */
  external?: { href: string; labelAr: string; labelEn: string }[];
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
  /** Listening state of a whole song/episode (all its parts). */
  progressOf(s: ColSong, p: ListenProgress): { pct: number; done: boolean; started: boolean; total: number };
  /** Stream ids belonging to a song/episode. */
  idsOf(s: ColSong): string[];
  play(index: number, opts?: { shuffle?: boolean; fromStart?: boolean; at?: number; songs?: ColSong[]; part?: number }): void;
  continueLast(): boolean;
  /** Resolves archive-backed episodes (no-op for fixed file lists). */
  prepare(): Promise<void>;
}

export function createCollection(cfg: CollectionConfig): Collection {
  const store = createProgressStore(cfg.storeKeys[0], cfg.storeKeys[1]);
  const allId = `${cfg.prefix}all`;
  const mixId = `${cfg.prefix}mix`;
  const url = (n: number) => `https://archive.org/download/${cfg.item}/${cfg.file(n)}`;
  const urlOf = (s: ColSong) => (s.file ? `https://archive.org/download/${cfg.item}/${s.file}` : url(s.n));
  const epId = (n: number) => `${cfg.slug === "october" ? "oct" : cfg.slug}-${n}`;
  const label = (s: ColSong) => (s.singer ? `${s.title} – ${s.singer}` : s.title);

  const partsOf = (s: ColSong) => {
    const r = s.archive && !s.parts?.length ? resolved.get(s.archive) : undefined;
    if (r?.length)
      return r.map((p, k, all) => ({ url: p.url, id: all.length > 1 ? `${epId(s.n)}.${k + 1}` : epId(s.n), seconds: p.seconds, label: all.length > 1 ? `${label(s)} – الجزء ${k + 1} من ${all.length}` : label(s) }));
    return s.parts?.length
      ? s.parts.map((p, k, all) => ({ url: `https://archive.org/download/${p.item ?? cfg.item}/${p.file.split("/").map(encodeURIComponent).join("/")}`, id: all.length > 1 ? `${epId(s.n)}.${k + 1}` : epId(s.n), seconds: p.dur, label: p.title ? `${label(s)} – ${p.title}` : all.length > 1 ? `${label(s)} – الجزء ${k + 1} من ${all.length}` : label(s) }))
      : [{ url: s.archive ? `https://archive.org/details/${s.archive}` : urlOf(s), id: epId(s.n), seconds: undefined as number | undefined, label: label(s) }];
  };
  const unresolved = (list: ColSong[]) => list.filter((s) => s.archive && !s.parts?.length && !resolved.has(s.archive)).map((s) => s.archive!);
  const prepare = () => resolveArchiveItems(unresolved(cfg.songs));
  const idsOf = (s: ColSong) => partsOf(s).map((p) => p.id);
  const songOf = (id: string) => {
    const base = id.replace(/\.\d+$/, "");
    return cfg.songs.find((s) => epId(s.n) === base);
  };
  const progressOf: Collection["progressOf"] = (s, p) => {
    const parts = partsOf(s);
    let total = 0;
    let heard = 0;
    let started = false;
    let done = true;
    for (const x of parts) {
      const e = p.episodes[x.id];
      const d = x.seconds ?? e?.dur ?? 0;
      total += d;
      if (e) started = true;
      if (e?.done) heard += d;
      else {
        done = false;
        heard += Math.min(d, e?.pos ?? 0);
      }
    }
    return { pct: total ? Math.min(100, (heard / total) * 100) : done ? 100 : 0, done: started && done, started, total };
  };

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
    streams: songs.flatMap((s) => partsOf(s).map((x) => ({ url: x.url, id: x.id, label: x.label, seconds: x.seconds, source: "playlist" as const, codec: "MP3" }))),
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
    if (unresolved(list).length) {
      void prepare().then(() => {
        if (!unresolved([list[index]!].filter(Boolean)).length) play(index, opts);
      });
      return;
    }
    if (opts.shuffle) mix = shuffled(list);
    const order = opts.shuffle ? mix! : list;
    const st = opts.shuffle ? station(mixId, mix!, true) : station(allId, list, false);
    // index = song/episode index → its first stream; resume inside a multi-part episode at the unfinished part.
    const song = order[index];
    let si = order.slice(0, index).reduce((a, s) => a + partsOf(s).length, 0);
    let at = opts.at;
    if (song && opts.part !== undefined && !opts.shuffle) {
      // A chosen part of a multi-part serial: resume inside it unless finished.
      const ids = idsOf(song);
      const k = Math.max(0, Math.min(ids.length - 1, opts.part));
      const e = store.get().episodes[ids[k]!];
      si += k;
      at = opts.at ?? (e && !e.done ? e.pos : 0);
    } else if (song && !opts.fromStart && opts.at === undefined && !opts.shuffle) {
      const p = store.get();
      const ids = idsOf(song);
      const k = ids.findIndex((id) => !p.episodes[id]?.done);
      if (k > 0 || (k === 0 && p.episodes[ids[0]!]?.pos)) {
        si += k;
        at = p.episodes[ids[k]!]?.pos ?? 0;
      }
    }
    playTrack(section, st, si, { ...opts, at });
  };

  const continueLast = (): boolean => {
    const last = store.get().last;
    if (!last) return false;
    const st = last.stationId === mixId ? station(mixId, (mix ??= shuffled(cfg.songs)), true) : station(allId, cfg.songs, false);
    let index = st.streams.findIndex((s) => s.id === last.episodeId);
    if (index < 0) {
      // Played from a filtered list: continue that song inside the full list.
      const song = songOf(last.episodeId);
      index = Math.max(0, st.streams.findIndex((s) => song && idsOf(song).includes(s.id ?? "")));
    }
    const saved = store.get().episodes[last.episodeId];
    playTrack(section, st, index, { at: saved && !saved.done ? saved.pos : last.pos });
    return true;
  };

  return { cfg, store, allId, mixId, source: `https://archive.org/details/${cfg.item}`, url, urlOf, epId, label, songOf, progressOf, idsOf, play, continueLast, prepare };
}
