"use client";
import { createCollection, type ColSong } from "./collections";
import { SERIALS } from "./serials";
import { QAL } from "./qal";
import { GHINAA } from "./ghinaa";
import { ZAKIREEN } from "./zakireen";
import { KELMETEEN } from "./kelmeteen";
import { ELMIMAN } from "./elmiman";
import { ANDALUS } from "./andalus";
import { IBTIHALAT } from "./ibtihalat";
import { RELIGIOUS } from "./religious";
import { MINSHAWI1967 } from "./minshawi1967";
import { OLO } from "./ololazm";
import { THAQAFI } from "./thaqafi";
import { HUSARY_KHATMA } from "./husarykhatma";
import { BANNA_KHATMA } from "./bannakhatma";
import { ARABIC } from "./arabic";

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
  { n: 4, title: "العرسان وطلب الإيد", singer: "", parts: [{ file: "0017_64kb.mp3", dur: 194, title: "طالب إيد بنتك" }, { file: "0027_64kb.mp3", dur: 274, title: "طلب إيد سعدية" }, { file: "0036_64kb.mp3", dur: 296, title: "تكاليف الجواز" }, { file: "43_64kb.mp3", dur: 255, title: "عريس أختك (آخره مقطوع في المصدر)" }] },
  { n: 5, title: "الجواز والطلاق", singer: "", parts: [{ file: "0037_64kb.mp3", dur: 74, title: "كحك العيد والطلاق" }, { file: "0038_64kb.mp3", dur: 110, title: "مكتب الجواز والطلاق" }, { file: "0041_64kb.mp3", dur: 105, title: "الشربات" }, { file: "khotoba_64kb.mp3", dur: 165, title: "الخطوبة" }, { file: "45_64kb.mp3", dur: 268, title: "ساعات دلع" }, { file: "49_64kb.mp3", dur: 261, title: "المرأة والتغيير" }, { file: "0051_64kb.mp3", dur: 258, title: "مين يتجوز مين" }] },
  { n: 6, title: "الجيران وصاحب البيت", singer: "", parts: [{ file: "0033_64kb.mp3", dur: 301, title: "المعلم سلطان صاحب البيت" }, { file: "0034_64kb.mp3", dur: 249, title: "الجار اللي بيستلف" }, { file: "0060_64kb.mp3", dur: 301, title: "إبرة يا جارتي" }, { file: "0024_64kb.mp3", dur: 300, title: "الباب بيخبط" }, { file: "0052_64kb.mp3", dur: 300, title: "شقة للإيجار" }] },
  { n: 7, title: "الحرامية والشحاتين", singer: "", parts: [{ file: "0058_64kb.mp3", dur: 281, title: "حرامي في الشقة" }, { file: "0059_64kb.mp3", dur: 148, title: "اللص والدولاب" }, { file: "0035_64kb.mp3", dur: 203, title: "حيلة الصرافين" }, { file: "0030_64kb.mp3", dur: 299, title: "سرقة عشة الفراخ" }, { file: "shahat_64kb.mp3", dur: 82, title: "الشحات" }, { file: "bakheel_64kb.mp3", dur: 51, title: "البخيل" }, { file: "0026_64kb.mp3", dur: 299, title: "في القسم مع الشاويش" }] },
  { n: 8, title: "في المواصلات", singer: "", parts: [{ file: "0008_64kb.mp3", dur: 301, title: "مشوار التاكسي" }, { file: "0053_64kb.mp3", dur: 103, title: "زحمة الأتوبيس في رمضان" }, { file: "0056_64kb.mp3", dur: 195, title: "الكمسري" }, { file: "42_64kb.mp3", dur: 247, title: "أتوبيس 3" }, { file: "0050_64kb.mp3", dur: 301, title: "تذكرة القطر" }, { file: "A0001_64kb.mp3", dur: 252, title: "إشارة المرور" }] },
  { n: 9, title: "السوق والمطعم والدكتور", singer: "", parts: [{ file: "0042_64kb.mp3", dur: 201, title: "طبق الملوخية في المطعم" }, { file: "0043_64kb.mp3", dur: 144, title: "رطل كبدة" }, { file: "0061_64kb.mp3", dur: 88, title: "يا عم الجزار" }, { file: "0020_64kb.mp3", dur: 314, title: "عند الدكتور" }, { file: "0046_64kb.mp3", dur: 130, title: "الجبس" }, { file: "0025_64kb.mp3", dur: 187, title: "الوضع على كيفه" }, { file: "0039_64kb.mp3", dur: 78, title: "طابور التذاكر" }, { file: "0049_64kb.mp3", dur: 237, title: "الصوراتي" }, { file: "0019_64kb.mp3", dur: 299, title: "عند الجزماتي" }] },
  { n: 10, title: "الموظفين والمدارس", singer: "", parts: [{ file: "0022_64kb.mp3", dur: 308, title: "الرئيس الجديد" }, { file: "0029_64kb.mp3", dur: 305, title: "إبراهيم أفندي" }, { file: "0048_64kb.mp3", dur: 91, title: "المفتش في المدرسة" }, { file: "47_64kb.mp3", dur: 259, title: "حصة الدين في رمضان" }, { file: "0047_64kb.mp3", dur: 280, title: "نهاية الرواية" }, { file: "0044_64kb.mp3", dur: 142, title: "عم عليوه والنسيان" }] },
  { n: 11, title: "حكايات ومنوعات", singer: "", parts: [{ file: "0016_64kb.mp3", dur: 306, title: "الله يرحمك يا جدي" }, { file: "0057_64kb.mp3", dur: 303, title: "إذاعة داخلية" }, { file: "0028_64kb.mp3", dur: 264, title: "بالصبر تبلغ ما تريد" }, { file: "0023_64kb.mp3", dur: 146, title: "صلح علي وصابر" }, { file: "0032_64kb.mp3", dur: 280, title: "حكاية السرير" }, { file: "0018_64kb.mp3", dur: 140, title: "عبد اللاهي أفندي" }] },
  { n: 12, title: "منوعات فكاهية (1)", singer: "", parts: [{ file: "0010_64kb.mp3", dur: 302, title: "مشهد فكاهي" }, { file: "0040_64kb.mp3", dur: 134, title: "مشوار إسكندرية" }, { file: "0045_64kb.mp3", dur: 285, title: "الحاجات" }, { file: "0054_64kb.mp3", dur: 96, title: "خلاص تشتغل" }, { file: "A48_64kb.mp3", dur: 210, title: "مشهد فكاهي" }, { file: "daykh_64kb.mp3", dur: 239, title: "الدايخ" }] },
  { n: 13, title: "منوعات فكاهية (2)", singer: "", parts: [{ file: "35_64kb.mp3", dur: 202, title: "عند المصوراتي" }, { file: "36_64kb.mp3", dur: 220, title: "الضيوف والعيال" }, { file: "44_64kb.mp3", dur: 77, title: "العلاوة في الشركة" }, { file: "46_64kb.mp3", dur: 54, title: "مشوار" }] },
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

/**
 * «حديث الذكريات» — أمينة صبري، البرنامج العام. Every guest found on the Internet Archive, one episode per
 * guest (longest copy kept): the 17 full episodes of item "01._20190802_20190802_1725", single episodes
 * uploaded by راديو زمان, and the remaining guests of "moharram1965_gmail_01". Episodes credited to other
 * presenters (وجدي الحكيم، كامل البيطار، نادية صالح) are left out.
 */
export const ZEKRAYAT_SONGS: ColSong[] = [
  { n: 1, title: "أحمد حسن الباقوري", singer: "", parts: [{ item: "moharram1965_gmail_01", file: "26 - البرنامج الإذاعي׃ حديث الذكريات ˖˖ أحمد حسن الباقوري.mp3", dur: 706 }] },
  { n: 2, title: "أحمد رامي", singer: "", parts: [{ item: "moharram1965_gmail_01", file: "09 - البرنامج الإذاعي׃ حديث الذكريات ˖˖ أحمد رامي.mp3", dur: 726 }] },
  { n: 3, title: "أحمد فؤاد حسن", singer: "", parts: [{ item: "1132020._202003", file: "حديث الذكريات_الآربعاء 11-3-2020_مع أ. أمينة صبرى ولقاء مع الفنان أحمد فؤاد حسن.mp3", dur: 3154 }] },
  { n: 4, title: "أحمد مظهر", singer: "", parts: [{ item: "moharram1965_gmail_01", file: "19 - البرنامج الإذاعي׃ حديث الذكريات ˖˖ أحمد مظهر.mp3", dur: 822 }] },
  { n: 5, title: "أسامة أنور عكاشة", singer: "", parts: [{ item: "moharram1965_gmail_01", file: "16 - البرنامج الإذاعي׃ حديث الذكريات ˖˖ أسامة أنور عكاشة.mp3", dur: 736 }] },
  { n: 6, title: "أمين الهنيدي", singer: "", parts: [{ item: "5-12-2020_20201222", file: "حديث الذكريات ( امين الهنيدى ) 5-12-2020.mp3", dur: 3602 }] },
  { n: 7, title: "أمينة رزق", singer: "", parts: [{ item: "moharram1965_gmail_01", file: "27 - البرنامج الإذاعي׃ حديث الذكريات ˖˖ أمينة رزق.mp3", dur: 766 }] },
  { n: 8, title: "السيد بدير", singer: "", parts: [{ item: "2112018_201912", file: "حديث الذكريات  مع الفنان السيد بدير    21-1-2018.mp3", dur: 3663 }] },
  { n: 9, title: "بخيت بيومي", singer: "", parts: [{ item: "moharram1965_gmail_01", file: "03 - البرنامج الإذاعي׃ حديث الذكريات ˖˖ بخيت بيومي.mp3", dur: 2130 }] },
  { n: 10, title: "بطرس غالي", singer: "", parts: [{ item: "01._20190802_20190802_1725", file: "02. البرنامج الإذاعي׃ حديث الذكريات ˖˖ بطرس غالي.mp3", dur: 3171 }] },
  { n: 11, title: "توفيق الدقن", singer: "", parts: [{ item: "01._20190802_20190802_1725", file: "15. البرنامج الإذاعي׃ حديث الذكريات ˖˖ توفيق الدقن.mp3", dur: 2445 }] },
  { n: 12, title: "حسن الإمام", singer: "", parts: [{ item: "moharram1965_gmail_01", file: "25 - البرنامج الإذاعي׃ حديث الذكريات ˖˖ حسن الإمام.mp3", dur: 1338 }] },
  { n: 13, title: "حسن فايق", singer: "", parts: [{ item: "moharram1965_gmail_01", file: "23 - البرنامج الإذاعي׃ حديث الذكريات ˖˖ حسن فايق.mp3", dur: 934 }] },
  { n: 14, title: "حسين السيد", singer: "", parts: [{ item: "moharram1965_gmail_01", file: "06 - البرنامج الإاعي׃ حديث الذكريات ˖˖ حسين السيد.mp3", dur: 1035 }] },
  { n: 15, title: "د. محمد محمود الصياد", singer: "", parts: [{ item: "132020_20200310", file: "حديث الذكريات ( د . محمد محمود الصياد ) 1-3-2020.mp3", dur: 3227 }] },
  { n: 16, title: "د. مصطفى محمود", singer: "", parts: [{ item: "2-11-2020_202011", file: "حديث الذكريات ( د . مصطفى محمود) 2-11-2020.mp3", dur: 3524 }] },
  { n: 17, title: "دولت أبيض", singer: "", parts: [{ item: "01._20190802_20190802_1725", file: "05. البرنامج الإذاعي׃ حديث الذكريات ˖˖ دولت أبيض.mp3", dur: 2561 }] },
  { n: 18, title: "رتيبة الحفني", singer: "", parts: [{ item: "moharram1965_gmail_01", file: "24 - البرنامج الإذاعي׃ حديث الذكريات ˖˖ رتيبة الحفني.mp3", dur: 1104 }] },
  { n: 19, title: "زكي نجيب محمود", singer: "", parts: [{ item: "moharram1965_gmail_01", file: "04 - البرنامج الإذاعي׃ حديث الذكريات ˖˖ زكي نجيب محمود.mp3", dur: 844 }] },
  { n: 20, title: "سعد الدين وهبة", singer: "", parts: [{ item: "9-12-2020", file: "حديث الذكريات ( سعد الدين وهبة ) 9-12-2020.mp3", dur: 3780 }] },
  { n: 21, title: "سهير القلماوي", singer: "", parts: [{ item: "moharram1965_gmail_01", file: "15 - البرنامج الإذاعي׃ حديث الذكريات ˖˖ سهير القلماوي.mp3", dur: 728 }] },
  { n: 22, title: "شادية", singer: "", parts: [{ item: "01._20190802_20190802_1725", file: "14. البرنامج الإذاعي׃ حديث الذكريات ˖˖ شادية.mp3", dur: 3333 }] },
  { n: 23, title: "شفيق جلال", singer: "", parts: [{ item: "01._20190802_20190802_1725", file: "06. البرنامج الإذاعي׃ حديث الذكريات ˖˖ شفيق جلال.mp3", dur: 3425 }] },
  { n: 24, title: "شفيق نور الدين", singer: "", parts: [{ item: "moharram1965_gmail_01", file: "17 - البرنامج الإذاعي׃ حديث الذكريات ˖˖ شفيق نور الدين.mp3", dur: 712 }] },
  { n: 25, title: "شكري سرحان", singer: "", parts: [{ item: "01._20190802_20190802_1725", file: "10. البرنامج الإذاعي׃ حديث الذكريات ˖˖ شكري سرحان.mp3", dur: 3005 }] },
  { n: 26, title: "صالح سليم", singer: "", parts: [{ item: "moharram1965_gmail_01", file: "01 - البرنامج الإذاعي׃ حديث الذكريات ˖˖ صالح سليم.mp3", dur: 2688 }] },
  { n: 27, title: "صلاح أبو سيف", singer: "", parts: [{ item: "moharram1965_gmail_01", file: "14 - البرنامج الإذاعي׃ حديث الذكريات ˖˖ صلاح أبو سيف.mp3", dur: 1220 }] },
  { n: 28, title: "صلاح ذو الفقار", singer: "", parts: [{ item: "01._20190802_20190802_1725", file: "09. البرنامج الإذاعي׃ حديث الذكريات ˖˖ صلاح ذو الفقار.mp3", dur: 3221 }] },
  { n: 29, title: "صلاح قابيل", singer: "", parts: [{ item: "2-2020_20201218", file: "حديث الذكريات ( صلاح قابيل ) 2 ديسمبر 2020.mp3", dur: 3575 }] },
  { n: 30, title: "صلاح منصور", singer: "", parts: [{ item: "moharram1965_gmail_01", file: "13 - البرنامج الإذاعي׃ حديث الذكريات ˖˖ صلاح منصور.mp3", dur: 1092 }] },
  { n: 31, title: "طاهر أبو فاشا", singer: "", parts: [{ item: "01._20190802_20190802_1725", file: "01. البرنامج الإذاعي׃ حديث الذكريات ˖˖ طاهر أبو فاشا.mp3", dur: 2905 }] },
  { n: 32, title: "عبد الرحمن الأبنودي", singer: "", parts: [{ item: "moharram1965_gmail_01", file: "20 - البرنامج الإذاعي׃ حديث الذكريات ˖˖ عبد الرحمن الأبنودي.mp3", dur: 998 }] },
  { n: 33, title: "عبد الرحيم الزرقاني", singer: "", parts: [{ item: "27-8-2019_202009", file: "حديث الذكريات ( الفنان عبد الرحيم الزرقانى ) 27-8-2019.mp3", dur: 3683 }] },
  { n: 34, title: "عبد الله أحمد عبد الله", singer: "", parts: [{ item: "01._20190802_20190802_1725", file: "13. البرنامج الإذاعي׃ حديث الذكريات ˖˖ عبد الله أحمد عبد الله.mp3", dur: 3001 }] },
  { n: 35, title: "عبد المنعم مدبولي", singer: "", parts: [{ item: "moharram1965_gmail_01", file: "21 - البرنامج الإذاعي׃ حديث الذكريات ˖˖ عبد المنعم مدبولي.mp3", dur: 652 }] },
  { n: 36, title: "عبد الوارث عسر", singer: "", parts: [{ item: "01._20190802_20190802_1725", file: "03. البرنامج الإذاعي׃ حديث الذكريات ˖˖ عبد الوارث عسر.mp3", dur: 3251 }] },
  { n: 37, title: "عزيز الشوان", singer: "", parts: [{ item: "20201218_20201218_0644", file: "حديث الذكريات ( عزيز الشوان ) 3-12-2020.mp3", dur: 3573 }] },
  { n: 38, title: "عماد حمدي", singer: "", parts: [{ item: "moharram1965_gmail_01", file: "02 - البرنامج الإذاعي׃ حديث الذكريات ˖˖ عماد حمدي.mp3", dur: 2570 }] },
  { n: 39, title: "فريد الأطرش", singer: "", parts: [{ item: "moharram1965_gmail_01", file: "07 - البرنامج الإذاعي׃ حديث الذكريات ˖˖ فريد الأطرش.mp3", dur: 722 }] },
  { n: 40, title: "فهمي عمر", singer: "", parts: [{ item: "01._20190802_20190802_1725", file: "12. البرنامج الإذاعي׃ حديث الذكريات ˖˖ فهمي عمر.mp3", dur: 3157 }] },
  { n: 41, title: "كمال الشناوي", singer: "", parts: [{ item: "01._20190802_20190802_1725", file: "08. البرنامج الإذاعي׃ حديث الذكريات ˖˖ كمال الشناوي.mp3", dur: 2983 }] },
  { n: 42, title: "ماجدة", singer: "", parts: [{ item: "3-12-2020_202012", file: "حديث الذكريات ( ماجدة ) 3-12-2020.mp3", dur: 3702 }] },
  { n: 43, title: "محسن سرحان", singer: "", parts: [{ item: "10-11-2020_20201111", file: "حديث الذكريات (  محسن سرحان ) 10-11-2020.mp3", dur: 3585 }] },
  { n: 44, title: "محمد السبع", singer: "", parts: [{ item: "01._20190802_20190802_1725", file: "07. البرنامج الإذاعي׃ حديث الذكريات ˖˖ محمد السبع.mp3", dur: 3141 }] },
  { n: 45, title: "محمد الموجي", singer: "", parts: [{ item: "2332017_201705", file: "حديث الذكريات( محمد الموجى ) 23-3-2017.mp3", dur: 2675 }] },
  { n: 46, title: "محمد توفيق", singer: "", parts: [{ item: "01._20190802_20190802_1725", file: "04. البرنامج الإذاعي׃ حديث الذكريات ˖˖ محمد توفيق.mp3", dur: 3483 }] },
  { n: 47, title: "محمد رضا", singer: "", parts: [{ item: "01._20190802_20190802_1725", file: "16. البرنامج الإذاعي׃ حديث الذكريات ˖˖ محمد رضا.mp3", dur: 3489 }] },
  { n: 48, title: "محمد لطيف", singer: "", parts: [{ item: "9-12-2019", file: "حديث الذكريات ( كابتن محمد لطيف )9-12-2019.mp3", dur: 3595 }] },
  { n: 49, title: "محمود ياسين", singer: "", parts: [{ item: "01._20190802_20190802_1725", file: "11. البرنامج الإذاعي׃ حديث الذكريات ˖˖ محمود ياسين.mp3", dur: 3323 }] },
  { n: 50, title: "مريم فخر الدين", singer: "", parts: [{ item: "19-11-2018", file: "حديث الذكريات ( مريم فخر الدين  ) 19-11-2018.mp3", dur: 3507 }] },
  { n: 51, title: "نزار قباني", singer: "", parts: [{ item: "19-1-2019", file: "حديث الذكريات (نزار قبانى ) 19-1-2019.mp3", dur: 3402 }] },
  { n: 52, title: "هنري بركات", singer: "", parts: [{ item: "moharram1965_gmail_01", file: "29 - البرنامج الإذاعي׃ حديث الذكريات ˖˖ هنري بركات.mp3", dur: 1780 }] },
  { n: 53, title: "وردة الجزائرية", singer: "", parts: [{ item: "7-3-2017", file: "حديث الذكريات ( وردة الجزائرية )   7-3-2017.mp3", dur: 3401 }] },
  { n: 54, title: "وسيم السيسي", singer: "", parts: [{ item: "moharram1965_gmail_01", file: "28 - البرنامج الإذاعي׃ حديث الذكريات ˖˖ وسيم السيسي.mp3", dur: 2544 }] },
  { n: 55, title: "يوسف إدريس", singer: "", parts: [{ item: "01._20190802_20190802_1725", file: "17. البرنامج الإذاعي׃ حديث الذكريات ˖˖ يوسف إدريس.mp3", dur: 3339 }] },
];

