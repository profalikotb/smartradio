"use client";
import { createCollection, type ColSong } from "./collections";

/**
 * «أغاني نصر أكتوبر 1973» — hand-picked from the Internet Archive item "Album_Wataniyat_Songs"
 * (299 patriotic songs, files Mazagna_com_N.mp3): songs named as October-war songs by press lists,
 * plus songs whose subject is the crossing / Sinai / the canal reopening.
 */
export type OctSong = ColSong;
export const WATANIYAT_ITEM = "Album_Wataniyat_Songs";
const file = (n: number) => `Mazagna_com_${n}.mp3`;

export const OCTOBER_SONGS: ColSong[] = [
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

export const OCTOBER = createCollection({
  slug: "october",
  route: "/october",
  prefix: "october:",
  item: WATANIYAT_ITEM,
  file,
  titleAr: "أغاني نصر أكتوبر",
  titleEn: "October 1973 songs",
  subAr: "بسم الله · عاش اللي قال · دولا مين · أم البطل…",
  subEn: "Bismillah · Aash Elli Qal · Dola Meen…",
  mark: "🇪🇬",
  sourceNameAr: "ألبوم أغاني وطنيات",
  storeKeys: ["smart-radio:october-progress:v1", "october-progress"],
  songs: OCTOBER_SONGS,
});

const UMM = "أم كلثوم";
const HALIM = "عبد الحليم حافظ";
const SHADIA = "شادية";

/** «وطنيات أم كلثوم وعبد الحليم وشادية» — every song of these three in the same archive item. */
export const WATANIYAT_SONGS: ColSong[] = [
  { n: 22, title: "مصر التي في خاطري", singer: UMM },
  { n: 15, title: "مصر تتحدث عن نفسها", singer: UMM },
  { n: 88, title: "على باب مصر", singer: UMM },
  { n: 70, title: "أنا الشعب", singer: UMM },
  { n: 123, title: "ثوار ثوار", singer: UMM },
  { n: 128, title: "السد العالي", singer: UMM },
  { n: 100, title: "طوف وشوف", singer: UMM },
  { n: 133, title: "دوس على كل الصعب", singer: UMM },
  { n: 161, title: "عندي خطاب عاجل إليك", singer: UMM },
  { n: 183, title: "بالسلام", singer: UMM },
  { n: 187, title: "بغداد", singer: UMM },
  { n: 2, title: "الوطن الأكبر", singer: "عبد الحليم حافظ وشادية ونجوم الغناء" },
  { n: 9, title: "عاش اللي قال", singer: HALIM },
  { n: 27, title: "أحلف بسماها", singer: HALIM },
  { n: 7, title: "صورة", singer: HALIM },
  { n: 23, title: "حكاية شعب", singer: HALIM },
  { n: 25, title: "بالأحضان", singer: HALIM },
  { n: 12, title: "عدى النهار", singer: HALIM },
  { n: 10, title: "فدائي", singer: HALIM },
  { n: 46, title: "بلدي", singer: HALIM },
  { n: 31, title: "يا أهلًا بالمعارك", singer: HALIM },
  { n: 67, title: "البندقية اتكلمت", singer: HALIM },
  { n: 77, title: "ابنك يقولك يا بطل", singer: HALIM },
  { n: 98, title: "يا حبايب بالسلامة", singer: HALIM },
  { n: 115, title: "صباح الخير يا سينا", singer: HALIM },
  { n: 127, title: "الفجر لاح", singer: HALIM },
  { n: 135, title: "القدس", singer: HALIM },
  { n: 52, title: "النجمة مالت ع القمر", singer: HALIM },
  { n: 111, title: "ذكريات", singer: HALIM },
  { n: 149, title: "المسئولية", singer: HALIM },
  { n: 163, title: "بستان الاشتراكية", singer: HALIM },
  { n: 173, title: "ذات ليلة", singer: HALIM },
  { n: 181, title: "الفوازير", singer: HALIM },
  { n: 1, title: "يا حبيبتي يا مصر", singer: SHADIA },
  { n: 45, title: "مصر اليوم في عيد", singer: SHADIA },
  { n: 55, title: "أقوى من الزمن", singer: SHADIA },
  { n: 33, title: "يا أم الصابرين", singer: SHADIA },
  { n: 47, title: "ادخلوها سالمين", singer: SHADIA },
  { n: 68, title: "وحياة رب المداين", singer: SHADIA },
  { n: 93, title: "يا مسافر بورسعيد", singer: SHADIA },
  { n: 97, title: "الدرس انتهى", singer: SHADIA },
  { n: 119, title: "مصر باقية", singer: SHADIA },
  { n: 137, title: "رايحة فين يا عروسة", singer: SHADIA },
];

export const WATANIYAT = createCollection({
  slug: "wataniyat",
  route: "/wataniyat",
  prefix: "wataniyat:",
  item: WATANIYAT_ITEM,
  file,
  titleAr: "وطنيات أم كلثوم وعبد الحليم وشادية",
  titleEn: "Patriotic songs — Umm Kulthum, Abdel Halim, Shadia",
  subAr: "مصر التي في خاطري · أحلف بسماها · يا حبيبتي يا مصر…",
  subEn: "Masr Elly fi Khatry · Ahlef Besamaha · Ya Habibty ya Masr…",
  mark: "🎖️",
  sourceNameAr: "ألبوم أغاني وطنيات",
  storeKeys: ["smart-radio:wataniyat-progress:v1", "wataniyat-progress"],
  songs: WATANIYAT_SONGS,
  singers: [UMM, HALIM, SHADIA],
});

/**
 * «ساعة لقلبك» — the classic Cairo radio comedy, Internet Archive item "LaughHour_Radio_Of_Cairo"
 * (129 recordings, البرنامج العام من القاهرة). The item gives file names only, no episode titles,
 * so episodes are numbered in the item's order; named files keep a short label.
 */
const LAUGH_FILES = [
  "0004", "0005", "0006", "0007", "0008", "0010", "0011", "0012", "0013", "0014", "0015", "0016", "0017", "0018", "0019", "0020",
  "0022", "0023", "0024", "0025", "0026", "0027", "0028", "0029", "0030", "0032", "0033", "0034", "0035", "0036", "0037", "0038",
  "0039", "0040", "0041", "0042", "0043", "0044", "0045", "0046", "0047", "0048", "0049", "0050", "0051", "0052", "0053", "0054",
  "0055", "0056", "0057", "0058", "0059", "0060", "0061", "10", "11", "12", "13", "14", "15", "16", "17", "18", "20", "21", "22",
  "23", "24", "25", "26", "27", "29", "2", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "40", "41", "42", "43", "44",
  "45", "46", "47", "49", "4", "5", "6", "8", "A0001", "A0002", "A0003", "A0009", "A0021", "A1", "A3", "A48", "A9", "abo-lamaa2",
  "abo-lamaa3", "bakheel", "beat", "daykh", "elmohandes1", "elmohandes2", "elmohandes3", "hadad1", "hadad2", "jazar", "khotoba",
  "ragayah", "rashad1", "rashad3", "rashad5", "rashad6", "rekhm", "shahat", "shedeed1", "shedeed2", "shedeed3", "shedeed4",
];
const LAUGH_NAMES: [RegExp, string][] = [
  [/^abo-lamaa(\d*)$/, "أبو لمعة"],
  [/^bakheel$/, "البخيل"],
  [/^elmohandes(\d*)$/, "فؤاد المهندس"],
  [/^khotoba$/, "الخطوبة"],
  [/^jazar$/, "الجزار"],
  [/^shahat$/, "الشحات"],
];
export const LAUGH_SONGS: ColSong[] = LAUGH_FILES.map((stem, i) => {
  const named = LAUGH_NAMES.find(([re]) => re.test(stem));
  const part = named ? stem.match(named[0])?.[1] : "";
  return {
    n: i + 1,
    file: `${stem}_64kb.mp3`,
    title: named ? `${named[1]}${part ? ` (${part})` : ""}` : `الحلقة ${i + 1}`,
    singer: /^[a-z]/.test(stem) && !named ? `تسجيل «${stem}»` : `ملف ${stem}`,
  };
});

export const LAUGH = createCollection({
  slug: "laugh",
  route: "/laugh",
  prefix: "laugh:",
  item: "LaughHour_Radio_Of_Cairo",
  file: (n) => LAUGH_SONGS[n - 1]?.file ?? "",
  titleAr: "ساعة لقلبك",
  titleEn: "Saa Le Albak — radio comedy",
  subAr: "البرنامج الفكاهي الإذاعي · البرنامج العام من القاهرة",
  subEn: "Classic Cairo radio comedy",
  mark: "😄",
  sourceNameAr: "ساعة لقلبك – البرنامج العام من القاهرة",
  storeKeys: ["smart-radio:laugh-progress:v1", "laugh-progress"],
  songs: LAUGH_SONGS,
  category: "culture",
  unit: "episode",
});

export const COLLECTIONS = { october: OCTOBER, wataniyat: WATANIYAT, laugh: LAUGH } as const;
export type CollectionSlug = keyof typeof COLLECTIONS;

// ---------- names kept for existing imports ----------
export const OCTOBER_SOURCE = OCTOBER.source;
export const OCTOBER_MIX_ID = OCTOBER.mixId;
export const octoberStore = OCTOBER.store;
export const octUrl = OCTOBER.url;
export const octEpId = OCTOBER.epId;
export const songLabel = OCTOBER.label;
export const songOfEp = OCTOBER.songOf;
export const playOctober = (index: number, opts?: { shuffle?: boolean; fromStart?: boolean; at?: number }) => OCTOBER.play(index, opts);
export const continueOctober = () => OCTOBER.continueLast();
