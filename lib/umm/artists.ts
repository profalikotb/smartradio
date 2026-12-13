import { FAIRUZ_PARSE, HALIM_PARSE, UMM_PARSE, UMM_SOURCES, type ParseOpts, type UmmSource } from "./parse";
import { REFAAT_PARSE } from "./refaat";
import { BEHTIMI_PARSE } from "./behtimi";
import { BASIT_PARSE, HUSARY_PARSE, ISMAIL_PARSE, MINSHAWI_PARSE, SHOAISHA_PARSE } from "./qurra";

/**
 * Singer sections (Umm Kulthum, Abdel Halim Hafez…). Each has its own song library from the Internet
 * Archive, its own listening history and favorites, «ملفاتي», continuous play and a live radio.
 * Umm Kulthum keeps the ids/keys it had before this was generalised, so saved progress carries over.
 */
export type ArtistSlug = "umm" | "halim" | "fairuz" | "refaat" | "behtimi" | "ismail" | "minshawi" | "basit" | "husary" | "shoaisha";

export interface Artist {
  slug: ArtistSlug;
  /** Player-id prefix: "<prefix>s:<song>", "<prefix>all", "<prefix>my". */
  prefix: string;
  route: string;
  api: string;
  nameAr: string;
  nameEn: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  mark: string;
  /** Catalog id of the live radio (Excel row, Show = Section), found in the radio directory at play time; "" = none. */
  liveId: string;
  liveTitleAr: string;
  liveDescAr: string;
  sources: UmmSource[];
  parse: ParseOpts;
  storeKeys: [string, string];
  libKey: string;
  /** Recitations rather than songs: wording («التلاوات», «سورة») and religious category. */
  quran?: boolean;
}

export const HALIM_SOURCES: UmmSource[] = [
  { key: "z1", item: "halim-tessgilette-zemene", name: "Internet Archive — عبد الحليم حافظ، تسجيلات زمان (1)", url: "https://archive.org/details/halim-tessgilette-zemene", kind: "mixed" },
  { key: "z2", item: "halim-tessgilette-zemene_201508", name: "Internet Archive — عبد الحليم حافظ (2)", url: "https://archive.org/details/halim-tessgilette-zemene_201508", kind: "mixed" },
  { key: "z3", item: "halim-tessgilette-zemene_20150815", name: "Internet Archive — عبد الحليم حافظ (3)", url: "https://archive.org/details/halim-tessgilette-zemene_20150815", kind: "mixed" },
  { key: "z4", item: "halim-tessgilette-zemene_20150817", name: "Internet Archive — عبد الحليم حافظ (4)", url: "https://archive.org/details/halim-tessgilette-zemene_20150817", kind: "mixed" },
  { key: "z6", item: "7alim6-tessgilette_zemene", name: "Internet Archive — عبد الحليم حافظ (6)", url: "https://archive.org/details/7alim6-tessgilette_zemene", kind: "mixed" },
  { key: "film", item: "halim_maabodat_eljamahir", name: "Internet Archive — أغاني فيلم معبودة الجماهير (صوت الفن)", url: "https://archive.org/details/halim_maabodat_eljamahir", kind: "studio" },
  { key: "adeya", item: "halim_aladeyaaa", name: "Internet Archive — الأدعية (صوت الفن)", url: "https://archive.org/details/halim_aladeyaaa", kind: "studio" },
];