export const ZEKRAYAT = createCollection({
  slug: "zekrayat",
  route: "/zekrayat",
  prefix: "zekrayat:",
  item: "moharram1965_gmail_01",
  file: () => "",
  titleAr: "حديث الذكريات – أمينة صبري",
  titleEn: "Hadith El-Zekrayat — Amina Sabry",
  subAr: "لقاءات إذاعية مع نجوم الفن والأدب والرياضة · البرنامج العام",
  subEn: "Radio memoirs with stars of art, letters and sport",
  mark: "🎙️",
  sourceNameAr: "حديث الذكريات (عدة مجموعات)",
  storeKeys: ["smart-radio:zekrayat-progress:v1", "zekrayat-progress"],
  songs: ZEKRAYAT_SONGS,
  category: "culture",
  unit: "episode",
  search: true,
});

/**
 * «شاهد على العصر» — عمر بطيشة، البرنامج العام. Every guest found on the Internet Archive (50), one entry per
 * guest; two-part interviews play back to back, and the longest copy is kept when a guest appears twice.
 * The 15-second promo clips of item "ShahedAlaAlasr" are left out.
 */
export const SHAHED_SONGS: ColSong[] = [
  { n: 1, title: "أحمد بهجت", singer: "", note: "52 دقيقة — النسخة الكاملة (62 د) في «حلقات يوتيوب»", parts: [{ item: "01._20190731_20190731_1722", file: "02. البرنامج الإذاعي׃ شاهد على العصر ˖˖ أحمد بهجت.mp3", dur: 3097 }] },
  { n: 2, title: "الشيخ أحمد حسن الباقوري", singer: "", parts: [{ item: "20200126_20200126_0510", file: "شاهد على العصر ـ الباقورى.mp3", dur: 2625 }] },
  { n: 3, title: "د. أحمد زويل", singer: "", parts: [{ item: "23678", file: "شاهد على العصر ـ د. أحمد زويل 1.mp3", dur: 2768, title: "الجزء 1" }, { item: "37897", file: "شاهد على العصر ـ د. أحمد زويل 2.mp3", dur: 2821, title: "الجزء 2" }] },
  { n: 4, title: "أحمد سعيد", singer: "", parts: [{ item: "20200223_20200223_0551", file: "شاهد على العصر ـ أحمد سعيد.mp3", dur: 2656 }] },
  { n: 5, title: "أحمد شفيق", singer: "", note: "مقتطف فقط — المصدر الوحيد المتاح ينتهي في منتصف الكلام", parts: [{ item: "01._20190731_20190731_1722", file: "06. البرنامج الإذاعي׃ شاهد على العصر ˖˖ أحمد شفيق.mp3", dur: 852 }] },
  { n: 6, title: "أحمد طعيمة", singer: "", parts: [{ item: "567843", file: "شاهد على العصر ـ أحمد طعيمة 1.mp3", dur: 2710, title: "الجزء 1" }, { item: "42589", file: "شاهد على العصر ـ أحمد طعيمة 2.mp3", dur: 2746, title: "الجزء 2" }] },
  { n: 7, title: "د. أحمد قدري", singer: "", parts: [{ item: "642017_20170406", file: "شاهد على العصر د . احمد قدرى رئيس هيئة الآثار   6-4-2017.mp3", dur: 2686 }] },
  { n: 8, title: "أمين بسيوني", singer: "", parts: [{ item: "wr689", file: "شاهد على العصر ـ أمين بسيونى.mp3", dur: 2591 }] },
  { n: 9, title: "إسماعيل النقيب", singer: "", parts: [{ item: "1212017_20170113", file: "شاهد على العصر  مع الصحفى اسماعيل النقيب تقديم عمر بطيشة  12-1-2017.mp3", dur: 2536, title: "الجزء 1" }, { item: "2_20200915_202009", file: "شاهد على العصر ـ إسماعيل النقيب 2.mp3", dur: 2616, title: "الجزء 2" }] },
  { n: 10, title: "الشيخ جاد الحق علي جاد الحق", singer: "", note: "مقتطف فقط — المصدر الوحيد المتاح ينتهي في منتصف الكلام", parts: [{ item: "2.flv", file: "شاهد على العصر - مع الشيخ جاد الحق شيخ الأزهر الشريف الأسبق.mp3", dur: 491 }] },
  { n: 11, title: "د. جمال بدوي", singer: "", parts: [{ item: "7890245", file: "شاهد على العصر ـ د. جمال بدوى 1.mp3", dur: 2757, title: "الجزء 1" }, { item: "7890246", file: "شاهد على العصر ـ د. جمال بدوى 2.mp3", dur: 2748, title: "الجزء 2" }] },
  { n: 12, title: "د. حامد زهران", singer: "", parts: [{ item: "1_20200412_20200412_0535", file: "شاهد على العصر ـ د. حامد زهران 1.mp3", dur: 2711, title: "الجزء 1" }, { item: "2_20200412_20200412", file: "شاهد على العصر ـ د. حامد زهران 2.mp3", dur: 2709, title: "الجزء 2" }] },
  { n: 13, title: "حسن فتحي", singer: "", parts: [{ item: "01._20190731_20190731_1722", file: "08. البرنامج الإذاعي׃ شاهد على العصر ˖˖ حسن فتحي.mp3", dur: 2494 }] },
  { n: 14, title: "خالد محيي الدين", singer: "", parts: [{ item: "890456", file: "شاهد على العصر ـ خالد محيى الدين 1.mp3", dur: 2650, title: "الجزء 1" }, { item: "234678", file: "شاهد على العصر ـ خالد محيى الدين 2.mp3", dur: 2898, title: "الجزء 2" }] },
  { n: 15, title: "دريد لحام", singer: "", note: "مقتطف فقط — المصدر الوحيد المتاح ينتهي في منتصف الكلام", parts: [{ item: "01._20190731_20190731_1722", file: "09. البرنامج الإذاعي׃ شاهد على العصر ˖˖ دريد لحام.mp3", dur: 1192 }] },
  { n: 16, title: "د. رفعت المحجوب", singer: "", parts: [{ item: "45678_201801", file: "شاهد على العصر ـ رفعت المحجوب 1.mp3", dur: 1936, title: "الجزء 1" }, { item: "5455436", file: "شاهد على العصر ـ رفعت المحجوب 2.mp3", dur: 2728, title: "الجزء 2" }] },
  { n: 17, title: "زكي نجيب محمود", singer: "", parts: [{ item: "201801_20180115", file: "1 -  ذكي نجيب محمود.mp3", dur: 3117 }] },
  { n: 18, title: "سعد الدين وهبة", singer: "", parts: [{ item: "1642017_20170427", file: "شاهد على العصر  - الكاتب سعد الدين وهبة  16-4-2017.mp3", dur: 2676 }] },
  { n: 19, title: "سمير سرحان", singer: "", parts: [{ item: "20200105_20200105_0545", file: "شاهد على العصر ـ سمير سرحان.mp3", dur: 2642 }] },
  { n: 20, title: "د. سيد الفولي", singer: "", parts: [{ item: "20200301_20200301_0527", file: "شاهد على العصر ـ د. سيد الفولى.mp3", dur: 2567 }] },
  { n: 21, title: "سيد مرعي", singer: "", parts: [{ item: "1_20211126", file: "شاهد على العصر ـ سيد مرعى 1.mp3", dur: 3796, title: "الجزء 1" }, { item: "2_20211126", file: "شاهد على العصر ـ سيد مرعى 2.mp3", dur: 1829, title: "الجزء 2" }] },
  { n: 22, title: "صلاح حافظ", singer: "", parts: [{ item: "20200322_20200322_0544", file: "شاهد على العصر ـ صلاح حافظ.mp3", dur: 2737 }] },
  { n: 23, title: "صلاح طاهر", singer: "", note: "مقتطف — نسخة أطول في «حلقات يوتيوب»", parts: [{ item: "01._20190731_20190731_1722", file: "11. البرنامج الإذاعي׃ شاهد على العصر ˖˖ صلاح طاهر.mp3", dur: 884 }] },
  { n: 24, title: "طاهر أبو فاشا", singer: "", parts: [{ item: "28-2023_20230830", file: "الراديو صديقى( شاهد على العصر مع الشاعر طاهر ابو فاشا )  28 اغسطس 2023.mp3", dur: 2581 }] },
  { n: 25, title: "د. عائشة راتب", singer: "", parts: [{ item: "567845", file: "شاهد على العصر ـ د. عائشة راتب 1.mp3", dur: 2718, title: "الجزء 1" }, { item: "765432", file: "شاهد على العصر ـ د. عائشة راتب 2.mp3", dur: 2726, title: "الجزء 2" }] },
  { n: 26, title: "عبد الرحمن الأبنودي", singer: "", parts: [{ item: "6789045", file: "شاهد على العصر ـ عبد الرحمن الأبنودى 1.mp3", dur: 2782, title: "الجزء 1" }, { item: "4532167", file: "شاهد على العصر ـ عبد الرحمن الأبنودى 2.mp3", dur: 2801, title: "الجزء 2" }] },
  { n: 27, title: "عبد الرحمن الشرقاوي", singer: "", note: "مقتطف فقط — المصدر الوحيد المتاح ينتهي في منتصف الكلام", parts: [{ item: "01._20190731_20190731_1722", file: "15. البرنامج الإذاعي׃ شاهد على العصر ˖˖ عبد الرحمن الشرقاوي.mp3", dur: 954 }] },
  { n: 28, title: "عبد الرزاق صدقي", singer: "", parts: [{ item: "20200419_20200419_0557", file: "شاهد على العصر ـ عبد الرزاق صدقى.mp3", dur: 3343 }] },
  { n: 29, title: "د. عبد المنعم النمر", singer: "", note: "مقتطف فقط — المصدر الوحيد المتاح ينتهي في منتصف الكلام", parts: [{ item: "2.flv", file: "شاهد على العصر - مع الدكتور عبد المنعم النمر وزير الأوقاف الأسبق.mp3", dur: 533 }] },
  { n: 30, title: "د. عبد الوهاب المسيري", singer: "", note: "الجزء الأول فقط — الجزء الثاني غير متاح في أي مصدر", parts: [{ item: "mohamedasfour96_yahoo_3679", file: "شاهد على العصر ـ د. عبد الوهاب المسيرى 1.mp3", dur: 2869 }] },
  { n: 31, title: "فاتن حمامة", singer: "", parts: [{ item: "19-2025", file: "شاهد على العصر ـ (عمر بطيشة) يحاور (فاتن حمامة) ـ برنامج (من كنوز الإذاعة) ـ 19 يناير 2025.mp3", dur: 1928 }] },
  { n: 32, title: "فاروق جويدة", singer: "", parts: [{ item: "45278", file: "شاهد على العصر ـ فاروق جويدة 1.mp3", dur: 2678, title: "الجزء 1" }, { item: "67954", file: "شاهد على العصر ـ فاروق جويدة 2.mp3", dur: 2801, title: "الجزء 2" }] },
  { n: 33, title: "فاروق خورشيد", singer: "", note: "مقتطف فقط — المصدر الوحيد المتاح ينتهي في منتصف الكلام", parts: [{ item: "01._20190731_20190731_1722", file: "14. البرنامج الإذاعي׃ شاهد على العصر ˖˖ فاروق خورشيد.mp3", dur: 766 }] },
  { n: 34, title: "د. كمال أبو المجد", singer: "", parts: [{ item: "45689", file: "شاهد على العصر ـ كمال أبو المجد 1.mp3", dur: 1912, title: "الجزء 1" }, { item: "678900", file: "شاهد على العصر ـ كمال أبو المجد 2.mp3", dur: 1998, title: "الجزء 2" }] },
  { n: 35, title: "د. لطيفة الزيات", singer: "", parts: [{ item: "798054", file: "شاهد على العصر ـ لطيفة الزيات.mp3", dur: 2707 }] },
  { n: 36, title: "لويس جريس", singer: "", parts: [{ item: "2132020_20200328", file: "شاهد على العصر ( الكاتب الصحفى لويس جريس ) 21-3-2020.mp3", dur: 2695 }] },
  { n: 37, title: "د. لويس عوض", singer: "", parts: [{ item: "yuip989", file: "شاهد على العصر ـ لويس عوض.mp3", dur: 2719 }] },
  { n: 38, title: "الشيخ محمد الغزالي", singer: "", parts: [{ item: "2.flv", file: "شاهد على العصر 1  الشيخ محمد الغزالي.mp3", dur: 2437, title: "الجزء 1" }, { item: "2.flv", file: "شــــــــــــــاهد على العصر 2.flv.mp3", dur: 2860, title: "الجزء 2" }] },
  { n: 39, title: "محمد عبد الوهاب", singer: "", note: "مقتطف فقط — المصدر الوحيد المتاح ينتهي في منتصف الكلام", parts: [{ item: "01._20190731_20190731_1722", file: "03. البرنامج الإذاعي׃ شاهد على العصر ˖˖ محمد عبد الوهاب.mp3", dur: 863 }] },
  { n: 40, title: "د. محمد علي محجوب", singer: "", parts: [{ item: "20200216_20200216_0338", file: "شاهد على العصر ـ محمد على محجوب.mp3", dur: 2700 }] },
  { n: 41, title: "محمد لطفي عبد الخالق", singer: "", parts: [{ item: "20200119_20200119_0428", file: "شاهد على العصر ـ محمد لطفى عبد الخالق.mp3", dur: 2655 }] },
  { n: 42, title: "الشيخ محمد متولي الشعراوي", singer: "", note: "مقتطف — نسخة أطول في «حلقات يوتيوب»", parts: [{ item: "01._20190731_20190731_1722", file: "13. البرنامج الإذاعي׃ شاهد على العصر ˖˖ محمد متولي الشعراوي.mp3", dur: 1210 }] },
  { n: 43, title: "محمد محمود شعبان", singer: "", parts: [{ item: "20200329_20200329_0452", file: "شاهد على العصر ـ محمد محمود شعبان.mp3", dur: 2662 }] },
  { n: 44, title: "محمود سالم", singer: "", parts: [{ item: "1_20200405_202004", file: "شاهد على العصر ـ محمود سالم 1.mp3", dur: 2644, title: "الجزء 1" }, { item: "2_20200405", file: "شاهد على العصر ـ محمود سالم 2.mp3", dur: 2712, title: "الجزء 2" }] },
  { n: 45, title: "مصطفى أمين", singer: "", parts: [{ item: "67904", file: "شاهد على العصر ـ مصطفى أمين.mp3", dur: 3598 }] },
  { n: 46, title: "د. مصطفى محمود", singer: "", note: "مقتطف فقط — المصدر الوحيد المتاح ينتهي في منتصف الكلام", parts: [{ item: "01._20190731_20190731_1722", file: "12. البرنامج الإذاعي׃ شاهد على العصر ˖˖ مصطفى محمود.mp3", dur: 826 }] },
  { n: 47, title: "مفيدة عبد الرحمن", singer: "", parts: [{ item: "4579054", file: "شاهد على العصر ـ مفيدة عبد الرحمن 1.mp3", dur: 1967, title: "الجزء 1" }, { item: "789543", file: "شاهد على العصر ـ مفيدة عبد الرحمن 2.mp3", dur: 1901, title: "الجزء 2" }] },
  { n: 48, title: "نجيب محفوظ", singer: "", parts: [{ item: "2712018_201801", file: "شاهد على العصر ( نجيب محفوظ ) 27-1-2018.mp3", dur: 3360 }] },
  { n: 49, title: "د. يحيى الرخاوي", singer: "", note: "المتاح 14 دقيقة فقط (ختام الحلقة)", parts: [{ item: "20240126_20240126_0732", file: "شاهد على العصر ـ عمر بطيشة ـ د. يحيى الرخاوى.mp3", dur: 842 }] },
  { n: 50, title: "د. يوسف صلاح الدين قطب", singer: "", parts: [{ item: "842017_201704", file: "شاهد على العصر  (يوسف صلاح الدين قطب )  رئيس جامعة عين شمس الاسبق  ومدير مركز تطوير تدريس العلوم  8-4-2017.mp3", dur: 2647 }] },
];

