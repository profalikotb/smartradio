"use client";
import type { PlayableStation } from "./types";
import { createProgressStore } from "./tafsir/progress";
import { playTrack, registerSection } from "./ondemand";

/**
 * «أغاني نصر أكتوبر 1973» — a fixed, hand-picked list from the Internet Archive item
 * "Album_Wataniyat_Songs" (299 patriotic songs, files Mazagna_com_N.mp3). Only songs named as October-war
 * songs by press lists, plus songs whose subject is the crossing / Sinai / the canal reopening.
 */
export const OCTOBER_ITEM = "Album_Wataniyat_Songs";
export const OCTOBER_SOURCE = `https://archive.org/details/${OCTOBER_ITEM}`;
export const OCTOBER_PREFIX = "october:";
export const OCTOBER_ID = "october:all";
export const OCTOBER_MIX_ID = "october:mix";

export interface OctSong {
  n: number;
  title: string;
  singer: string;
}

export const OCTOBER_SONGS: OctSong[] = [
  { n: 26, title: "بسم الله.. الله أكبر", singer: "المجموعة" },
  { n: 9, title: "عاش اللي قال", singer: "عبد الحليم حافظ" },
  { n: 40, title: "دولا مين", singer: "سعاد حسني" },
  { n: 35, title: "أم البطل", singer: "شريفة فاضل" },
  { n: 39, title: "رايحين شايلين في إيدنا سلاح (رايات النصر)", singer: "المجموعة" },
  { n: 6, title: "حلوة بلادي السمرا", singer: "وردة" },
  { n: 94, title: "سمينا وعدينا", singer: "شهرزاد" },
  { n: 203, title: "يا ريس عدينا", singer: "محرم فؤاد" },
  { n: 115, title: "صباح الخير يا سينا", singer: "عبد الحليم حافظ" },
  { n: 205, title: "بالأحضان يا سينا", singer: "" },
  { n: 59, title: "خلي السلاح صاحي", singer: "المجموعة" },
  { n: 247, title: "وفتحنا القناة", singer: "شفيق جلال" },
];

export const octUrl = (n: number) => `https://archive.org/download/${OCTOBER_ITEM}/Mazagna_com_${n}.mp3`;
export const octEpId = (n: number) => `oct-${n}`;
export const songLabel = (s: OctSong) => (s.singer ? `${s.title} – ${s.singer}` : s.title);

export const octoberStore = createProgressStore("smart-radio:october-progress:v1", "october-progress");

function station(id: string, songs: OctSong[], mix: boolean): PlayableStation {
  return {
    id,
    nameAr: mix ? "أغاني نصر أكتوبر – عشوائي" : "أغاني نصر أكتوبر",
    nameEn: mix ? "October 1973 songs — shuffle" : "October 1973 songs",
    country: "EG",
    category: "music",
    identity: "unverified",
    playlist: true,
    onDemand: true,
    loop: true,
    streams: songs.map((s) => ({ url: octUrl(s.n), id: octEpId(s.n), label: songLabel(s), source: "playlist" as const, codec: "MP3" })),
  };
}

export const orderedStation = () => station(OCTOBER_ID, OCTOBER_SONGS, false);

let mix: OctSong[] | null = null;
export function mixStation() {
  if (!mix) {
    mix = [...OCTOBER_SONGS];
    for (let i = mix.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [mix[i], mix[j]] = [mix[j]!, mix[i]!];
    }
  }
  return station(OCTOBER_MIX_ID, mix, true);
}

const section = {
  prefix: OCTOBER_PREFIX,
  store: octoberStore,
  lastOf: (st: PlayableStation, index: number, pos: number) => {
    const ep = st.streams[index];
    return ep?.id ? { stationId: st.id, surah: 0, key: ep.id, episodeId: ep.id, index, pos: Math.floor(pos), at: Date.now() } : null;
  },
};
registerSection(section);

export function playOctober(index: number, opts: { shuffle?: boolean; fromStart?: boolean; at?: number } = {}) {
  playTrack(section, opts.shuffle ? mixStation() : orderedStation(), index, opts);
}

/** Continue the last October song at the exact second (in the same order it was played). */
export function continueOctober(): boolean {
  const last = octoberStore.get().last;
  if (!last) return false;
  const st = last.stationId === OCTOBER_MIX_ID ? mixStation() : orderedStation();
  let index = st.streams.findIndex((s) => s.id === last.episodeId);
  if (index < 0) index = 0;
  const saved = octoberStore.get().episodes[last.episodeId];
  playTrack(section, st, index, { at: saved && !saved.done ? saved.pos : last.pos });
  return true;
}

export const songOfEp = (epId: string) => OCTOBER_SONGS.find((s) => octEpId(s.n) === epId);