export const FAIRUZ_SOURCES: UmmSource[] = [
  { key: "hanin", item: "Fairuz_201802", name: "Internet Archive — فيروز، أغاني الحنين", url: "https://archive.org/details/Fairuz_201802", kind: "mixed" },
  { key: "f1", item: "moharram1965_gmail_20171102", name: "Internet Archive — فيروزيات", url: "https://archive.org/details/moharram1965_gmail_20171102", kind: "mixed" },
  { key: "f3", item: "moharram1965_gmail_20171102_1234", name: "Internet Archive — فيروزيات (3)", url: "https://archive.org/details/moharram1965_gmail_20171102_1234", kind: "mixed" },
  { key: "bektob", item: "fairuoz-mp-3-160-k", name: "Internet Archive — فيروز: بكتب اسمك يا حبيبي", url: "https://archive.org/details/fairuoz-mp-3-160-k", kind: "studio", only: /Bektoub Esmak/i },
  { key: "shadi", item: "ward2u_2_201704", name: "Internet Archive — فيروز: أنا وشادي", url: "https://archive.org/details/ward2u_2_201704", kind: "studio", only: /^Ana_We_Shadi\.mp3$/, title: "أنا وشادي" },
  { key: "sabah", item: "fairuoz-mp-3-160-k", name: "Internet Archive — فيروز: صباح ومسا", url: "https://archive.org/details/fairuoz-mp-3-160-k", kind: "studio", only: /Sabah Wu Masaa/i, title: "صباح ومسا" },
  { key: "shatwiye", item: "fairuoz-mp-3-160-k", name: "Internet Archive — فيروز: رجعت الشتوية", url: "https://archive.org/details/fairuoz-mp-3-160-k", kind: "studio", only: /رجعت الشتوية/i, title: "رجعت الشتوية" },
  { key: "netlaka", item: "fairuoz-mp-3-160-k", name: "Internet Archive — فيروز: كنا نتلاقى", url: "https://archive.org/details/fairuoz-mp-3-160-k", kind: "studio", only: /^Konna Netlaka/i, title: "كنا نتلاقى" },
  { key: "rayt", item: "fairuoz-mp-3-160-k", name: "Internet Archive — فيروز: يا ريت منن", url: "https://archive.org/details/fairuoz-mp-3-160-k", kind: "studio", only: /Ya Rayt Mennon/i, title: "يا ريت منن" },
  { key: "tayr", item: "fairuoz-mp-3-160-k", name: "Internet Archive — فيروز: يا طير", url: "https://archive.org/details/fairuoz-mp-3-160-k", kind: "studio", only: /^يا طير/i, title: "يا طير" },
  { key: "rajeen", item: "fairuoz-mp-3-160-k", name: "Internet Archive — فيروز: راجعين يا هوى", url: "https://archive.org/details/fairuoz-mp-3-160-k", kind: "studio", only: /^Rajeen Ya Hawa/i, title: "راجعين يا هوى" },
  { key: "zahra", item: "16inteeer_gmail_MP3", name: "Internet Archive — فيروز: زهرة المداين", url: "https://archive.org/details/16inteeer_gmail_MP3", kind: "studio", only: /^(?!.*(?:بروفة|ورقه الاصفر|^Alarab_)).*\.mp3$/i },
  { key: "bouquet", item: "AghaniFeyrouz", name: "Internet Archive — باقة من أغاني السيدة فيروز", url: "https://archive.org/details/AghaniFeyrouz", kind: "mixed" },
];

export const REFAAT_SOURCES: UmmSource[] = [
  { key: "t243", item: "Tilawat-khasheea-nadira_Mohamed-Refat-mp3", name: "Internet Archive — باقة من التلاوات الخاشعة والنادرة للقارئ محمد رفعت (243 تلاوة)", url: "https://archive.org/details/Tilawat-khasheea-nadira_Mohamed-Refat-mp3", kind: "mixed" },
  { key: "mukhtara", item: "moharram1965_gmail_20180227", name: "Internet Archive — فضيلة الشيخ محمد رفعت، تلاوات مختارة", url: "https://archive.org/details/moharram1965_gmail_20180227", kind: "mixed" },
];

export const BEHTIMI_SOURCES: UmmSource[] = [
  { key: "hafalat", item: "aa-48-22-aaaaaaaaaaa", name: "Internet Archive — مجود البهتيمي: 70 تلاوة من الحفلات الخارجية", url: "https://archive.org/details/aa-48-22-aaaaaaaaaaa", kind: "concert" },
  { key: "khatma", item: "al-khatma-al-mujawwada-sheikh-kamel-youssef-al-bahtimi-Original-copy", name: "Internet Archive — الختمة المجودة للشيخ البهتيمي (نسخة أصلية)", url: "https://archive.org/details/al-khatma-al-mujawwada-sheikh-kamel-youssef-al-bahtimi-Original-copy", kind: "mixed" },
  { key: "kabbah", item: "ALKABBAH.COM-KAMEL-BAHTIMY", name: "Internet Archive — المكتبة الكاملة للشيخ البهتيمي (359 تسجيلًا)", url: "https://archive.org/details/ALKABBAH.COM-KAMEL-BAHTIMY", kind: "mixed" },
  { key: "radio3", item: "Tilawat-Sheikh-Kamel-Youssef-Al-Bahtimi-From-Egypt-Radio-Studio-Part3", name: "Internet Archive — التلاوات الإذاعية للشيخ البهتيمي (الجزء الثالث)", url: "https://archive.org/details/Tilawat-Sheikh-Kamel-Youssef-Al-Bahtimi-From-Egypt-Radio-Studio-Part3", kind: "studio" },
  { key: "misc", item: "Bahtimi", name: "Internet Archive — kamil bahtimi", url: "https://archive.org/details/Bahtimi", kind: "mixed" },
  { key: "kandary", item: "BAHTIMI_KANDARY", name: "Internet Archive — البهتيمي من الكندري", url: "https://archive.org/details/BAHTIMI_KANDARY", kind: "mixed" },
];