export const SHAHED = createCollection({
  slug: "shahed",
  route: "/shahed",
  prefix: "shahed:",
  item: "01._20190731_20190731_1722",
  file: () => "",
  titleAr: "شاهد على العصر – عمر بطيشة",
  titleEn: "Shahed Ala El-Asr — Omar Betisha",
  subAr: "شهادات رموز السياسة والفكر والأدب والفن · البرنامج العام",
  subEn: "Witnesses of the era: politics, thought, letters and art",
  mark: "📻",
  sourceNameAr: "شاهد على العصر (عدة مجموعات)",
  storeKeys: ["smart-radio:shahed-progress:v1", "shahed-progress"],
  songs: SHAHED_SONGS,
  category: "culture",
  unit: "episode",
  search: true,
  related: { href: "/shahed-yt", labelAr: "📺 حلقات أطول وحلقات إضافية من يوتيوب الرسمي (8)", labelEn: "📺 Longer and extra episodes on official YouTube (8)" },
});

/**
 * «صلاح جاهين» — الرباعيات (إلقاءً، بصوته، وغناء سيد مكاوي «عجبي») and every radio program about him
 * found on the Internet Archive. Items mixing in other poets (جوابات حراجي القط، يا منة — الأبنودي) and
 * plain song uploads are left out; the duplicate rebroadcast of «ذكريات مع نجوم الأغاني» is kept once.
 */
export const JAHIN_SONGS: ColSong[] = [
  { n: 1, title: "الرباعيات (الجزء الأول والثاني)", singer: "الرباعيات", parts: [{ item: "moharram1965_gmail_20171205_0549", file: "رباعيات صلاح جاهين - الجزء  1.mp3", dur: 997, title: "الجزء الأول" }, { item: "moharram1965_gmail_20171205_0549", file: "رباعيات صلاح جاهين - الجزء  2.mp3", dur: 970, title: "الجزء الثاني" }] },
  { n: 2, title: "رباعيات صلاح جاهين بصوته", singer: "الرباعيات", parts: [{ item: "moharram1965_gmail_20171205_0549", file: "رباعيات صلاح جاهين بصوته  - الجزء الأول.mp3", dur: 170 }] },
  { n: 3, title: "مختارات من الرباعيات", singer: "الرباعيات", parts: [{ item: "moharram1965_gmail_20171205_0549", file: "رباعيات صلاح جاهين.mp3", dur: 271 }] },
  { n: 4, title: "مقتطفات من الرباعيات (ج2)", singer: "الرباعيات", parts: [{ item: "moharram1965_gmail_20171205_0549", file: "مقتطفات من رباعيات صلاح جاهين   ج2.mp3", dur: 292 }] },
  { n: 5, title: "عجبي – الرباعيات غناء سيد مكاوي", singer: "الرباعيات", parts: [{ item: "moharram1000_gmail_20170911_1132", file: "سيد مكاوي - عجبي - رباعيات صلاح جاهين.mp3", dur: 3543 }] },
  { n: 6, title: "لقاء خفيف الدم مع صلاح جاهين", singer: "برامج إذاعية", parts: [{ item: "SalahJahin", file: "1.mp3", dur: 281 }] },
  { n: 7, title: "ساعة زمان مع صلاح جاهين ويحيى حقي ونجيب محفوظ (تسجيلات من زمن فات – مشيرة كامل)", singer: "برامج إذاعية", parts: [{ item: "moharram1000_gmail_Live", file: "live.mp3", dur: 5215 }] },
  { n: 8, title: "ذكريات مع نجوم الأغاني: صلاح جاهين فيلسوف العامية (عمر بطيشة)", singer: "برامج إذاعية", parts: [{ item: "12-.4336", file: "ذكريات مع نجوم الأغانى (12) ـ عمر بطيشة ـ صلاح جاهين.. فيلسوف العامية.mp3", dur: 591 }] },
  { n: 9, title: "الراديو صديقي: حلقة خاصة عن صلاح جاهين", singer: "برامج إذاعية", parts: [{ item: "15-2024_202404", file: "الراديو صديقى ( حلقة خاصة عن الشاعر صلاح جاهين ) 15 أبريل 2024.mp3", dur: 2576 }] },
  { n: 10, title: "أحلى كلام: ذكرى صلاح جاهين (رشا أنور)", singer: "برامج إذاعية", parts: [{ item: "23122019_20191224_0422", file: "احلى كلام ( ذكرى صلاح جاهين ) 23-12-2019.mp3", dur: 1746 }] },
  { n: 11, title: "الرسم بالكلمات: حكايات حارتنا ورباعيات صلاح جاهين", singer: "برامج إذاعية", parts: [{ item: "2912020_20200130", file: "الرسم بالكلمات  ( حكايات حارتنا ) مع الفنان المصري محسن أبو العزم ورباعيات صلاح جاهين تقديم جيهان الريدى    29-1-2020.mp3", dur: 1154 }] },
  { n: 12, title: "موجة نغم: سعاد حسني وصلاح جاهين", singer: "برامج إذاعية", parts: [{ item: "3-2024_20240713", file: "موجة نغم ( سعاد حسنى & صلاح جاهين )  3 يوليو 2024.mp3", dur: 2636 }] },
  { n: 13, title: "موجة نغم: ذكرى سيد مكاوي وصلاح جاهين (رشا أنور)", singer: "برامج إذاعية", parts: [{ item: "20260427_20260427_1722", file: "موجة نغـم ـ ذكري.. سيد مكاوي ـ صلاح جاهين 🎧 إعداد وتقديم ـ الإعلامية القديرة ـ رشا أنـــــــور.mp3", dur: 2652 }] },
];

export const JAHIN = createCollection({
  slug: "jahin",
  route: "/jahin",
  prefix: "jahin:",
  item: "moharram1965_gmail_20171205_0549",
  file: () => "",
  titleAr: "صلاح جاهين – الرباعيات والبرامج الإذاعية",
  titleEn: "Salah Jahin — Rubaiyat & radio",
  subAr: "عجبي! · فيلسوف العامية",
  subEn: "The Rubaiyat and radio programs",
  mark: "✍️",
  sourceNameAr: "صلاح جاهين (عدة مجموعات)",
  storeKeys: ["smart-radio:jahin-progress:v1", "jahin-progress"],
  songs: JAHIN_SONGS,
  singers: ["الرباعيات", "برامج إذاعية"],
  category: "culture",
  unit: "episode",
});

/**
 * «تسجيلات من زمن فات» — إعداد وتقديم مشيرة كامل، البرنامج العام. 97 archive items (many re-uploads and
 * batches) reduced to 63 unique episodes by duration; each titled from its item description (the programs
 * and guests it contains), dated from the upload identifier when it carries one, oldest first.
 */
