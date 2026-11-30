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
 * «ساعة لقلبك» — the classic Cairo radio comedy, Internet Archive item "LaughHour_Radio_Of_Cairo".
 * The item has 129 short files (1–7 min) with no titles, and ~half are duplicates (re-encodes / renamed
 * copies). Each unique sketch was identified from an automatic transcript of its opening and titled; the
 * 75 sketches are grouped into 13 themed episodes of ~20–25 min that play back to back.
 */
export const LAUGH_SONGS: ColSong[] = [
  { n: 1, title: "فؤاد المهندس: محمود الزوج الصبور", singer: "", parts: [{ file: "0004_64kb.mp3", dur: 260, title: "محمود الزوج الصبور" }, { file: "0005_64kb.mp3", dur: 266, title: "محمود ومراته في السينما" }, { file: "0006_64kb.mp3", dur: 324, title: "محمود ومراته في إسكندرية" }, { file: "0007_64kb.mp3", dur: 314, title: "محمود ومراته في معرض الإنتاج" }, { file: "0055_64kb.mp3", dur: 79, title: "البنطلون في السينما" }] },
  { n: 2, title: "رشاد وأبوه", singer: "", parts: [{ file: "0011_64kb.mp3", dur: 299, title: "يا رشاد" }, { file: "0012_64kb.mp3", dur: 314, title: "دكان رشاد" }, { file: "0013_64kb.mp3", dur: 299, title: "رشاد وفلوس أبوه" }, { file: "0014_64kb.mp3", dur: 166, title: "رشاد والمدرسة" }, { file: "0015_64kb.mp3", dur: 302, title: "الحقيقة يا رشاد" }] },
  { n: 3, title: "أبو لمعة والخواجة", singer: "", parts: [{ file: "A0002_64kb.mp3", dur: 256, title: "أبو لمعة الجاسوس" }, { file: "A0003_64kb.mp3", dur: 432, title: "مبالغات أبو لمعة" }, { file: "A0009_64kb.mp3", dur: 299, title: "الخواجة وبيع الأرض" }, { file: "A0021_64kb.mp3", dur: 220, title: "الخواجة والشحات" }] },
  { n: 4, title: "العرسان وطلب الإيد", singer: "", parts: [{ file: "0017_64kb.mp3", dur: 194, title: "طالب إيد بنتك" }, { file: "0019_64kb.mp3", dur: 299, title: "العريس المحترم" }, { file: "0027_64kb.mp3", dur: 274, title: "طلب إيد سعدية" }, { file: "0036_64kb.mp3", dur: 296, title: "تكاليف الجواز" }, { file: "43_64kb.mp3", dur: 255, title: "عريس أختك" }] },
  { n: 5, title: "الجواز والطلاق", singer: "", parts: [{ file: "0037_64kb.mp3", dur: 74, title: "كحك العيد والطلاق" }, { file: "0038_64kb.mp3", dur: 110, title: "مكتب الجواز والطلاق" }, { file: "0041_64kb.mp3", dur: 105, title: "الشربات" }, { file: "khotoba_64kb.mp3", dur: 165, title: "الخطوبة" }, { file: "45_64kb.mp3", dur: 268, title: "ساعات دلع" }, { file: "49_64kb.mp3", dur: 261, title: "المرأة والتغيير" }, { file: "0051_64kb.mp3", dur: 258, title: "مين يتجوز مين" }] },
  { n: 6, title: "الجيران وصاحب البيت", singer: "", parts: [{ file: "0033_64kb.mp3", dur: 301, title: "المعلم سلطان صاحب البيت" }, { file: "0034_64kb.mp3", dur: 249, title: "الجار اللي بيستلف" }, { file: "0060_64kb.mp3", dur: 301, title: "إبرة يا جارتي" }, { file: "0024_64kb.mp3", dur: 300, title: "الباب بيخبط" }, { file: "0052_64kb.mp3", dur: 300, title: "شقة للإيجار" }] },
  { n: 7, title: "الحرامية والشحاتين", singer: "", parts: [{ file: "0058_64kb.mp3", dur: 281, title: "حرامي في الشقة" }, { file: "0059_64kb.mp3", dur: 148, title: "اللص والدولاب" }, { file: "0035_64kb.mp3", dur: 203, title: "حيلة الصرافين" }, { file: "0030_64kb.mp3", dur: 299, title: "سرقة عشة الفراخ" }, { file: "shahat_64kb.mp3", dur: 82, title: "الشحات" }, { file: "bakheel_64kb.mp3", dur: 51, title: "البخيل" }, { file: "0026_64kb.mp3", dur: 299, title: "في القسم مع الشاويش" }] },
  { n: 8, title: "في المواصلات", singer: "", parts: [{ file: "0008_64kb.mp3", dur: 301, title: "مشوار التاكسي" }, { file: "0053_64kb.mp3", dur: 103, title: "زحمة الأتوبيس في رمضان" }, { file: "0056_64kb.mp3", dur: 195, title: "الكمسري" }, { file: "42_64kb.mp3", dur: 247, title: "أتوبيس 3" }, { file: "0050_64kb.mp3", dur: 301, title: "تذكرة القطر" }, { file: "A0001_64kb.mp3", dur: 252, title: "إشارة المرور" }] },
  { n: 9, title: "السوق والمطعم والدكتور", singer: "", parts: [{ file: "0042_64kb.mp3", dur: 201, title: "طبق الملوخية في المطعم" }, { file: "0043_64kb.mp3", dur: 144, title: "رطل كبدة" }, { file: "0061_64kb.mp3", dur: 88, title: "يا عم الجزار" }, { file: "0020_64kb.mp3", dur: 314, title: "عند الدكتور" }, { file: "0046_64kb.mp3", dur: 130, title: "الجبس" }, { file: "0025_64kb.mp3", dur: 187, title: "الوضع على كيفه" }, { file: "0039_64kb.mp3", dur: 78, title: "طابور التذاكر" }, { file: "0049_64kb.mp3", dur: 237, title: "الصوراتي" }] },
  { n: 10, title: "الموظفين والمدارس", singer: "", parts: [{ file: "0022_64kb.mp3", dur: 308, title: "الرئيس الجديد" }, { file: "0029_64kb.mp3", dur: 305, title: "إبراهيم أفندي" }, { file: "0048_64kb.mp3", dur: 91, title: "المفتش في المدرسة" }, { file: "47_64kb.mp3", dur: 259, title: "حصة الدين في رمضان" }, { file: "0047_64kb.mp3", dur: 280, title: "نهاية الرواية" }, { file: "0044_64kb.mp3", dur: 142, title: "عم عليوه والنسيان" }] },
  { n: 11, title: "حكايات ومنوعات", singer: "", parts: [{ file: "0016_64kb.mp3", dur: 306, title: "الله يرحمك يا جدي" }, { file: "0057_64kb.mp3", dur: 303, title: "إذاعة داخلية" }, { file: "0028_64kb.mp3", dur: 264, title: "بالصبر تبلغ ما تريد" }, { file: "0023_64kb.mp3", dur: 146, title: "صلح علي وصابر" }, { file: "0032_64kb.mp3", dur: 280, title: "حكاية السرير" }, { file: "0018_64kb.mp3", dur: 140, title: "عبد اللاهي أفندي" }] },
  { n: 12, title: "منوعات فكاهية (1)", singer: "", parts: [{ file: "0010_64kb.mp3", dur: 302, title: "مشهد فكاهي" }, { file: "0040_64kb.mp3", dur: 134, title: "مشوار إسكندرية" }, { file: "0045_64kb.mp3", dur: 285, title: "الحاجات" }, { file: "0054_64kb.mp3", dur: 96, title: "خلاص تشتغل" }, { file: "A48_64kb.mp3", dur: 210, title: "مشهد فكاهي" }, { file: "daykh_64kb.mp3", dur: 239, title: "الدايخ" }] },
  { n: 13, title: "منوعات فكاهية (2)", singer: "", parts: [{ file: "35_64kb.mp3", dur: 202, title: "مشهد فكاهي" }, { file: "36_64kb.mp3", dur: 220, title: "مشهد فكاهي" }, { file: "39_64kb.mp3", dur: 240, title: "مشهد فكاهي" }, { file: "44_64kb.mp3", dur: 77, title: "مشهد فكاهي" }, { file: "46_64kb.mp3", dur: 54, title: "مشوار" }] },
];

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