export const ISMAIL_SOURCES: UmmSource[] = [
  { key: "tilawat", item: "Mustafa_Ismaiil_uP_bY_mUSLEm", name: "Internet Archive — باقة التلاوات الخاشعة والنادرة للقارئ مصطفى إسماعيل (1190 تلاوة)", url: "https://archive.org/details/Mustafa_Ismaiil_uP_bY_mUSLEm", kind: "mixed" },
];

export const MINSHAWI_SOURCES: UmmSource[] = [
  { key: "torath", item: "Torath_Mensheoui-1_uP_bY_mUSLEm", name: "Internet Archive — المكتبة الشاملة لتراث الشيخ محمد صديق المنشاوي", url: "https://archive.org/details/Torath_Mensheoui-1_uP_bY_mUSLEm", kind: "mixed" },
  { key: "tilawat", item: "Mohammad_Seddik_Al-Minchaoui_uP_bY_mUSLEm", name: "Internet Archive — باقة التلاوات الخاشعة والنادرة للقارئ المنشاوي (1185 تلاوة)", url: "https://archive.org/details/Mohammad_Seddik_Al-Minchaoui_uP_bY_mUSLEm", kind: "mixed" },
];

export const BASIT_SOURCES: UmmSource[] = [
  { key: "tilawat", item: "Abdel_Baset_Abd-Samad_TilawaT_Nadira_uP_bY_mUSLEm", name: "Internet Archive — التلاوات الخاشعة والتسجيلات النادرة للقارئ عبد الباسط عبد الصمد", url: "https://archive.org/details/Abdel_Baset_Abd-Samad_TilawaT_Nadira_uP_bY_mUSLEm", kind: "mixed" },
];

export const HUSARY_SOURCES: UmmSource[] = [
  { key: "studio", item: "Islamic_Tape-80_uP_bY_mUSLEm", name: "Internet Archive — تلاوات مجودة للقارئ محمود خليل الحصري (تسجيل استوديو)", url: "https://archive.org/details/Islamic_Tape-80_uP_bY_mUSLEm", kind: "studio" },
  { key: "mushaf", item: "Mahmood_Khaleel_Al-Husaree-M", name: "Internet Archive — محمود خليل الحصري — المصحف المجود (حفص عن عاصم)", url: "https://archive.org/details/Mahmood_Khaleel_Al-Husaree-M", kind: "studio" },
];

export const SHOAISHA_SOURCES: UmmSource[] = [
  { key: "tilawat", item: "Abou_Il_Ainin_Chiichaa_uP_bY_mUSLEm", name: "Internet Archive — باقة من أجمل تلاوات القارئ أبو العينين شعيشع (239 تلاوة)", url: "https://archive.org/details/Abou_Il_Ainin_Chiichaa_uP_bY_mUSLEm", kind: "mixed" },
];