export const TASGEELAT_SONGS: ColSong[] = [
  { n: 1, title: "حديث الذكريات: د. مصطفى محمود (وجدي الحكيم)", singer: "", note: "حلقة 04/01/2008", parts: [{ item: "Tasgeelat_01_04_2008", file: "Tasgeelat_01_04_2009_vbr.mp3", dur: 3610 }] },
  { n: 2, title: "الظاهر بيبرس – الجزء الأول (بيرم التونسي)", singer: "", note: "حلقة 26/08/2008", parts: [{ item: "TasgeelatMenZamanFat08262008", file: "TasgeelatMenZamanFat_08_26_2008.mp3", dur: 4291 }] },
  { n: 3, title: "الظاهر بيبرس – الجزء الثاني (بيرم التونسي)", singer: "", note: "حلقة 02/11/2008", parts: [{ item: "Tasgeelat11022008", file: "Tasgeelat_11_02_2008.mp3", dur: 4890 }] },
  { n: 4, title: "سيرة بني هلال (الأبنودي وسيد الضوي) · منتهى الصراحة", singer: "", note: "حلقة 16/11/2008", parts: [{ item: "TasgeelatMenZamanFaat_11_16_2008", file: "Tasgeelat_11_16_2008_vbr.mp3", dur: 4623 }] },
  { n: 5, title: "سهرة مع فيروز والرحبانية (1957) · أول مرة: عمر خورشيد", singer: "", note: "حلقة 14/12/2008", parts: [{ item: "TasgeelatMenZamanFaat_12_14_2008", file: "Tasgeelat_12_14_2008_vbr.mp3", dur: 4737 }] },
  { n: 6, title: "المؤرخ الموسيقي محمود كامل", singer: "", note: "حلقة 21/12/2008", parts: [{ item: "TasgeelatMenZamanFat_12_21_2008", file: "Tasgeelat_12_21_2008.mp3", dur: 4547 }] },
  { n: 7, title: "مهرجان النجوم: شادية", singer: "", note: "حلقة 08/02/2009", parts: [{ item: "TasgeelatMenZamanFat_Feb_08_2009", file: "TasgeelatMenZamanFat_Feb_08_2009_vbr.mp3", dur: 3736 }] },
  { n: 8, title: "إني أعترف: قصة حياة علوية جميل", singer: "", note: "حلقة 22/02/2009", parts: [{ item: "TasgeelatMenZamanFat_Feb_22_2009", file: "TasgeelatMenZamanFat_Feb_22_2009_vbr.mp3", dur: 3660 }] },
  { n: 9, title: "إني أعترف: قصة حياة ماري منيب", singer: "", note: "حلقة 01/03/2009", parts: [{ item: "Tasgeelat_Mar_01_2009", file: "Tasgeelat_Mar_01_2009_vbr.mp3", dur: 3538 }] },
  { n: 10, title: "هؤلاء والقمر: محمود حسن إسماعيل وفؤاد المهندس", singer: "", note: "حلقة 08/03/2009", parts: [{ item: "TasgeelatMar082009", file: "Tasgeelat_Mar_08_2009.mp3", dur: 3603 }] },
  { n: 11, title: "حياتي: قصة حياة محمد عبد الوهاب (الحلقات الأخيرة)", singer: "", note: "حلقة 15/03/2009", parts: [{ item: "Tasgeelat_Mar_15_2009", file: "Tasgeelat_Mar_15_2009_vbr.mp3", dur: 3640 }] },
  { n: 12, title: "عبد الحليم حافظ: آخر لقاء مع آيات الحمصاني", singer: "", note: "حلقة 29/03/2009", parts: [{ item: "TasgeelatMar292009", file: "Tasgeelat_Mar_29_2009.mp3", dur: 3583 }] },
  { n: 13, title: "فنجان شاي: رمزي يسى · ظرفاء من مصر", singer: "", note: "حلقة 19/04/2009", parts: [{ item: "Tasgeelat_Apr_19_2009", file: "Tasgeelat_Apr_19_2009_vbr.mp3", dur: 4172 }] },
  { n: 14, title: "كاريكاتور: صلاح جاهين وكمال الطويل وسعاد حسني", singer: "", note: "حلقة 26/04/2009", parts: [{ item: "Tasgeelat_Apr_26_2009", file: "Tasgeelat_Apr_26_2009_vbr.mp3", dur: 5197 }] },
  { n: 15, title: "صباح الخير · حديث الذكريات: شكري سرحان · افتح يا سمسم", singer: "", note: "حلقة 07/06/2009", parts: [{ item: "Tasgeelat_Jun_07_2009", file: "Tasgeelat_Jun_07_2009.mp3", dur: 4948 }] },
  { n: 16, title: "فنجان شاي: أكمل الدين إحسان أوغلو · كان زمان", singer: "", note: "حلقة 14/06/2009", parts: [{ item: "Tasgeelat_Jun_14_2009", file: "Tasgeelat_Jun_14_2009.mp3", dur: 5042 }] },
  { n: 17, title: "المطربة رجاء عبده: لقاء الأجيال وساعة زمان", singer: "", note: "حلقة 05/07/2009", parts: [{ item: "Tasgeelat_Jul_05_2009", file: "Tasgeelat_Jul_05_2009.mp3", dur: 5023 }] },
  { n: 18, title: "مطبات في الهوا: المليجي وعباس فارس وكاريمان", singer: "", note: "حلقة 12/07/2009", parts: [{ item: "Tasgeelat_Jul_12_2009", file: "Tasgeelat_Jul_12_2009.mp3", dur: 5036 }] },
  { n: 19, title: "مسرح الفكاهة · أيام زمان: عباس فارس والمولد", singer: "", note: "حلقة 20/09/2009", parts: [{ item: "Tasgeelat_Sep_20_2009", file: "Tasgeelat_Sep_20_2009_vbr.mp3", dur: 5172 }] },
  { n: 20, title: "وجدي الحكيم مع بليغ حمدي · ساعة زمان: هدى سلطان", singer: "", note: "حلقة 27/09/2009", parts: [{ item: "Tasgeelat_Sep_27_2009", file: "Tasgeelat_Sep_27_2009.mp3", dur: 5488 }] },
  { n: 21, title: "رياض السنباطي: من بين السطور ولقاء الأجيال", singer: "", note: "حلقة 11/10/2009", parts: [{ item: "tasgeelat_Oct_11_2009_201709", file: "tasgeelat_Oct_11_2009.mp3", dur: 5284 }] },
  { n: 22, title: "ساعة زمان: الصحفي موسى صبري", singer: "", note: "حلقة 22/11/2009", parts: [{ item: "Tasgeelat_Nov_22_2009", file: "Tasgeelat_Nov_22_2009_vbr.mp3", dur: 5452 }] },
  { n: 23, title: "هؤلاء والقمر: أحمد رجب · مهرجان النجوم: صباح · ماري منيب", singer: "", note: "حلقة 06/12/2009", parts: [{ item: "TasgeelatDec062009", file: "Tasgeelat_Dec_06_2009.mp3", dur: 5351 }] },
  { n: 24, title: "العالم بين يديك: صلاح السقا · مطبات في الهوا", singer: "", note: "حلقة 03/10/2010", parts: [{ item: "Tasgeelat_Oct_03_2010", file: "Tasgeelat_Oct_03_2010.mp3", dur: 5387 }] },
  { n: 25, title: "هكذا نحيا: يوميات أمشير (أحمد شكري ومدبولي)", singer: "", note: "حلقة 17/10/2010", parts: [{ item: "Tasgeelat_Oct_17_2010", file: "Tasgeelat_Oct_17_2010.mp3", dur: 5418 }] },
  { n: 26, title: "أيام مع الميكروفون: طاهر أبو فاشا · منتهى الصراحة: فايزة أحمد", singer: "", note: "حلقة 24/10/2010", parts: [{ item: "TasgeelatOct242010", file: "Tasgeelat_Oct_24_2010.mp3", dur: 5421 }] },
  { n: 27, title: "إلى بيت الله: الشيخ عطية صقر · د. مصطفى محمود", singer: "", note: "حلقة 31/10/2010", parts: [{ item: "TasgeelatOct312010", file: "Tasgeelat_Oct_31_2010.mp3", dur: 5378 }] },
  { n: 28, title: "شاهد على العصر: عبد الرحمن الشرقاوي · 4 شارع الشريفين", singer: "", note: "حلقة 07/11/2010", parts: [{ item: "Tasgeelat_Nov_07_2010", file: "Tasgeelat_Nov_07_2010.mp3", dur: 5297 }] },
  { n: 29, title: "ساعة زمان: سعد الدين وهبة", singer: "", note: "حلقة 21/11/2010", parts: [{ item: "Tasgeelat_Nov_21_2010", file: "Tasgeelat_Nov_21_2010.mp3", dur: 4184 }] },
  { n: 30, title: "ساعة زمان: ليلى مراد", singer: "", note: "حلقة 28/11/2010", parts: [{ item: "Tasgeelat_Nov_28_2010", file: "Tasgeelat_Nov_28_2010.mp3", dur: 5433 }] },
  { n: 31, title: "فنجان شاي: زكي طليمات · جرب حظك: بديع خيري ولبنى عبد العزيز", singer: "", note: "حلقة 23/01/2011", parts: [{ item: "TasgeelatJan232011", file: "Tasgeelat_Jan_23_2011.mp3", dur: 4914 }] },
  { n: 32, title: "أدعية بأصوات عبد الحليم محمود ومصطفى محمود ويوسف السباعي", singer: "", note: "حلقة 13/02/2011", parts: [{ item: "Tasgeelat_Feb_13_2011", file: "Tasgeelat_Feb_13_2011.mp3", dur: 5343 }] },
  { n: 33, title: "مصر كل شيء (الحلقة السادسة)", singer: "", note: "حلقة 03/04/2011", parts: [{ item: "Tasgeelat_Apr_03_2011", file: "Tasgeelat_Apr_03_2011.mp3", dur: 5410 }] },
  { n: 34, title: "مصر كل شيء · حلقات أخرى", singer: "", note: "حلقة 10/04/2011", parts: [{ item: "Tasgeelat_Apr_10_2011", file: "Tasgeelat_Apr_10_2011.mp3", dur: 4588 }] },
  { n: 35, title: "مصر كل شيء (الحلقة الثامنة)", singer: "", note: "حلقة 17/04/2011", parts: [{ item: "Tasgeelat_Apr_17_2011", file: "Tasgeelat_Apr_17_2011.mp3", dur: 4251 }] },
  { n: 36, title: "مصر كل شيء (الحلقة التاسعة)", singer: "", note: "حلقة 24/04/2011", parts: [{ item: "Tasgeelat_Apr_24_2011", file: "Tasgeelat_Apr_24_2011.mp3", dur: 4013 }] },
  { n: 37, title: "مصر كل شيء (بخيت بيومي وبليغ حمدي ومحمد رشدي)", singer: "", note: "حلقة 01/05/2011", parts: [{ item: "Tasgeelat_May_01_2011", file: "Tasgeelat_May_01_2011.mp3", dur: 3285 }] },
  { n: 38, title: "حديث الذكريات: أحمد مظهر", singer: "", note: "حلقة 08/05/2011", parts: [{ item: "Tasgeelat_May_08_2011", file: "Tasgeelat_May_08_2011.mp3", dur: 3050 }] },
  { n: 39, title: "ساعة زمان: نزار قباني", singer: "", note: "حلقة 15/05/2011", parts: [{ item: "Tasgeelat_May_15_2011", file: "Tasgeelat_May_15_2011.mp3", dur: 2352 }] },
  { n: 40, title: "البدوي غالية (محمد الموجي)", singer: "", note: "حلقة 22/05/2011", parts: [{ item: "Tasgeelat_May_22_2011", file: "Tasgeelat_May_22_2011.mp3", dur: 1975 }] },
  { n: 41, title: "منتهى الصراحة: خيري شلبي (وجدي الحكيم)", singer: "", note: "حلقة 25/09/2011", parts: [{ item: "TasgeelatSep252011", file: "Tasgeelat_Sep_25_2011.mp3", dur: 4552 }] },
  { n: 42, title: "شاهد على العصر: أحمد بهجت · اضحك مع الناس", singer: "", note: "حلقة 25/12/2011", parts: [{ item: "Tasgeelat_Dec_25_2011", file: "Tasgeelat_Dec_25_2011.mp3", dur: 4138 }] },
  { n: 43, title: "فريد الأطرش: نجوم الغناء ونصف ساعة مع", singer: "", note: "حلقة 01/01/2012", parts: [{ item: "tasgeelat_Jan_01_2012", file: "tasgeelat_Jan_01_2012.mp3", dur: 4439 }] },
  { n: 44, title: "جرب حظك: صلاح جاهين", singer: "", note: "حلقة 19/08/2012", parts: [{ item: "Tasgeelat_Aug_19_2012", file: "Tasgeelat_Aug_19_2012.mp3", dur: 3437 }] },
  { n: 45, title: "النادي الثقافي: عبد الفتاح مصطفى · جرب حظك: أحمد رامي", singer: "", note: "حلقة 02/09/2012", parts: [{ item: "Tasgeelat_Sep_02_2012", file: "Tasgeelat_Sep_02_2012.mp3", dur: 1634 }] },
  { n: 46, title: "4 شارع الشريفين: مشكلة ميراث", singer: "", note: "حلقة 30/09/2012", parts: [{ item: "Tasgeelat_Sep_30_2012", file: "Tasgeelat_Sep_30_2012.mp3", dur: 3291 }] },
  { n: 47, title: "أم كلثوم في اليوبيل الفضي للإذاعة · الشجاعي · شهريار", singer: "", note: "حلقة 01/06/2021", parts: [{ item: "1-6-2021_202106", file: "تسجيلات من زمن فات 1-6-2021.mp3", dur: 3347 }] },
  { n: 48, title: "يوميات أمشير · الميكروفون مع أحمد رامي", singer: "", note: "حلقة 03/06/2021", parts: [{ item: "3-6-2021_20210618", file: "تسجيلات من زمن فات ( يوميات امشير ) 3-6-2021.mp3", dur: 3469 }] },
  { n: 49, title: "قصة حياة بديع خيري", singer: "", note: "حلقة 05/06/2021", parts: [{ item: "5-6-2021_20210622", file: "تسجيلات من زمن فات ( قصة حياة بديع خيرى ) 5-6-2021.mp3", dur: 3630 }] },
  { n: 50, title: "ليالي الشرق: أمينة السعيد ومحمود المليجي", singer: "", note: "حلقة 06/06/2021", parts: [{ item: "6-6-2021_20210622_2127", file: "تسجيلات من زمن فات ( الصحفية امينة السعيد & محمود المليجى )  6-6-2021.mp3", dur: 3620 }] },
  { n: 51, title: "إسماعيل ياسين في إذاعة الشرق الأوسط", singer: "", note: "حلقة 02/07/2021", parts: [{ item: "2-7-2021_20210723", file: "تسجيلات من زمن فات ( اسماعيل ياسين فى اذاعة الشرق الاوسط ) 2-7-2021.mp3", dur: 3406 }] },
  { n: 52, title: "قصة حياتي: عبد الحليم حافظ · أم كلثوم في ليبيا", singer: "", note: "حلقة 04/07/2021", parts: [{ item: "4-7-2021", file: "تسجيلات من زمن فات ( قصة حياتى عبد الحليم حافظ للمخرج محمد علوان & كوكب الشرق ام كلثوم من باريس ) 4-7-2021.mp3", dur: 3392 }] },
  { n: 53, title: "أوبريت الشاطر حسن (بديع خيري وداود حسني)", singer: "", note: "تسجيلات من زمن فات", parts: [{ item: "TasgeelatMenZamanFat_201709", file: "TasgeelatMenZamanFat.mp3", dur: 5593 }] },
  { n: 54, title: "ساعة زمان مع صلاح جاهين ويحيى حقي ونجيب محفوظ", singer: "", note: "تسجيلات من زمن فات", parts: [{ item: "moharram1000_gmail_Live", file: "live.mp3", dur: 5215 }] },
  { n: 55, title: "جرب حظك: أمينة رزق · حكايات زمان: زاوية الطفيليين", singer: "", note: "تسجيلات من زمن فات", parts: [{ item: "TasgeelatMenZamanFat_20170912", file: "TasgeelatMinZamanFaat.mp3", dur: 5232 }] },
  { n: 56, title: "اللؤلؤة المسحورة · تحية كاريوكا مع سامية صادق", singer: "", note: "تسجيلات من زمن فات", parts: [{ item: "TasgeelatMenZamanFaat0810", file: "TasgeelatMenZamanFaat0810.mp3", dur: 4778 }] },
  { n: 57, title: "قصة حياة محمود المليجي · محمود السعدني · الطفلة فيروز", singer: "", note: "تسجيلات من زمن فات", parts: [{ item: "TasgeelatMenZamanFat_20170912_0355", file: "TasgeelatMenZamanFat.mp3", dur: 4972 }] },
  { n: 58, title: "ذكرى الموسيقار محمد الموجي", singer: "", note: "تسجيلات من زمن فات", parts: [{ item: "20210618_20210618_0506", file: "تسجيلات من زمن فات ( ذكرى الموسيقار محمد الموجى ) 2-6-2021.mp3", dur: 3557 }] },
  { n: 59, title: "منتهى الصراحة: حسن الإمام ومدبولي ومحمد عوض", singer: "", note: "تسجيلات من زمن فات", parts: [{ item: "OldRecords_Radio_Cairo", file: "TasgeelatMenZamanFat_vbr.mp3", dur: 5050 }] },
  { n: 60, title: "أم كلثوم كما عرفتها: رامي ومصطفى إسماعيل وفاتن حمامة", singer: "", note: "تسجيلات من زمن فات", parts: [{ item: "TasgeelatMnZamanFaat1019", file: "Tasgeelat10192008_vbr.mp3", dur: 2319 }] },
  { n: 61, title: "ليلة سهر: عمار الشريعي وشريهان وحسين كمال", singer: "", note: "تسجيلات من زمن فات", parts: [{ item: "TasgeelatMnZamanFaat0817", file: "Tasgeelat_08_17_08_vbr.mp3", dur: 4541 }] },
  { n: 62, title: "مشوار حياتي: يوسف إدريس (الجزء الثاني) · مطبات في الهوا", singer: "", note: "تسجيلات من زمن فات", parts: [{ item: "TasgeelatMnZamanFaat", file: "TasgeelatMenZamnFat_vbr.mp3", dur: 4962 }] },
  { n: 63, title: "وجدي الحكيم مع بليغ حمدي · ما يطلبه المستمعون: فيروز", singer: "", note: "تسجيلات من زمن فات", parts: [{ item: "TasgeelatMnZamanFaat0910", file: "Tasgeelat_08_24_2008_vbr.mp3", dur: 4684 }] },
];

export const TASGEELAT = createCollection({
  slug: "tasgeelat",
  route: "/tasgeelat",
  prefix: "tasgeelat:",
  item: "OldRecords_Radio_Cairo",
  file: () => "",
  titleAr: "تسجيلات من زمن فات – مشيرة كامل",
  titleEn: "Tasgeelat Men Zaman Fat — Mushira Kamel",
  subAr: "كنوز مكتبة الإذاعة: لقاءات ومسلسلات وبرامج غنائية نادرة · البرنامج العام",
  subEn: "Rare treasures from the Radio Cairo library",
  mark: "📼",
  sourceNameAr: "تسجيلات من زمن فات (عدة مجموعات)",
  storeKeys: ["smart-radio:tasgeelat-progress:v1", "tasgeelat-progress"],
  songs: TASGEELAT_SONGS,
  category: "culture",
  unit: "episode",
  search: true,
  related: { href: "/ghinaa", labelAr: "🎶 البرامج الغنائية الإذاعية: 90 برنامجًا وصورة وأوبريت (صوت)", labelEn: "🎶 Radio song programmes (audio)" },
});

/**
 * «الشاعر عبد الفتاح مصطفى» — programs about him (interviews, tributes) and the radio works he wrote:
 * religious serials and dramas, operettas / musical pictures, and «الأغاني للأصفهاني» (149 episodes).
 * Plain song uploads and general magazines that only mention him are left out; for each work the longest
 * copy on the Internet Archive is kept.
 */
export const FATTAH_SONGS: ColSong[] = [
  { n: 1, title: "زيارة إلى مكتبة فلان: الشاعر عبد الفتاح مصطفى", singer: "لقاءات وبرامج عنه", note: "تقديم نادية صالح", parts: [{ item: "13-4-2020", file: "زيارة الى مكتبة فلان (  الشاعر عبد الفتاح مصطفى ) 13-4-2020.mp3", dur: 2656 }] },
  { n: 2, title: "كلام في الفن عن الشاعر عبد الفتاح مصطفى", singer: "لقاءات وبرامج عنه", note: "نوجي أباظة مع الأديب إبراهيم خليل إبراهيم", parts: [{ item: "1372016_201607", file: "كلام فى الفن عن الشاعر عبد الفتاح مصطفى مع الاديب ابراهيم خليل ابراهيم  13-7-2016.mp3", dur: 3265 }] },
  { n: 3, title: "ليلة طرب: الشاعر عبد الفتاح مصطفى", singer: "لقاءات وبرامج عنه", note: "تقديم فاطمة عمر", parts: [{ item: "30-2023_20230209_1323", file: "ليلة طرب ( الشاعر عبد الفتاح مصطفى ) 30يوليو 2023.mp3", dur: 2521 }] },
  { n: 4, title: "كانت لنا أيام (11): عبد الفتاح مصطفى", singer: "لقاءات وبرامج عنه", note: "عمر بطيشة", parts: [{ item: "11-2023_20230402", file: "مع نجوم الإعلام.. كانت لنا أيام (11) ـ عمر بطيشة ـ (عبد الفتاح مصطفى) ـ رمضان 2023.mp3", dur: 694 }] },
  { n: 5, title: "النادي الثقافي: حلقة عن الشاعر عبد الفتاح مصطفى", singer: "لقاءات وبرامج عنه", note: "فاروق شوشة · ضمن تسجيلات من زمن فات", parts: [{ item: "Tasgeelat_Sep_02_2012", file: "Tasgeelat_Sep_02_2012.mp3", dur: 1634 }] },
  { n: 6, title: "أحلى الأشعار: كنوز الغيب", singer: "لقاءات وبرامج عنه", note: "من شعره الصوفي", parts: [{ item: "1412020_20200130", file: "احلى الاشعار ( كنوز الغيب للشاعر عبد الفتاح مصطفى ) 14-1-2020.mp3", dur: 287 }] },
  { n: 7, title: "قطرات الندى: كنوز الغيب", singer: "لقاءات وبرامج عنه", note: "تقديم عزت سعد الدين", parts: [{ item: "31-2022_202209", file: "قطرات الندى ( كنوز الغيب ) 31 اغسطس 2022.mp3", dur: 301 }] },
  { n: 8, title: "للبيت رب يحميه", singer: "مسلسلات وبرامج دينية", note: "مسلسل إذاعي · ألحان وغناء سيد مكاوي · 7 حلقات", parts: [{ item: "42282018", file: "1 -  للبيت رب يحميه  19-8-2018.mp3", dur: 830, title: "الحلقة 1" }, { item: "42282018", file: "2 - للبيت رب يحميه   20-8-2018.mp3", dur: 894, title: "الحلقة 2" }, { item: "42282018", file: "3 - للبيت رب يحميه  21-8-2018.mp3", dur: 883, title: "الحلقة 3" }, { item: "42282018", file: "4 - للبيت رب يحميه  22-8-2018.mp3", dur: 898, title: "الحلقة 4" }, { item: "42282018", file: "5 - للبيت رب يحميه 23-8-2018.mp3", dur: 854, title: "الحلقة 5" }, { item: "42282018", file: "6 - للبيت رب يحميه 24-8-2018.mp3", dur: 884, title: "الحلقة 6" }, { item: "42282018", file: "7 - للبيت رب يحميه 25-8-2018.mp3", dur: 894, title: "الحلقة 7" }] },
  { n: 9, title: "ولد الهدى", singer: "مسلسلات وبرامج دينية", note: "ألحان وغناء سيد مكاوي · إخراج أنور عبد العزيز", parts: [{ item: "Rawae_Jan_22_2013", file: "Rawae_Jan_22_2013.mp3", dur: 4531 }] },
  { n: 10, title: "السيد البدوي العارف بالله", singer: "مسلسلات وبرامج دينية", note: "مسلسل إذاعي (النسخة المجمعة) · إخراج محمود يوسف", parts: [{ item: "20241204_20241204_0716", file: "النسخة المجمعة من المسلسل الإذاعى السيد البدوى العارف بالله تأليف عبد الفتاح مصطفى إخراج محمود يوسف.MP3", dur: 3581 }] },
  { n: 11, title: "أبو الحسن الشاذلي", singer: "مسلسلات وبرامج دينية", note: "غناء إسماعيل شبانة · إخراج علي محمود", parts: [{ item: "922018_20180321", file: "ابو الحسن الشاذلى  9-2-2018.mp3", dur: 3596 }] },
  { n: 12, title: "الإسراء والمعراج", singer: "مسلسلات وبرامج دينية", note: "برنامج خاص · إخراج عادل جلال", parts: [{ item: "20260518_20260518_1928", file: "البرنامج الخاص الإسراء والمعراج كتب البرنامج عبد الفتاح مصطفى و أخرجه عادل جلال.MP3", dur: 3249 }] },
  { n: 13, title: "فقهاء الإسلام: العز بن عبد السلام", singer: "مسلسلات وبرامج دينية", note: "برنامج درامي · إخراج زكريا شمس الدين", parts: [{ item: "20251021_20251021_1556", file: "حلقة من البرنامج الدرامى فقهاء الإسلام العز بن عبد السلام كتبه عبد الفتاح مصطفى إخراج زكريا شمس الدين.MP3", dur: 3414 }] },
  { n: 14, title: "أكرم الذكريات", singer: "مسلسلات وبرامج دينية", note: "سميحة أيوب وأحمد مرعي · إخراج محمد المساح", parts: [{ item: "AkramAlzekrayat_12_07_2008", file: "AkramAlzekrayat_12_07_2208.mp3", dur: 3575 }] },
  { n: 15, title: "عقدة شحاتة", singer: "مسلسلات وبرامج دينية", note: "تمثيلية إذاعية · إخراج يوسف حجازي", parts: [{ item: "12012020_20200129", file: "روائع التمثليات الاذاعية ( عقدة شحاتة ج1 ) 20-1-2020.mp3", dur: 3652, title: "الحلقة 1" }, { item: "12012020_20200129", file: "روائع التمثليات الاذاعية ( عقدة شحاتة ج2 ) 21-1-2020.mp3", dur: 3508, title: "الحلقة 2" }] },
  { n: 16, title: "الفاروق عمر", singer: "مسلسلات وبرامج دينية", note: "برنامج غنائي · ياسمين الخيام ومدحت صالح", parts: [{ item: "20161026_201610", file: "الفاروق عمر - برنامج غنائى.mp3", dur: 1087 }] },
  { n: 17, title: "عوف الأصيل", singer: "أوبريتات وصور غنائية", note: "ألحان أحمد صدقي · كارم محمود وعباس البليدي", parts: [{ item: "1950_19501112_202411", file: "أوبريت عوف الاصيل.mp3", dur: 1658 }] },
  { n: 18, title: "قسم (السلطانية)", singer: "أوبريتات وصور غنائية", note: "ألحان وغناء محمود الشريف · إخراج بابا شارو", parts: [{ item: "20240825_20240825_1916", file: "البرنامج الغنائى قسم  (السلطانية ) - موقع راديو زمان.mp3", dur: 1762 }] },
  { n: 19, title: "لولي الندى", singer: "أوبريتات وصور غنائية", note: "ألحان محمود الشريف · فايدة كامل وكارم محمود", parts: [{ item: "LolyElNada", file: "Loly_El_Nada.mp3", dur: 1730 }] },
  { n: 20, title: "الصديق", singer: "أوبريتات وصور غنائية", note: "ألحان محمد فوزي · محمد فوزي وسعاد محمد ومحمد قنديل", parts: [{ item: "Sedeek_Jul_14_2010", file: "Sedeek_Jul_14_2010.mp3", dur: 1422 }] },
  { n: 21, title: "يا صوت بلدنا", singer: "أوبريتات وصور غنائية", note: "ألحان محمد الموجي · العيد الثلاثون للإذاعة 1964", parts: [{ item: "YASAWOUT-BALADNA-TESSGILETTE-ZEMENE", file: "ياصوت بلدنا.mp3", dur: 732 }] },
  { n: 22, title: "العروس والملاح", singer: "أوبريتات وصور غنائية", note: "ضمن «ذكريات إذاعية» لسوسن سعيد (مع مواد أخرى)", parts: [{ item: "ZekrayatEzaeeya", file: "zekrayatezaaeya.mp3", dur: 3244 }] },
  { n: 23, title: "الموكب", singer: "أوبريتات وصور غنائية", note: "ضمن «ذكريات إذاعية» لسوسن سعيد (مع مواد أخرى)", parts: [{ item: "Zekrayat_Mar_04_2009", file: "Zekrayat_Mar_04_2009.mp3", dur: 2496 }] },
  { n: 24, title: "المهلبية", singer: "أوبريتات وصور غنائية", note: "ضمن «ذكريات إذاعية» لسوسن سعيد (مع مواد أخرى)", parts: [{ item: "ZekrayatEzaeyya_12_17_2008", file: "Zekrayat_12_17_2008.mp3", dur: 2568 }] },
  { n: 25, title: "حورية", singer: "أوبريتات وصور غنائية", note: "ضمن «ذكريات إذاعية» لسوسن سعيد (مع مواد أخرى)", parts: [{ item: "Zekrayat_Mar_18_2009", file: "Zekrayat_Mar_18_2009.mp3", dur: 2562 }] },
  { n: 26, title: "الأغاني للأصفهاني (149 حلقة)", singer: "الأغاني للأصفهاني", note: "تأليف عبد الفتاح مصطفى · تقديم البارودي · إخراج بابا شارو", parts: [{ item: "AlAghani_20221021", file: "الأغاني للأصفهاني-001.mp3", dur: 819, title: "الحلقة 1" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-002.mp3", dur: 867, title: "الحلقة 2" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-003.mp3", dur: 733, title: "الحلقة 3" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-004.mp3", dur: 811, title: "الحلقة 4" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-005.mp3", dur: 914, title: "الحلقة 5" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-006.mp3", dur: 852, title: "الحلقة 6" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-007.mp3", dur: 919, title: "الحلقة 7" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-008.mp3", dur: 813, title: "الحلقة 8" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-009.mp3", dur: 781, title: "الحلقة 9" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-010.mp3", dur: 903, title: "الحلقة 10" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-011.mp3", dur: 710, title: "الحلقة 11" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-012.mp3", dur: 926, title: "الحلقة 12" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-013.mp3", dur: 922, title: "الحلقة 13" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-014.mp3", dur: 916, title: "الحلقة 14" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-015.mp3", dur: 851, title: "الحلقة 15" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-016.mp3", dur: 741, title: "الحلقة 16" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-017.mp3", dur: 787, title: "الحلقة 17" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-018.mp3", dur: 764, title: "الحلقة 18" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-019.mp3", dur: 888, title: "الحلقة 19" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-020.mp3", dur: 871, title: "الحلقة 20" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-021.mp3", dur: 897, title: "الحلقة 21" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-022.mp3", dur: 782, title: "الحلقة 22" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-023.mp3", dur: 878, title: "الحلقة 23" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-024.mp3", dur: 882, title: "الحلقة 24" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-025.mp3", dur: 869, title: "الحلقة 25" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-026.mp3", dur: 904, title: "الحلقة 26" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-027.mp3", dur: 866, title: "الحلقة 27" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-028.mp3", dur: 881, title: "الحلقة 28" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-029.mp3", dur: 860, title: "الحلقة 29" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-030.mp3", dur: 887, title: "الحلقة 30" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-031.mp3", dur: 898, title: "الحلقة 31" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-032.mp3", dur: 814, title: "الحلقة 32" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-033.mp3", dur: 907, title: "الحلقة 33" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-034.mp3", dur: 912, title: "الحلقة 34" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-035.mp3", dur: 849, title: "الحلقة 35" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-036.mp3", dur: 871, title: "الحلقة 36" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-037.mp3", dur: 867, title: "الحلقة 37" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-038.mp3", dur: 900, title: "الحلقة 38" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-039.mp3", dur: 902, title: "الحلقة 39" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-040.mp3", dur: 900, title: "الحلقة 40" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-041.mp3", dur: 897, title: "الحلقة 41" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-042.mp3", dur: 883, title: "الحلقة 42" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-043.mp3", dur: 855, title: "الحلقة 43" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-044.mp3", dur: 858, title: "الحلقة 44" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-045.mp3", dur: 841, title: "الحلقة 45" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-046.mp3", dur: 846, title: "الحلقة 46" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-047.mp3", dur: 892, title: "الحلقة 47" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-048.mp3", dur: 895, title: "الحلقة 48" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-049.mp3", dur: 912, title: "الحلقة 49" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-050.mp3", dur: 877, title: "الحلقة 50" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-051.mp3", dur: 886, title: "الحلقة 51" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-052.mp3", dur: 880, title: "الحلقة 52" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-053.mp3", dur: 837, title: "الحلقة 53" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-054.mp3", dur: 882, title: "الحلقة 54" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-056.mp3", dur: 871, title: "الحلقة 56" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-057.mp3", dur: 775, title: "الحلقة 57" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-058.mp3", dur: 895, title: "الحلقة 58" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-059.mp3", dur: 929, title: "الحلقة 59" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-060.mp3", dur: 894, title: "الحلقة 60" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-061.mp3", dur: 900, title: "الحلقة 61" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-062.mp3", dur: 883, title: "الحلقة 62" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-063.mp3", dur: 863, title: "الحلقة 63" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-064.mp3", dur: 881, title: "الحلقة 64" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-065.mp3", dur: 885, title: "الحلقة 65" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-066.mp3", dur: 897, title: "الحلقة 66" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-067.mp3", dur: 876, title: "الحلقة 67" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-068.mp3", dur: 853, title: "الحلقة 68" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-069.mp3", dur: 883, title: "الحلقة 69" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-070.mp3", dur: 868, title: "الحلقة 70" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-071.mp3", dur: 889, title: "الحلقة 71" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-072.mp3", dur: 883, title: "الحلقة 72" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-073.mp3", dur: 899, title: "الحلقة 73" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-074.mp3", dur: 884, title: "الحلقة 74" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-075.mp3", dur: 899, title: "الحلقة 75" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-076.mp3", dur: 894, title: "الحلقة 76" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-077.mp3", dur: 863, title: "الحلقة 77" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-078.mp3", dur: 874, title: "الحلقة 78" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-079.mp3", dur: 898, title: "الحلقة 79" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-080.mp3", dur: 893, title: "الحلقة 80" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-081.mp3", dur: 884, title: "الحلقة 81" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-082.mp3", dur: 852, title: "الحلقة 82" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-083.mp3", dur: 834, title: "الحلقة 83" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-084.mp3", dur: 888, title: "الحلقة 84" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-085.mp3", dur: 886, title: "الحلقة 85" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-086.mp3", dur: 860, title: "الحلقة 86" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-087.mp3", dur: 890, title: "الحلقة 87" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-088.mp3", dur: 895, title: "الحلقة 88" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-089.mp3", dur: 888, title: "الحلقة 89" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-090.mp3", dur: 893, title: "الحلقة 90" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-091.mp3", dur: 849, title: "الحلقة 91" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-092.mp3", dur: 896, title: "الحلقة 92" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-093.mp3", dur: 887, title: "الحلقة 93" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-094.mp3", dur: 890, title: "الحلقة 94" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-095.mp3", dur: 846, title: "الحلقة 95" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-096.mp3", dur: 867, title: "الحلقة 96" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-097.mp3", dur: 947, title: "الحلقة 97" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-098.mp3", dur: 847, title: "الحلقة 98" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-099.mp3", dur: 873, title: "الحلقة 99" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-100.mp3", dur: 905, title: "الحلقة 100" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-101.mp3", dur: 938, title: "الحلقة 101" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-102.mp3", dur: 954, title: "الحلقة 102" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-103.mp3", dur: 920, title: "الحلقة 103" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-104.mp3", dur: 876, title: "الحلقة 104" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-105.mp3", dur: 830, title: "الحلقة 105" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-106.mp3", dur: 890, title: "الحلقة 106" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-107.mp3", dur: 885, title: "الحلقة 107" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-108.mp3", dur: 953, title: "الحلقة 108" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-109.mp3", dur: 907, title: "الحلقة 109" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-110.mp3", dur: 886, title: "الحلقة 110" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-111.mp3", dur: 929, title: "الحلقة 111" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-112.mp3", dur: 868, title: "الحلقة 112" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-113.mp3", dur: 887, title: "الحلقة 113" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-114.mp3", dur: 912, title: "الحلقة 114" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-115.mp3", dur: 951, title: "الحلقة 115" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-116.mp3", dur: 928, title: "الحلقة 116" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-117.mp3", dur: 924, title: "الحلقة 117" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-118.mp3", dur: 862, title: "الحلقة 118" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-119.mp3", dur: 887, title: "الحلقة 119" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-120.mp3", dur: 930, title: "الحلقة 120" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-121.mp3", dur: 883, title: "الحلقة 121" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-122.mp3", dur: 934, title: "الحلقة 122" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-123.mp3", dur: 915, title: "الحلقة 123" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-124.mp3", dur: 913, title: "الحلقة 124" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-125.mp3", dur: 871, title: "الحلقة 125" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-126.mp3", dur: 896, title: "الحلقة 126" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-127.mp3", dur: 889, title: "الحلقة 127" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-128.mp3", dur: 852, title: "الحلقة 128" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-129.mp3", dur: 816, title: "الحلقة 129" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-130.mp3", dur: 880, title: "الحلقة 130" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-131.mp3", dur: 931, title: "الحلقة 131" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-132.mp3", dur: 902, title: "الحلقة 132" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-133.mp3", dur: 913, title: "الحلقة 133" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-134.mp3", dur: 791, title: "الحلقة 134" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-135.mp3", dur: 799, title: "الحلقة 135" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-136.mp3", dur: 841, title: "الحلقة 136" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-137.mp3", dur: 924, title: "الحلقة 137" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-138.mp3", dur: 874, title: "الحلقة 138" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-139.mp3", dur: 913, title: "الحلقة 139" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-140.mp3", dur: 858, title: "الحلقة 140" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-141.mp3", dur: 883, title: "الحلقة 141" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-142.mp3", dur: 869, title: "الحلقة 142" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-143.mp3", dur: 876, title: "الحلقة 143" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-144.mp3", dur: 857, title: "الحلقة 144" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-145.mp3", dur: 902, title: "الحلقة 145" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-146.mp3", dur: 844, title: "الحلقة 146" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-147.mp3", dur: 868, title: "الحلقة 147" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-148.mp3", dur: 891, title: "الحلقة 148" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-149.mp3", dur: 866, title: "الحلقة 149" }, { item: "AlAghani_20221021", file: "الأغاني للأصفهاني-150.mp3", dur: 882, title: "الحلقة 150" }] },
  { n: 27, title: "أغاني برنامج «الأغاني للأصفهاني» (1961–1966)", singer: "الأغاني للأصفهاني", note: "5 أغانٍ من كلماته", parts: [{ item: "1962_20240509", file: "اخى الكرام ان استطعت الى اخاهم سبيلا - فجر 1962.mp3", dur: 140, title: "اخى الكرام ان استطعت الى اخاهم سبيلا - فجر 1962" }, { item: "1962_20240509", file: "اضعونى واى فتى اضاعوا - عبد الغنى السيد 1962.mp3", dur: 92, title: "اضعونى واى فتى اضاعوا - عبد الغنى السيد 1962" }, { item: "1962_20240509", file: "انما الزلفاء همى - عباس البليدى وروحية عبد الخالق 1962.mp3", dur: 68, title: "انما الزلفاء همى - عباس البليدى وروحية عبد الخالق 1962" }, { item: "1962_20240509", file: "تجنبت ليلى - عبد الغنى السيد 1961.mp3", dur: 85, title: "تجنبت ليلى - عبد الغنى السيد 1961" }, { item: "1962_20240509", file: "يا لقومى قد ارقتنى الهموم - عادل مأمون 1966.mp3", dur: 70, title: "يا لقومى قد ارقتنى الهموم - عادل مأمون 1966" }] },
];

export const FATTAH = createCollection({
  slug: "fattah",
  route: "/fattah",
  prefix: "fattah:",
  item: "AlAghani_20221021",
  file: () => "",
  titleAr: "الشاعر عبد الفتاح مصطفى – البرامج واللقاءات",
  titleEn: "Abdel Fattah Mostafa — radio works & tributes",
  subAr: "لقاءات عنه · مسلسلات دينية · أوبريتات · الأغاني للأصفهاني",
  subEn: "Tributes, religious serials, operettas, Al-Aghani",
  mark: "🪶",
  sourceNameAr: "عبد الفتاح مصطفى (عدة مجموعات)",
  storeKeys: ["smart-radio:fattah-progress:v1", "fattah-progress"],
  songs: FATTAH_SONGS,
  singers: ["لقاءات وبرامج عنه", "مسلسلات وبرامج دينية", "أوبريتات وصور غنائية", "الأغاني للأصفهاني"],
  category: "culture",
  unit: "episode",
  search: true,
});

/**
 * «زيارة إلى مكتبة فلان» — إعداد وتقديم نادية صالح، البرنامج العام. Every guest found on the Internet Archive,
 * one entry per guest; two-part visits (and first/second visits) play back to back. Rebroadcasts inside other
 * programs (الراديو صديقي، صندوق الدنيا، من كنوز الإذاعة) are left out; for a repeated guest the longest copy is kept.
 */
export const MAKTABA_SONGS: ColSong[] = [
  { n: 1, title: "الشاعر أحمد رامي", singer: "", parts: [{ item: "202009_202009", file: "زيارة الى مكتبة فلان  الشاعر احمد رامى ج1.mp3", dur: 1811, title: "الجزء الأول" }, { item: "202009_202009", file: "زيارة الى مكتبة فلان  الشاعر احمد رامى ج2.mp3", dur: 1788, title: "الجزء الثاني" }] },
  { n: 2, title: "د. أحمد زويل", singer: "", parts: [{ item: "982016_20160812_1337", file: "زيارة الى مكتبة فلان  مع الراحل د . احمد زويل  9-8-2016.mp3", dur: 2489, title: "الجزء الأول" }, { item: "1682016_20160817_1551", file: "زيارة الى مكتبة فلان - مكتبة د . احمد زويل  الجزء الثانى  16-8-2016.mp3", dur: 2774, title: "الجزء الثاني" }] },
  { n: 3, title: "أمل فوزي – رئيس تحرير نصف الدنيا", singer: "", parts: [{ item: "1532016", file: "زيارة الى مكتبة فلان الاستاة أمل فوزى رئيس تحري مجلة نصف الدنيا  15-3-2016.mp3", dur: 2679 }] },
  { n: 4, title: "الكاتب أنيس منصور", singer: "", parts: [{ item: "1112016_20161103_1830", file: "زيارة الى مكتبة فلان- ( زيارة الى مكتبة انيس منصور )  1-11-2016.mp3", dur: 2596 }] },
  { n: 5, title: "الأديب إبراهيم المصري", singer: "", parts: [{ item: "5112019_20191216", file: "زيارة الى مكتبة فلان ( الاديب ابراهيم المصرى ) 5-11-2019.mp3", dur: 2301 }] },
  { n: 6, title: "الصحفي إبراهيم نافع", singer: "", parts: [{ item: "912018_20180111_1323", file: "زيارة الى مكتبة فلان  (الصحفى ابراهيم نافع  )   9-1-2018.mp3", dur: 2631 }] },
  { n: 7, title: "د. بطرس غالي", singer: "", parts: [{ item: "samir_cat0304_yahoo_20160224_1213", file: "زيارة الى مكتبة فلان - بطرس غالى -  الزيارة الاولى.mp3", dur: 2625, title: "الزيارة الأولى" }, { item: "1822016_20160220", file: "زيارة الى مكتبة فلان - بطرس غالى  بمناسبة ذكرى وفاته  18-2-2016.mp3", dur: 2334, title: "حلقة بمناسبة وفاته" }] },
  { n: 8, title: "الكاتب ثروت أباظة", singer: "", parts: [{ item: "272019_201911", file: "زيارة الى مكتبة فلان - ثروت اباظة 5-3-2019.mp3", dur: 2655, title: "الزيارة (5/3/2019)" }, { item: "272019_201911", file: "زيارة الى مكتبة فلان ( الكاتب ثروت اباظة  ) 2-7-2019.mp3", dur: 1481, title: "الزيارة (2/7/2019)" }] },
  { n: 9, title: "الكاتب جمال الغيطاني", singer: "", parts: [{ item: "1412020_20200130_0015", file: "زيارة الى مكتبة فلان ( الكاتب جمال الغيطانى ) 14-1-2020.mp3", dur: 2775 }] },
  { n: 10, title: "رسام الكاريكاتير جمعة فرحات", singer: "", parts: [{ item: "2332020", file: "زيارة الى مكتبة فلان مع الفنان جمعة فرحات  رسام الكاريكاتير 23-3-2020.mp3", dur: 2647 }] },
  { n: 11, title: "جيهان السادات", singer: "", parts: [{ item: "1422017_201702", file: "زيارة الى مكتبة فلان - جيهان السادات  14-2-2017.mp3", dur: 2800 }] },
  { n: 12, title: "الكاتبة حسن شاه", singer: "", parts: [{ item: "22712020", file: "زيارة الى مكتبة فلان ( الكاتبة حسن شاه  ج1 ) 20-1-2020.mp3", dur: 1661, title: "الجزء الأول" }, { item: "22712020", file: "زيارة الى مكتبة فلان ( الكاتبة حسن شاه  ج2 ) 27-1-2020.mp3", dur: 1894, title: "الجزء الثاني" }] },
  { n: 13, title: "حمدي رزق", singer: "", parts: [{ item: "Zeyara_Feb_24_2009", file: "Zeyara_Feb_24_2009.mp3", dur: 2552, title: "الجزء الأول" }, { item: "Zeyara_Feb_24_2009", file: "Zeyara_Mar_03_2009.mp3", dur: 2554, title: "الجزء الثاني" }] },
  { n: 14, title: "الشيخ خالد الجندي", singer: "", parts: [{ item: "3032016", file: "زيارة الى مكتبة فلان -  مكتبة الداعية الشيخ خالد الجندى  30-3-2016.mp3", dur: 2634 }] },
  { n: 15, title: "اللواء سامح سيف اليزل", singer: "", parts: [{ item: "1852016_201605", file: "زيارة الى مكتبة فلان   -  اللواء سامح سيف اليزل 18-5-2016.mp3", dur: 2457 }] },
  { n: 16, title: "د. سعد الدين الهلالي", singer: "", parts: [{ item: "132016_20160302_0813", file: "زيارة الى مكتبة فلان تقديم نادية صالح  مع د . سعد الدين الهلالى  1-3-2016.mp3", dur: 2879, title: "الزيارة الأولى" }, { item: "1052016_20160511_2125", file: "زيارة الى مكتبة فلان  مع د . سعد الدين الهلالى  10-5-2016.mp3", dur: 2656, title: "الزيارة الثانية" }] },
  { n: 17, title: "د. سعيد اللاوندي", singer: "", parts: [{ item: "ZeyaraElaMaktabetFolan_11_04_2008", file: "Zeyara_11_04_2008.mp3", dur: 2672 }] },
  { n: 18, title: "الكاتبة سكينة فؤاد", singer: "", parts: [{ item: "10-9-2019", file: "زيارة الى مكتبة فلان ( الكاتبة سكينة فؤاد ) 10-9-2019.mp3", dur: 2696 }] },
  { n: 19, title: "الشاعر صالح جودت", singer: "", parts: [{ item: "9-7-2020_202107", file: "زيارة الى مكتبة فلان ( الشاعر صالح جودت ) 9-7-2020.mp3", dur: 2611 }] },
  { n: 20, title: "د. صلاح الغزالي حرب", singer: "", parts: [{ item: "20160427_20160427_1429", file: "زيارة الى مكتبة فلان  - د . صلاح الغزالى حرب.mp3", dur: 2753 }] },
  { n: 21, title: "الصحفي صلاح حافظ", singer: "", parts: [{ item: "29102019_20191031", file: "زيارة الى مكتبة فلان ( الصحفى صلاح حافظ ) تقديم نادية صالح 29-10-2019.mp3", dur: 2376 }] },
  { n: 22, title: "الشاعر صلاح عبد الصبور", singer: "", parts: [{ item: "17-8-2020_20200819", file: "زيارة الى مكتبة فلان ( صلاح عبد الصبور ) 17-8-2020.mp3", dur: 3653 }] },
  { n: 23, title: "اللواء عاصم عباس", singer: "", parts: [{ item: "2772016", file: "زيارة الى مكتبة فلان  ومكتبة اللواء عاصم عباس 27-7-2016.mp3", dur: 2560 }] },
  { n: 24, title: "الصحفي عاطف الغمري", singer: "", parts: [{ item: "2452016_20160527", file: "زيارة الى مكتبة فلان وزيارة الى مكتبة الصحفى  محمد الغمرى الصحفى  بمؤسسة الاهرام 24-5-2016.mp3", dur: 2555 }] },
  { n: 25, title: "عبد الحليم حافظ", singer: "", parts: [{ item: "542016_201604", file: "زيارة الى مكتبة فلان - زيارة الى مكتبة االمطرب عبد الحليم حافظ  5-4-2016.mp3", dur: 2692 }] },
  { n: 26, title: "الشاعر عبد الفتاح مصطفى", singer: "", parts: [{ item: "13-4-2020", file: "زيارة الى مكتبة فلان (  الشاعر عبد الفتاح مصطفى ) 13-4-2020.mp3", dur: 2656 }] },
  { n: 27, title: "الكاتب عبد المنعم الصاوي", singer: "", parts: [{ item: "13122019_20191223", file: "زيارة الى مكتبة فلان ( الكاتب عبد المنعم الصاوى )(ج1)(3-12-2019.mp3", dur: 1935, title: "الجزء الأول" }, { item: "13122019_20191223", file: "زيارة الى مكتبة فلان ( الكاتب عبد المنعم الصاوى) (ج2 ) 10-12-2019.mp3", dur: 1592, title: "الجزء الثاني" }] },
  { n: 28, title: "الأديب عبد المنعم شميس", singer: "", parts: [{ item: "392019_20190905_2035", file: "زيارة الى مكتبة فلان ( الاديب عبد المنعم شميس ) 3-9-2019.mp3", dur: 2709 }] },
  { n: 29, title: "الشيخ علي جمعة – مفتي الديار", singer: "", parts: [{ item: "ZeyaraElaMaktabetFolan1", file: "Zeyara_AlyGomaa1.mp3", dur: 625, title: "الجزء الأول" }, { item: "ZeyaraElaMaktabetFolan1", file: "Zeyara_AlyGomaa2.mp3", dur: 2298, title: "الجزء الثاني" }] },
  { n: 30, title: "د. عمر عدلي", singer: "", parts: [{ item: "15112016_201611", file: "زيارة الى مكتبة فلان - د . عمر عدلى نائب رئيس جامعة القاهرة   15-11-2016.mp3", dur: 2508 }] },
  { n: 31, title: "الشاعر فاروق شوشة", singer: "", parts: [{ item: "18102016_20161021", file: "زيارة الى مكتبة فلان ( مكتبة الراحل  فاروق شوشة)  18-10-2016.mp3", dur: 2618 }] },
  { n: 32, title: "الإذاعي فهمي عمر", singer: "", parts: [{ item: "3152016_201606", file: "زيارة الى مكتبة فلان ولقاء مع الاذاعى القدير  فهمى عمر  31-5-2016.mp3", dur: 2546 }] },
  { n: 33, title: "كمال الملاخ ونجيب محفوظ وتوفيق الحكيم", singer: "", parts: [{ item: "ZeyaraElaMaktabetFolan", file: "Zeyara.mp3", dur: 2376, title: "الجزء الأول" }, { item: "ZeyaraElaMaktabetFolan", file: "Zeyara2.mp3", dur: 2220, title: "الجزء الثاني" }] },
  { n: 34, title: "د. كمال بشر", singer: "", parts: [{ item: "27-8-2019", file: "زيارة الى مكتبة فلان ( د . كمال بشر ) 27-8-2019.mp3", dur: 1883 }] },
  { n: 35, title: "د. ماجي الحلواني", singer: "", parts: [{ item: "26102016_201610", file: "زيارة الى مكتبة فلان وزيارة الى مكتبة د . ماجى الحلوانى  26-10-2016.mp3", dur: 2699 }] },
  { n: 36, title: "الموسيقار محمد الموجي", singer: "", parts: [{ item: "352016_20160505", file: "زيارة الى مكتبة فلان ومكتبة الموسيقار محمد الموجى 3-5-2016.mp3", dur: 2524 }] },
  { n: 37, title: "الموسيقار محمد عبد الوهاب", singer: "", parts: [{ item: "Zeyara_Mar_10_2009", file: "Zeyara_Mar_10_2009.mp3", dur: 2651 }] },
  { n: 38, title: "محمد عبد الوهاب يتحدث عن أم كلثوم", singer: "", parts: [{ item: "1722020_20200218_0823", file: "زيارة الى مكتبة فلان - الموسيقار محمد  عبد الوهاب يتحدث عن ام كلثوم 17-2-2020.mp3", dur: 2633 }] },
  { n: 39, title: "السفيرة مشيرة خطاب", singer: "", parts: [{ item: "382016_20160813_1409", file: "زيارة الى مكتبة فلان مع السفيرة مشيرة خطاب 3-8-2016.mp3", dur: 2651 }] },
  { n: 40, title: "الكاتب مصطفى أمين", singer: "", parts: [{ item: "226112019", file: "زيارة الى مكتبة فلان (  الكاتب مصطفى امين ) (1 )  19-11-2019.mp3", dur: 1780, title: "الجزء الأول" }, { item: "226112019", file: "زيارة الى مكتبة فلان ( الكاتب مصطفى امين ) (2)  26-11-2019.mp3", dur: 1826, title: "الجزء الثاني" }] },
  { n: 41, title: "د. مصطفى حجاج", singer: "", parts: [{ item: "232020_20200310", file: "زيارة الى مكتبة فلان ( د . مصطفى حجاج مستشار وزير الاعلام ) 2-3-2020.mp3", dur: 2636 }] },
  { n: 42, title: "رسام الكاريكاتير مصطفى حسين", singer: "", parts: [{ item: "1322020_20200216", file: "زيارة الى مكتبة فلان ( رسام الكاركاتير مصطفى حسين ج 1 )  3-2-2020.mp3", dur: 1744, title: "الجزء الأول" }, { item: "1322020_20200216", file: "زيارة الى مكتبة فلان ( رسام الكاركاتير مصطفى حسين ج 2 )  10-2-2020.mp3", dur: 1564, title: "الجزء الثاني" }] },
  { n: 43, title: "د. مصطفى محمود", singer: "", parts: [{ item: "Zeyara_Nov_17_2009", file: "Zeyara_Nov_17_2009.mp3", dur: 2644, title: "الجزء الأول" }, { item: "Zeyara_Nov_17_2009", file: "Zeyara_Nov_24_2009.mp3", dur: 2369, title: "الجزء الثاني" }] },
  { n: 44, title: "د. مصطفى نبيل – جراح العيون", singer: "", parts: [{ item: "2232016_201603", file: "زيارة الى مكتبة فلان-  مكتبة د . مصطفى نبيل جراح العيون 22-3-2016.mp3", dur: 2543 }] },
  { n: 45, title: "د. منى زكي", singer: "", parts: [{ item: "201609_20160906", file: "زيارة الى مكتبة فلان  مع د .  منى زكى مستشارالفكر و التخطيط الأستراتيجى والتسويق الدولى.mp3", dur: 2815 }] },
  { n: 46, title: "الشاعر نزار قباني", singer: "", parts: [{ item: "1242016_20160414", file: "زيارة الى مكتبة فلان و الزيارة الاولى الى مكتبة الشاعر نزار قبانى  12-4-2016.mp3", dur: 2592, title: "الزيارة الأولى" }, { item: "1942016_20160421_1408", file: "زيارة لمكتبة فلان _ بصحبة نزار قبانى والزيارة الثانية 19 -4-2016.mp3", dur: 2641, title: "الزيارة الثانية" }] },
  { n: 47, title: "الكاتبة الصحفية نهاد جاد", singer: "", parts: [{ item: "12112019_20191117_1401", file: "زيارة الى مكتبة فلان ( الكاتبة الصفية نهاد جاد ) 12-11-2019.mp3", dur: 2432 }] },
  { n: 48, title: "يوسف إدريس", singer: "", parts: [{ item: "2382016_20160825", file: "زيارة الى مكتبة فلان - يوسف ادريس  23-8-2016.mp3", dur: 2688 }] },
  { n: 49, title: "يوسف السباعي", singer: "", parts: [{ item: "22102019_20191023_0337", file: "زيارة الى مكتبة فلان ( يوسف السباعى ) 22-10-2019.mp3", dur: 1866 }] },
];

export const MAKTABA = createCollection({
  slug: "maktaba",
  route: "/maktaba",
  prefix: "maktaba:",
  item: "ZeyaraElaMaktabetFolan",
  file: () => "",
  titleAr: "زيارة إلى مكتبة فلان – نادية صالح",
  titleEn: "A visit to the library of… — Nadia Saleh",
  subAr: "جولات في مكتبات الكتّاب والفنانين والعلماء · البرنامج العام",
  subEn: "Visits to the libraries of writers, artists and scholars",
  mark: "📚",
  sourceNameAr: "زيارة إلى مكتبة فلان (عدة مجموعات)",
  storeKeys: ["smart-radio:maktaba-progress:v1", "maktaba-progress"],
  songs: MAKTABA_SONGS,
  category: "culture",
  unit: "episode",
  search: true,
});

/**
 * «قطوف الأدب من كلام العرب» — البرنامج العام. ~140 archive items reduced to 94 distinct episodes: exact-duration
 * duplicates removed, re-airs of the same topic merged. Topics come from the item titles; episodes uploaded
 * with only a date were titled from an automatic transcript of their opening. Dated episodes first.
 */
export const QUTUF_SONGS: ColSong[] = [
  { n: 1, title: "اطعام الطعام و اقامة الولائم", singer: "", note: "حلقة 30/10/2012 · عبد المنعم خلف الله وعبير صبري", parts: [{ item: "30-10-2012", file: "قطوف الأدب من كلام العرب -  اطعام الطعام و اقامة الولائم  30-10-2012.mp3", dur: 1687 }] },
  { n: 2, title: "التحية عند العرب", singer: "", note: "حلقة 19/08/2016 · صبري سلامة وعبدالرحمن رشاد", parts: [{ item: "11982016", file: "1 -  قطوف الادب من كلام العرب ( الحلقة الاولى - للمخرج  على عيسى )   19-8-2016.mp3", dur: 1744 }] },
  { n: 3, title: "العقل وإدراك الأمور", singer: "", note: "حلقة 02/09/2016", parts: [{ item: "292016_20160915", file: "قطوف الادب من كلام العرب  الحلقة الاولى - العقل وادراك الامور ) اخراج رضا سليمان   2-9-2016.mp3", dur: 1759 }] },
  { n: 4, title: "دهاء معاوية", singer: "", note: "حلقة 09/09/2016", parts: [{ item: "992016_20160916_1805", file: "قطوف الادب من كلام العرب اخراج على عيسى - الحلقة الثانية   9-9-2016.mp3", dur: 1771 }] },
  { n: 5, title: "شعراء المغرب العربى والاندلس", singer: "", note: "حلقة 15/04/2018 · صبري سلامة", parts: [{ item: "1542018_202002", file: "قطوف الادب من كلام العرب ( شعراء المغرب العربى والاندلس  )   15-4-2018.mp3", dur: 1809 }] },
  { n: 6, title: "السكينة", singer: "", note: "حلقة 19/08/2018 · عبد المنعم خلف الله وإسلام الملاح", parts: [{ item: "1982018_20180831", file: "قطوف الادب من كلام العرب  ( السكينة )  19-8-2018.mp3", dur: 1709 }] },
  { n: 7, title: "الشعر المغنى فى الغزل", singer: "", note: "حلقة 11/11/2018 · صبري سلامة", parts: [{ item: "11112018_20181205", file: "قطوف الادب من كلام العرب ( الشعر المغنى فى الغزل  ) 11-11-2018.mp3", dur: 1799 }] },
  { n: 8, title: "الطرائف والنوادر فى كلام العرب", singer: "", note: "حلقة 09/12/2018", parts: [{ item: "9122018_201910", file: "قطوف الادب من كلام العرب ( الطرائف والنوادر فى كلام العرب ) اخراج رضا سليمان 9-12-2018.mp3", dur: 1811 }] },
  { n: 9, title: "البديهة والارتجال", singer: "", note: "حلقة 16/12/2018", parts: [{ item: "16122018_201910", file: "قطوف الادب من كلام العرب ( البديهة والارتجال ) اخراج رضا سليمان  16-12-2018.mp3", dur: 1770 }] },
  { n: 10, title: "طقوس الاعياد", singer: "", note: "حلقة 23/12/2018", parts: [{ item: "23122018_201910", file: "قطوف الادب من كلام العرب ( طقوس الاعياد ) اخراج رضا سليمان 23-12-2018.mp3", dur: 1727 }] },
  { n: 11, title: "الشعر تاريخ العرب", singer: "", note: "حلقة 30/12/2018", parts: [{ item: "30122018_201910", file: "قطوف الادب من كلام العرب ( الشعر تاريخ العرب )  30-12-2018.mp3", dur: 1724 }] },
  { n: 12, title: "البيان وانواعه", singer: "", note: "حلقة 06/01/2019", parts: [{ item: "612019_201910", file: "قطوف الادب من كلام العرب ( البيان  وانواعه )  6-1-2019.mp3", dur: 1617 }] },
  { n: 13, title: "البخل والبخلاء", singer: "", note: "حلقة 13/01/2019", parts: [{ item: "1312019_201912", file: "قطوف الادب من كلام العرب  ( البخل والبخلاء  ) 13-1-2019.mp3", dur: 1702 }] },
  { n: 14, title: "شعر التفعلية", singer: "", note: "حلقة 14/04/2019", parts: [{ item: "1442019_201906", file: "قطوف الأدب من كلام العرب - تجديد الشعر فى منتصف القرن العشرين ( شعر التفعلية ) 14-4-2019.mp3", dur: 1754 }] },
  { n: 15, title: "الشعر والشعراء فى عصر الدولة الاخشيدية", singer: "", note: "حلقة 17/06/2019", parts: [{ item: "1762019_20190623", file: "قطوف الادب من كلام العرب ( الشعر  والشعراء فى عصر الدولة الاخشيدية )  17-6-2019.mp3", dur: 1733 }] },
  { n: 16, title: "الحياة الأدبية فى الجزيرة العربية", singer: "", note: "حلقة 24/06/2019", parts: [{ item: "2462019_202001", file: "قطوف الأدب من كلام العرب - الحياة الأدبية فى الجزيرة العربية  24-6-2019.mp3", dur: 1723 }] },
  { n: 17, title: "الغربة", singer: "", note: "حلقة 01/07/2019 · عبد المنعم خلف الله", parts: [{ item: "172019_20190703", file: "قطوف الادب من كلام العرب ( الغربة ) 1-7-2019.mp3", dur: 1801 }] },
  { n: 18, title: "الحياة الادبية فى النصف الاول من القرن التاسع عشر", singer: "", note: "حلقة 08/07/2019", parts: [{ item: "19872019", file: "قطوف الادب من كلام العرب  ( الحياة الادبية فى النصف الاول من القرن 19 ) 8-7-2019.mp3", dur: 1722 }] },
  { n: 19, title: "الشعر التعليمى بعد العصر العباسى", singer: "", note: "حلقة 15/07/2019", parts: [{ item: "1572019_20190718", file: "قطوف الادب من كلام العرب ( الشعر التعليمى بعد العصر العباسى ) 15-7-2019.mp3", dur: 1798 }] },
  { n: 20, title: "التعجب من احوال هذه الدنيا", singer: "", note: "حلقة 11/08/2019", parts: [{ item: "1182019_20190821", file: "قطوف الادب من كلام العرب  ( التعجب من احوال هذه الدنيا ) 11-8-2019.mp3", dur: 1734 }] },
  { n: 21, title: "النساء و الشعر", singer: "", note: "حلقة 25/08/2019 · عبد المنعم خلف الله", parts: [{ item: "25-8-2019", file: "قطوف الأدب من كلام العرب  -   النساء و الشعر 25-8-2019.mp3", dur: 1665 }] },
  { n: 22, title: "كتمان السر", singer: "", note: "حلقة 06/10/2019 · حسن سليمان وعبد المنعم خلف الله", parts: [{ item: "6102019_20191021", file: "قطوف الادب من كلام العرب (كتمان السر ) 6-10-2019.mp3", dur: 1732 }] },
  { n: 23, title: "النزعة القومية والمحلية عن الحرب", singer: "", note: "حلقة 27/10/2019 · عبد المنعم خلف الله", parts: [{ item: "27-10-2019", file: "قطوف الادب من كلام العرب ( النزعة القومية والمحلية عن الحرب ) 27-10-2019.mp3", dur: 1517 }] },
  { n: 24, title: "الوقوع فى الهوى", singer: "", note: "حلقة 01/12/2019", parts: [{ item: "1122019_20191204_1807", file: "قطوف الأدب من كلام العرب - الوقوع فى الهوى 1-12-2019.mp3", dur: 1829 }] },
  { n: 25, title: "الشعر الحر والتقليدى", singer: "", note: "حلقة 15/12/2019", parts: [{ item: "15122019_20191216_1221", file: "قطوف الادب من كلام العرب  ( الشعر الحر والتقليدى ) 15-12-2019.mp3", dur: 1743 }] },
  { n: 26, title: "شعراء عصر النهضة الجزء الثانى", singer: "", note: "حلقة 22/12/2019", parts: [{ item: "22122019_20191223_0740", file: "قطوف الأدب من كلام العرب  - شعراء عصر النهضة الجزء الثانى 22-12-2019.mp3", dur: 1817 }] },
  { n: 27, title: "قول الشعر", singer: "", note: "حلقة 05/01/2020 · حازم طه", parts: [{ item: "512020_20200114", file: "قطوف الادب من كلام العرب ( قول الشعر ) تقديم حازم طه اخراج  5-1-2020.mp3", dur: 1856 }] },
  { n: 28, title: "الهجاء", singer: "", note: "حلقة 12/01/2020 · حازم طه", parts: [{ item: "1212020_20200114", file: "قطوف الادب من كلام العرب ( الهجاء ) تقديم حازم طه اخراج احمد ابو طالب 12-1-2020.mp3", dur: 1765 }] },
  { n: 29, title: "نوادر اشعب", singer: "", note: "حلقة 09/02/2020 · صبري سلامة", parts: [{ item: "922020_20200216_1904", file: "قطوف الادب من كلام العرب ( نوادر اشعب ) 9-2-2020.mp3", dur: 1777 }] },
  { n: 30, title: "الأدب بين المحلى والعالمى", singer: "", note: "حلقة 16/02/2020", parts: [{ item: "1622020_20200218_0429", file: "قطوف الأدب من كلام العرب - الأدب بين المحلى والعالمى 16-2-2020.mp3", dur: 1486 }] },
  { n: 31, title: "حفظ اللسان", singer: "", note: "حلقة 22/03/2020", parts: [{ item: "2232020_20200323_1023", file: "قطوف الادب من كلام العرب ( حفظ اللسان ) 22-3-2020.mp3", dur: 1787 }] },
  { n: 32, title: "وصف الايام", singer: "", note: "حلقة 29/03/2020", parts: [{ item: "29-3-2020_20200528", file: "قطوف الادب من كلام العرب ( وصف الايام ) 29-3-2020.mp3", dur: 1821 }] },
  { n: 33, title: "الاخ والصديق", singer: "", note: "حلقة 19/04/2020", parts: [{ item: "19-4-2020", file: "قطوف الادب من كلام العرب ( الاخ والصديق )   19-4-2020.mp3", dur: 1746 }] },
  { n: 34, title: "العقيقة", singer: "", note: "حلقة 16/08/2020", parts: [{ item: "16-8-2020_20200821", file: "قطوف الادب من كلام العرب  ( العقيقة ) 16-8-2020.mp3", dur: 1814 }] },
  { n: 35, title: "آلة العود", singer: "", note: "حلقة 30/08/2020 · علي مراد وعبير صبري", parts: [{ item: "30-8-2020", file: "قطوف الادب من كلام العرب  (  آلة العود ) 30-8-2020.mp3", dur: 1645 }] },
  { n: 36, title: "القول الحسن", singer: "", note: "حلقة 06/09/2020 · حازم طه", parts: [{ item: "6-9-2020_202009", file: "قطوف الادب من كلام العرب ( القول الحسن ) 6-9-2020.mp3", dur: 1663 }] },
  { n: 37, title: "خير المال وشره", singer: "", note: "حلقة 13/09/2020 · عبد المنعم خلف الله", parts: [{ item: "13-9-2020_202009", file: "قطوف الادب من كلام العرب  ( خير المال وشره ) 13-9-2020.mp3", dur: 1703 }] },
  { n: 38, title: "الحسد", singer: "", note: "حلقة 01/11/2020 · علي مراد وأمنية عزمي", parts: [{ item: "1-11-2020_202011", file: "قطوف الادب من كلام العرب ( الحسد )  1-11-2020.mp3", dur: 1802 }] },
  { n: 39, title: "الوفاء", singer: "", note: "حلقة 01/11/2020 · عبد المنعم خلف الله", parts: [{ item: "145_202", file: "قطوف الادب من كلام العرب  ( الوفاء  ) 1-11-2020.mp3", dur: 1536 }] },
  { n: 40, title: "قيمة العصا للإنسان", singer: "", note: "حلقة 08/11/2020 · عبد المنعم خلف الله وإسلام الملاح", parts: [{ item: "8-2020_202011", file: "قطوف الأدب من كلام العرب  - قيمة العصا للإنسان 8  نوفمبر 2020.mp3", dur: 1740 }] },
  { n: 41, title: "استعارة الكتب", singer: "", note: "حلقة 10/11/2020 · صبري سلامة", parts: [{ item: "10-11-2020_202012", file: "قطوف الادب من كلام العرب ( استعارة الكتب  ) على عيسى 10-11-2020.mp3", dur: 1878 }] },
  { n: 42, title: "الشاعر نصيب بن رباح الاموى", singer: "", note: "حلقة 01/12/2020 · صبري سلامة", parts: [{ item: "1-12-2020_202012", file: "قطوف الادب من كلام العرب ( الشاعر نصيب بن رباح الاموى ) 1-12-2020.mp3", dur: 1763 }] },
  { n: 43, title: "عيد الاضحى", singer: "", note: "حلقة 02/12/2020 · صبري سلامة", parts: [{ item: "2-12-2020_202012", file: "قطوف الادب من كلام العرب ( عيد الاضحى ) 2-12-2020.mp3", dur: 1827 }] },
  { n: 44, title: "طرائف الاعراب ونوادرهم", singer: "", note: "حلقة 03/12/2020 · صبري سلامة وأمنية عزمي", parts: [{ item: "3-12-2020_20201218", file: "قطوف الادب من كلام العرب ( طرائف الاعراب ونوادرهم ) اخراج على عيسى 3-12-2020.mp3", dur: 1760 }] },
  { n: 45, title: "صنائع المعروف (1)", singer: "", note: "حلقة 05/12/2020 · صبري سلامة وأمنية عزمي", parts: [{ item: "5-12-2020_20201220", file: "قطوف الادب من كلام العرب ( صنائع المعروف ) 5-12-2020.mp3", dur: 1799 }] },
  { n: 46, title: "الشكر والثناء", singer: "", note: "حلقة 06/12/2020 · صبري سلامة", parts: [{ item: "6-12-2020_202012", file: "قطوف الادب من كلام العرب ( الشكر والثناء ) 6-12-2020.mp3", dur: 1754 }] },
  { n: 47, title: "الكرم والعفو والصفح", singer: "", note: "حلقة 07/12/2020 · حازم طه", parts: [{ item: "7-2020_20201220", file: "قطوف الادب من كلام العرب ( الكرم والعفو والصفح) 7 ديسمبر 2020.mp3", dur: 1827 }] },
  { n: 48, title: "الحمقى والمغفلين (1)", singer: "", note: "حلقة 08/12/2020 · صبري سلامة", parts: [{ item: "8-2020_20201223", file: "قطوف الادب من كلام العرب ( الحمقى والمغفلين ) 8 ديسمبر 2020.mp3", dur: 1707 }] },
  { n: 49, title: "الحكمة", singer: "", note: "حلقة 13/12/2020 · أحمد السعيد", parts: [{ item: "13-12-2020_202012", file: "قطوف الأدب من كلام العرب  -  الحكمة  13-12-2020.mp3", dur: 1725 }] },
  { n: 50, title: "الغضب", singer: "", note: "حلقة 16/05/2021 · عبد المنعم خلف الله وعبدالله حامد", parts: [{ item: "16-5-2021_202105", file: "قطوف الأدب من كلام العرب الغضب   16- 5 -2021.mp3", dur: 1811 }] },
  { n: 51, title: "افشاء السر", singer: "", note: "حلقة 29/08/2021 · حازم طه وأمل مصطفي", parts: [{ item: "29-8-2021", file: "قطوف الادب من كلام العرب ( افشاء السر ) 29 -8-2021.mp3", dur: 1808 }] },
  { n: 52, title: "البطولة والشجاعة فى التراث العربي", singer: "", note: "حلقة 13/11/2021 · حسن سليمان وعبد المنعم خلف الله", parts: [{ item: "13-2022_20221117_1804", file: "قطوف الأدب من كلام العرب - (  البطولة والشجاعة فى التراث العربي) 13 نوفمبر 2022.mp3", dur: 1715 }] },
  { n: 53, title: "وصية قيس بن عاصم لبنيه حين حضرته الوفاة", singer: "", note: "حلقة 05/06/2022 · حسن سليمان وصبري سلامة", parts: [{ item: "5-6-2022", file: "قطوف الادب من كلام العرب( وصية قيس بن عاصم لبنيه حين حضرته الوفاة )   5-6-2022.mp3", dur: 1770 }] },
  { n: 54, title: "انواع الفكاهة", singer: "", note: "حلقة 24/09/2023 · علي مراد وعبير صبري", parts: [{ item: "24-9-2023_202310", file: "قطوف الادب من كلام العرب ( انواع الفكاهة ) 24-9-2023.mp3", dur: 1643 }] },
  { n: 55, title: "اخلاف الوعد", singer: "", note: "حلقة 17/12/2023 · حسن سليمان وعبد المنعم خلف الله", parts: [{ item: "17-12-2023", file: "قطوف الادب من كلام العرب عن ( اخلاف الوعد )  17-12-2023.mp3", dur: 1777 }] },
  { n: 56, title: "الفقر", singer: "", note: "حلقة 09/06/2024 · حازم طه", parts: [{ item: "9-2024_20240728_1246", file: "قطوف الادب من كلام العرب ( الفقر) تقديم حازم طه  9 يونيو 2024.mp3", dur: 1723 }] },
  { n: 57, title: "قيمة الوقت", singer: "", note: "حلقة 01/08/2024 · علي مراد وجيهان طلعت", parts: [{ item: "11-2024_202408", file: "قطوف الادب من كلام العرب ( قيمة الوقت ) 11  اغسطس 2024.mp3", dur: 1798 }] },
  { n: 58, title: "الصدق", singer: "", note: "حلقة 04/08/2024", parts: [{ item: "2024-08-04_20240805_1434", file: "📚🎵📻 قطوف الأدب من كلام العرب__ حلقــــــة _ 2024-08-04.mp3", dur: 1765 }] },
  { n: 59, title: "حلقة بدون عنوان", singer: "", note: "حلقة 15/09/2024 · محمد الوكيل وجيهان فاضل", parts: [{ item: "20250609_20250609_0945", file: "📻🔊قطوف الأدب من كلام العرب 🎙من اسرة المذيعين 🎙محمد الوكيل🎙جيهان فاضل🎙المخرج ـ رضــا سليمـــان.mp3", dur: 1743 }] },
  { n: 60, title: "تحصيل العلم (1)", singer: "", note: "حلقة 29/09/2024 · عبد المنعم خلف الله", parts: [{ item: "29-2024_202410", file: "قطوف الادب من كلام العرب ( تحصيل العلم ) 29 سبتمبر 2024.mp3", dur: 1686 }] },
  { n: 61, title: "قوة الحفظ", singer: "", note: "حلقة 02/02/2025 · صبري سلامة", parts: [{ item: "02-02-2025", file: "📻🎧قطوف الأدب من كلام العرب _ حلقة02 _ 02، 2025 _ صبري سلامة _ علي عيسي.mp3", dur: 2060 }] },
  { n: 62, title: "الرحلة والأسفار", singer: "", note: "حلقة 16/02/2025 · علي مراد", parts: [{ item: "16-02-2025", file: "📻🎧قطوف الأدب من كلام العرب _16_02_2025.mp3", dur: 1596 }] },
  { n: 63, title: "كلمات مضيئة من ذخائر العرب", singer: "", note: "حلقة 13/04/2025 · مصطفي طعيمة وأمل مصطفي", parts: [{ item: "14-04-2025_202504", file: "📻🎧قطوف الأدب من كلام العرب 🎧13 ـ 04 ـ 2025🎧الإذاعي القدير ـ مصطفي طعيمة🎧الإذاعية القديرة ـ أمل مصطفي 🎧المخرج ـ رضاسليمان.mp3", dur: 1619 }] },
  { n: 64, title: "علو الهمة", singer: "", note: "حلقة 05/05/2025 · عبدالله حامد", parts: [{ item: "05-05-2025_202505", file: "📻🎧قطوف الأدب من كلام العرب 🎧05 ـ 05 ـ 2025 🎧من أسرة المذيعين ـ عبدالله حامد.mp3", dur: 1776 }] },
  { n: 65, title: "الفطنة والكناية في كلام العرب", singer: "", note: "حلقة 10/08/2025 · حازم طه وأمل مصطفي", parts: [{ item: "20250811_20250811_0927", file: "📻قطوف الأدب من كلام العرب 🔊حلقة ١٠ أغسطس٢٠٢٥🔊  يكتبه ويقدمه الإذاعي القدير ـ حازم طه ـ أمل مصطفي.mp3", dur: 1649 }] },
  { n: 66, title: "طلب العلم في الكبر", singer: "", note: "حلقة 09/11/2025 · علي مراد وجيهان طلعت", parts: [{ item: "09-11-2025_20251110", file: "قطوف الأدب من كلام العرب ـ 09 ـ11 ـ 2025🎙تقديم الإذاعي القدير ـ علي مراد🎙الإذاعية القديرة ـ جيهان طلعت.mp3", dur: 1423 }] },
  { n: 67, title: "أبو الشمقمق", singer: "", note: "حلقة 25/01/2026 · حازم طه", parts: [{ item: "2026-01-25_20260127_1914", file: "قطوف الأدب من كلام العرب 🎧2026-01-25🎙الإذاعي القدير ـ حازم طه.mp3", dur: 1687 }] },
  { n: 68, title: "أبي نواس", singer: "", note: "عبد المنعم خلف الله", parts: [{ item: "20260920_20260920_2113", file: "حلقة من برنامج قطوف الأدب من كلام العرب أبي نواس يكتبها عبد المنعم خلف الله إخراج رضا سليمان.MP3", dur: 1711 }] },
  { n: 69, title: "أدب الرسالة", singer: "", note: "عبد المنعم خلف الله", parts: [{ item: "20260926_20260926_1836", file: "حلقة من برنامج قطوف الأدب من كلام العرب أدب الرسالة يكتبها عبد المنعم خلف الله إخراج رضا سليمان.MP3", dur: 1787 }] },
  { n: 70, title: "الارتجال و البديهة", singer: "", note: "عبد المنعم خلف الله", parts: [{ item: "20261010_20261010_2021", file: "حلقة من برنامج قطوف الأدب من كلام العرب الارتجال و البديهة يكتبها عبد المنعم خلف الله إخراج رضا سليمان.MP3", dur: 1788 }] },
  { n: 71, title: "الام", singer: "", note: "قطوف الأدب من كلام العرب", parts: [{ item: "moharram1000_gmail_20170928", file: "قطوف الادب من كلام العرب - حلقة عن - الام.mp3", dur: 1965 }] },
  { n: 72, title: "التواضع", singer: "", note: "عبد المنعم خلف الله", parts: [{ item: "20260925_20260925_2136", file: "حلقة من برنامج قطوف الأدب من كلام العرب التواضع يكتبها عبد المنعم خلف الله إخراج رضا سليمان.MP3", dur: 1783 }] },
  { n: 73, title: "التواضع والكبر", singer: "", note: "قطوف الأدب من كلام العرب", parts: [{ item: "moharram1000_gmail_20170928", file: "قطوف الادب من كلام العرب - حلقة عن - التواضع والكبر.mp3", dur: 1776 }] },
  { n: 74, title: "الجود والإيثار", singer: "", note: "قطوف الأدب من كلام العرب", parts: [{ item: "21-2024_20240724", file: "📚🎵قطوف الأدب من كلام العرب _ حلقــــــة 21يوليـــــــــــو 2024.mp3", dur: 909 }] },
  { n: 75, title: "الحب الإلهي", singer: "", note: "عبد المنعم خلف الله", parts: [{ item: "20261012_20261012_2114", file: "حلقة من برنامج قطوف الأدب من كلام العرب الحب الإلهي يكتبها عبد المنعم خلف الله إخراج رضا سليمان.MP3", dur: 1761 }] },
  { n: 76, title: "الحمقى و المغفلين (2)", singer: "", note: "صبري سلامة", parts: [{ item: "20261008_20261008_1720", file: "حلقة من برنامج قطوف الأدب من كلام العرب الحمقى و المغفلين كتابة صبري سلامة إخراج علي عيسى.MP3", dur: 1529 }] },
  { n: 77, title: "الحنين", singer: "", note: "قطوف الأدب من كلام العرب", parts: [{ item: "moharram1000_gmail_20170928", file: "قطوف الادب من كلام العرب - حلقة عن - الحنين.mp3", dur: 1648 }] },
  { n: 78, title: "الخضوع", singer: "", note: "قطوف الأدب من كلام العرب", parts: [{ item: "moharram1000_gmail_20170928", file: "قطوف الادب من كلام العرب - حلقة عن - الخضوع.mp3", dur: 1696 }] },
  { n: 79, title: "السعادة", singer: "", note: "قطوف الأدب من كلام العرب", parts: [{ item: "moharram1000_gmail_20170928", file: "قطوف الادب من كلام العرب - حلقة عن - السعادة.mp3", dur: 1684 }] },
  { n: 80, title: "الشجاعة", singer: "", note: "قطوف الأدب من كلام العرب", parts: [{ item: "moharram1000_gmail_20170928", file: "قطوف الادب من كلام العرب - حلقة عن - الشجاعة.mp3", dur: 1656 }] },
  { n: 81, title: "الصدق والكذب ونوادر جحا", singer: "", note: "جيهان طلعت وإسلام الملاح", parts: [{ item: "20250714_20250714_0116", file: "قطوف الأدب من كلام العرب ـ ٢٠يوليـــــــــ٢٠٢٥ــة 🎙اسلام الملاح ـ جيهان طلعت🎙.mp3", dur: 489 }] },
  { n: 82, title: "الصمت", singer: "", note: "قطوف الأدب من كلام العرب", parts: [{ item: "moharram1000_gmail_20170928", file: "قطوف الادب من كلام العرب - حلقة عن - الصمت.mp3", dur: 1573 }] },
  { n: 83, title: "الطفيلي", singer: "", note: "قطوف الأدب من كلام العرب", parts: [{ item: "moharram1000_gmail_20170928", file: "قطوف الادب من كلام العرب - حلقة عن - الطفيلي.mp3", dur: 1551 }] },
  { n: 84, title: "العدل", singer: "", note: "قطوف الأدب من كلام العرب", parts: [{ item: "moharram1000_gmail_20170928", file: "قطوف الادب من كلام العرب - حلقة عن - العدل.mp3", dur: 1782 }] },
  { n: 85, title: "اللسان", singer: "", note: "قطوف الأدب من كلام العرب", parts: [{ item: "moharram1000_gmail_20170928", file: "قطوف الادب من كلام العرب - حلقة عن - اللسان.mp3", dur: 1532 }] },
  { n: 86, title: "الملوك", singer: "", note: "قطوف الأدب من كلام العرب", parts: [{ item: "moharram1000_gmail_20170928", file: "قطوف الادب من كلام العرب - حلقة عن - الملوك.mp3", dur: 1246 }] },
  { n: 87, title: "تحصيل العلم (2)", singer: "", note: "عبد المنعم خلف الله", parts: [{ item: "20261015_20261015_1829", file: "حلقة من برنامج قطوف الأدب من كلام العرب تحصيل العلم يكتبها عبد المنعم خلف الله إخراج رضا سليمان.MP3", dur: 1608 }] },
  { n: 88, title: "جحا", singer: "", note: "قطوف الأدب من كلام العرب", parts: [{ item: "moharram1000_gmail_20170928", file: "قطوف الادب من كلام العرب - حلقة عن - جحا.mp3", dur: 1783 }] },
  { n: 89, title: "صفات الكلب", singer: "", note: "قطوف الأدب من كلام العرب", parts: [{ item: "adel_eyd_yahoo", file: "صفات الكلب.mp3", dur: 1704 }] },
  { n: 90, title: "صنائع المعروف (2)", singer: "", note: "صبري سلامة", parts: [{ item: "20261009_20261009_2204", file: "حلقة من برنامج قطوف الأدب من كلام العرب صنائع المعروف يكتب البرنامج صبري سلامة يخرجه و يقدمه علي عيسى.MP3", dur: 1719 }] },
  { n: 91, title: "عفة النفس", singer: "", note: "قطوف الأدب من كلام العرب", parts: [{ item: "moharram1000_gmail_20170928", file: "قطوف الادب من كلام العرب - حلقة عن - عفة النفس.mp3", dur: 1695 }] },
  { n: 92, title: "في رحاب رسول الله", singer: "", note: "عبد المنعم خلف الله", parts: [{ item: "20261014_20261014_1729", file: "حلقة من برنامج قطوف الأدب من كلام العرب في رحاب رسول الله يكتبها عبد المنعم خلف الله إخراج رضا سليمان.MP3", dur: 1700 }] },
  { n: 93, title: "في مدح الكلب", singer: "", note: "عبد المنعم خلف الله", parts: [{ item: "20260917_20260917_2001", file: "حلقة من برنامج قطوف الأدب من كلام العرب في مدح الكلب يكتبها عبد المنعم خلف الله إخراج رضا سليمان.MP3", dur: 1661 }] },
  { n: 94, title: "كعب بن زهير وقصيدة بانت سعاد", singer: "", note: "حازم طه", parts: [{ item: "20250908_20250908_0307", file: "🔊قطوف الأدب من كلام العرب🎙يقدمه الإذاعي القدير ـ حازم طه 🎙الإعلامية ـ مرڤت خير الله.mp3", dur: 1793 }] },
];

export const QUTUF = createCollection({
  slug: "qutuf",
  route: "/qutuf",
  prefix: "qutuf:",
  item: "moharram1000_gmail_20170928",
  file: () => "",
  titleAr: "قطوف الأدب من كلام العرب",
  titleEn: "Qutuf Al-Adab — gems of Arabic literature",
  subAr: "مختارات من شعر العرب ونثرهم وأمثالهم ونوادرهم · البرنامج العام",
  subEn: "Selections of classical Arabic poetry, prose and anecdotes",
  mark: "🌿",
  sourceNameAr: "قطوف الأدب من كلام العرب (عدة مجموعات)",
  storeKeys: ["smart-radio:qutuf-progress:v1", "qutuf-progress"],
  songs: QUTUF_SONGS,
  category: "culture",
  unit: "episode",
  search: true,
});

export const COLLECTIONS = { thaqafi: THAQAFI, olo: OLO, serials: SERIALS, qal: QAL, ghinaa: GHINAA, zakireen: ZAKIREEN, kelmeteen: KELMETEEN, elmiman: ELMIMAN, andalus: ANDALUS, ibtihalat: IBTIHALAT, religious: RELIGIOUS, minshawi1967: MINSHAWI1967, husarykhatma: HUSARY_KHATMA, bannakhatma: BANNA_KHATMA, arabic: ARABIC, october: OCTOBER, wataniyat: WATANIYAT, laugh: LAUGH, zekrayat: ZEKRAYAT, shahed: SHAHED, jahin: JAHIN, tasgeelat: TASGEELAT, fattah: FATTAH, maktaba: MAKTABA, qutuf: QUTUF } as const;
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