export const ARTISTS: Record<ArtistSlug, Artist> = {
  umm: {
    slug: "umm",
    prefix: "umm:",
    route: "/umm",
    api: "/api/umm",
    nameAr: "أم كلثوم",
    nameEn: "Umm Kulthum",
    titleAr: "كوكب الشرق – أم كلثوم",
    titleEn: "Umm Kulthum",
    subtitleAr: "الأغاني والحفلات كاملة",
    subtitleEn: "Songs and full concerts",
    mark: "🎵",
    liveId: "umm-kulthum",
    liveTitleAr: "إذاعة أم كلثوم – بث مباشر",
    liveDescAr: "إذاعة مخصصة لأم كلثوم على مدار الساعة، يختارها التطبيق تلقائيًا من دليل الإذاعات (مثل إذاعة أم كلثوم الرسمية التابعة لوكالة المغرب العربي للأنباء). بث حي: لا تقديم ولا استكمال.",
    sources: UMM_SOURCES,
    parse: UMM_PARSE,
    storeKeys: ["smart-radio:umm-progress:v1", "umm-progress"],
    libKey: "smart-radio:umm-library:v1",
  },
  halim: {
    slug: "halim",
    prefix: "halim:",
    route: "/halim",
    api: "/api/halim",
    nameAr: "عبد الحليم حافظ",
    nameEn: "Abdel Halim Hafez",
    titleAr: "العندليب الأسمر – عبد الحليم حافظ",
    titleEn: "Abdel Halim Hafez",
    subtitleAr: "الأغاني والحفلات والتسجيلات النادرة",
    subtitleEn: "Songs, concerts and rare recordings",
    mark: "🎙️",
    liveId: "halim-live",
    liveTitleAr: "إذاعة عبد الحليم حافظ – بث مباشر",
    liveDescAr: "إذاعة مخصصة لعبد الحليم على مدار الساعة، يختارها التطبيق تلقائيًا من دليل الإذاعات العالمي. بث حي: لا تقديم ولا استكمال، وقد تتضمن إعلانات المحطة نفسها.",
    sources: HALIM_SOURCES,
    parse: HALIM_PARSE,
    storeKeys: ["smart-radio:halim-progress:v1", "halim-progress"],
    libKey: "smart-radio:halim-library:v1",
  },
  fairuz: {
    slug: "fairuz",
    prefix: "fairuz:",
    route: "/fairuz",
    api: "/api/fairuz",
    nameAr: "فيروز",
    nameEn: "Fairuz",
    titleAr: "جارة القمر – فيروز",
    titleEn: "Fairuz",
    subtitleAr: "أغاني الصباح والحنين",
    subtitleEn: "Morning songs and classics",
    mark: "🌙",
    liveId: "fairuz-live",
    liveTitleAr: "إذاعة فيروز – بث مباشر",
    liveDescAr: "إذاعة مخصصة لفيروز على مدار الساعة، يختارها التطبيق تلقائيًا من دليل الإذاعات العالمي. بث حي: لا تقديم ولا استكمال، وقد تتضمن إعلانات المحطة نفسها.",
    sources: FAIRUZ_SOURCES,
    parse: FAIRUZ_PARSE,
    storeKeys: ["smart-radio:fairuz-progress:v1", "fairuz-progress"],
    libKey: "smart-radio:fairuz-library:v1",
  },
  refaat: {
    slug: "refaat",
    prefix: "refaat:",
    route: "/refaat",
    api: "/api/refaat",
    nameAr: "الشيخ محمد رفعت",
    nameEn: "Sheikh Mohamed Refaat",
    titleAr: "قيثارة السماء – الشيخ محمد رفعت",
    titleEn: "Sheikh Mohamed Refaat",
    subtitleAr: "التلاوات النادرة والأذان والتواشيح",
    subtitleEn: "Rare recitations, adhan and tawasheeh",
    mark: "🕌",
    liveId: "refaat-live",
    liveTitleAr: "إذاعة الشيخ محمد رفعت – بث مباشر",
    liveDescAr: "إذاعة مخصصة للشيخ محمد رفعت على مدار الساعة إن وُجدت في دليل الإذاعات العالمي، يختارها التطبيق تلقائيًا. بث حي: لا تقديم ولا استكمال.",
    sources: REFAAT_SOURCES,
    parse: REFAAT_PARSE,
    storeKeys: ["smart-radio:refaat-progress:v1", "refaat-progress"],
    libKey: "smart-radio:refaat-library:v1",
    quran: true,
  },
  behtimi: {
    slug: "behtimi",
    prefix: "behtimi:",
    route: "/behtimi",
    api: "/api/behtimi",
    nameAr: "الشيخ كامل يوسف البهتيمي",
    nameEn: "Sheikh Kamel Youssef El-Behtimi",
    titleAr: "الشيخ كامل يوسف البهتيمي",
    titleEn: "Sheikh Kamel Youssef El-Behtimi",
    subtitleAr: "التلاوات المجودة: حفلات خارجية، الإذاعة، والختمة المجودة",
    subtitleEn: "Mujawwad recitations: concerts, radio and the mujawwad khatma",
    mark: "📖",
    liveId: "",
    liveTitleAr: "",
    liveDescAr: "",
    sources: BEHTIMI_SOURCES,
    parse: BEHTIMI_PARSE,
    storeKeys: ["smart-radio:behtimi-progress:v1", "behtimi-progress"],
    libKey: "smart-radio:behtimi-library:v1",
    quran: true,
  },
  ismail: {
    slug: "ismail",
    prefix: "ismail:",
    route: "/ismail",
    api: "/api/ismail",
    nameAr: "الشيخ مصطفى إسماعيل",
    nameEn: "Sheikh Mostafa Ismail",
    titleAr: "الشيخ مصطفى إسماعيل",
    titleEn: "Sheikh Mostafa Ismail",
    subtitleAr: "التلاوات المجودة والنادرة: الحفلات الخارجية والإذاعة ومساجد مصر والعالم",
    subtitleEn: "Mujawwad recitations",
    mark: "📖",
    liveId: "",
    liveTitleAr: "",
    liveDescAr: "",
    sources: ISMAIL_SOURCES,
    parse: ISMAIL_PARSE,
    storeKeys: ["smart-radio:ismail-progress:v1", "ismail-progress"],
    libKey: "smart-radio:ismail-library:v1",
    quran: true,
  },
  minshawi: {
    slug: "minshawi",
    prefix: "minshawi:",
    route: "/minshawi",
    api: "/api/minshawi",
    nameAr: "الشيخ محمد صديق المنشاوي",
    nameEn: "Sheikh Mohamed Siddiq El-Minshawi",
    titleAr: "الشيخ محمد صديق المنشاوي",
    titleEn: "Sheikh Mohamed Siddiq El-Minshawi",
    subtitleAr: "التلاوات المجودة: الإذاعة والحفلات في مصر وسوريا وليبيا والعراق",
    subtitleEn: "Mujawwad recitations",
    mark: "📖",
    liveId: "",
    liveTitleAr: "",
    liveDescAr: "",
    sources: MINSHAWI_SOURCES,
    parse: MINSHAWI_PARSE,
    storeKeys: ["smart-radio:minshawi-progress:v1", "minshawi-progress"],
    libKey: "smart-radio:minshawi-library:v1",
    quran: true,
  },
  basit: {
    slug: "basit",
    prefix: "basit:",
    route: "/basit",
    api: "/api/basit",
    nameAr: "الشيخ عبد الباسط عبد الصمد",
    nameEn: "Sheikh Abdul Basit Abdul Samad",
    titleAr: "الشيخ عبد الباسط عبد الصمد",
    titleEn: "Sheikh Abdul Basit Abdul Samad",
    subtitleAr: "التلاوات المجودة والتسجيلات النادرة من مصر والعالم",
    subtitleEn: "Mujawwad recitations",
    mark: "📖",
    liveId: "",
    liveTitleAr: "",
    liveDescAr: "",
    sources: BASIT_SOURCES,
    parse: BASIT_PARSE,
    storeKeys: ["smart-radio:basit-progress:v1", "basit-progress"],
    libKey: "smart-radio:basit-library:v1",
    quran: true,
  },
  husary: {
    slug: "husary",
    prefix: "husary:",
    route: "/husary",
    api: "/api/husary",
    nameAr: "الشيخ محمود خليل الحصري",
    nameEn: "Sheikh Mahmoud Khalil El-Husary",
    titleAr: "الشيخ محمود خليل الحصري",
    titleEn: "Sheikh Mahmoud Khalil El-Husary",
    subtitleAr: "المصحف المجود كاملًا وتلاوات مجودة من الاستوديو",
    subtitleEn: "Mujawwad recitations",
    mark: "📖",
    liveId: "",
    liveTitleAr: "",
    liveDescAr: "",
    sources: HUSARY_SOURCES,
    parse: HUSARY_PARSE,
    storeKeys: ["smart-radio:husary-progress:v1", "husary-progress"],
    libKey: "smart-radio:husary-library:v1",
    quran: true,
  },
  shoaisha: {
    slug: "shoaisha",
    prefix: "shoaisha:",
    route: "/shoaisha",
    api: "/api/shoaisha",
    nameAr: "الشيخ أبو العينين شعيشع",
    nameEn: "Sheikh Abul-Einein Shoaisha",
    titleAr: "الشيخ أبو العينين شعيشع",
    titleEn: "Sheikh Abul-Einein Shoaisha",
    subtitleAr: "تلاوات مجودة: الإذاعة والحفلات في مصر والعالم",
    subtitleEn: "Mujawwad recitations",
    mark: "📖",
    liveId: "",
    liveTitleAr: "",
    liveDescAr: "",
    sources: SHOAISHA_SOURCES,
    parse: SHOAISHA_PARSE,
    storeKeys: ["smart-radio:shoaisha-progress:v1", "shoaisha-progress"],
    libKey: "smart-radio:shoaisha-library:v1",
    quran: true,
  },
};


export const ARTIST_LIST = Object.values(ARTISTS);

export function artistOf(id?: string): Artist | undefined {
  return id ? ARTIST_LIST.find((a) => id.startsWith(a.prefix)) : undefined;
}
