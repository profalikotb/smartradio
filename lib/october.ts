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
  { n: 1, title: "أحمد بهجت", singer: "", parts: [{ item: "01._20190731_20190731_1722", file: "02. البرنامج الإذاعي׃ شاهد على العصر ˖˖ أحمد بهجت.mp3", dur: 3097 }] },
  { n: 2, title: "الشيخ أحمد حسن الباقوري", singer: "", parts: [{ item: "20200126_20200126_0510", file: "شاهد على العصر ـ الباقورى.mp3", dur: 2625 }] },
  { n: 3, title: "د. أحمد زويل", singer: "", parts: [{ item: "23678", file: "شاهد على العصر ـ د. أحمد زويل 1.mp3", dur: 2768, title: "الجزء 1" }, { item: "37897", file: "شاهد على العصر ـ د. أحمد زويل 2.mp3", dur: 2821, title: "الجزء 2" }] },
  { n: 4, title: "أحمد سعيد", singer: "", parts: [{ item: "20200223_20200223_0551", file: "شاهد على العصر ـ أحمد سعيد.mp3", dur: 2656 }] },
  { n: 5, title: "أحمد شفيق", singer: "", parts: [{ item: "01._20190731_20190731_1722", file: "06. البرنامج الإذاعي׃ شاهد على العصر ˖˖ أحمد شفيق.mp3", dur: 852 }] },
  { n: 6, title: "أحمد طعيمة", singer: "", parts: [{ item: "567843", file: "شاهد على العصر ـ أحمد طعيمة 1.mp3", dur: 2710, title: "الجزء 1" }, { item: "42589", file: "شاهد على العصر ـ أحمد طعيمة 2.mp3", dur: 2746, title: "الجزء 2" }] },
  { n: 7, title: "د. أحمد قدري", singer: "", parts: [{ item: "642017_20170406", file: "شاهد على العصر د . احمد قدرى رئيس هيئة الآثار   6-4-2017.mp3", dur: 2686 }] },
  { n: 8, title: "أمين بسيوني", singer: "", parts: [{ item: "wr689", file: "شاهد على العصر ـ أمين بسيونى.mp3", dur: 2591 }] },
  { n: 9, title: "إسماعيل النقيب", singer: "", parts: [{ item: "1212017_20170113", file: "شاهد على العصر  مع الصحفى اسماعيل النقيب تقديم عمر بطيشة  12-1-2017.mp3", dur: 2536, title: "الجزء 1" }, { item: "2_20200915_202009", file: "شاهد على العصر ـ إسماعيل النقيب 2.mp3", dur: 2616, title: "الجزء 2" }] },
  { n: 10, title: "الشيخ جاد الحق علي جاد الحق", singer: "", parts: [{ item: "2.flv", file: "شاهد على العصر - مع الشيخ جاد الحق شيخ الأزهر الشريف الأسبق.mp3", dur: 491 }] },
  { n: 11, title: "د. جمال بدوي", singer: "", parts: [{ item: "7890245", file: "شاهد على العصر ـ د. جمال بدوى 1.mp3", dur: 2757, title: "الجزء 1" }, { item: "7890246", file: "شاهد على العصر ـ د. جمال بدوى 2.mp3", dur: 2748, title: "الجزء 2" }] },
  { n: 12, title: "د. حامد زهران", singer: "", parts: [{ item: "1_20200412_20200412_0535", file: "شاهد على العصر ـ د. حامد زهران 1.mp3", dur: 2711, title: "الجزء 1" }, { item: "2_20200412_20200412", file: "شاهد على العصر ـ د. حامد زهران 2.mp3", dur: 2709, title: "الجزء 2" }] },
  { n: 13, title: "حسن فتحي", singer: "", parts: [{ item: "01._20190731_20190731_1722", file: "08. البرنامج الإذاعي׃ شاهد على العصر ˖˖ حسن فتحي.mp3", dur: 2494 }] },
  { n: 14, title: "خالد محيي الدين", singer: "", parts: [{ item: "890456", file: "شاهد على العصر ـ خالد محيى الدين 1.mp3", dur: 2650, title: "الجزء 1" }, { item: "234678", file: "شاهد على العصر ـ خالد محيى الدين 2.mp3", dur: 2898, title: "الجزء 2" }] },
  { n: 15, title: "دريد لحام", singer: "", parts: [{ item: "01._20190731_20190731_1722", file: "09. البرنامج الإذاعي׃ شاهد على العصر ˖˖ دريد لحام.mp3", dur: 1192 }] },
  { n: 16, title: "د. رفعت المحجوب", singer: "", parts: [{ item: "45678_201801", file: "شاهد على العصر ـ رفعت المحجوب 1.mp3", dur: 1936, title: "الجزء 1" }, { item: "5455436", file: "شاهد على العصر ـ رفعت المحجوب 2.mp3", dur: 2728, title: "الجزء 2" }] },
  { n: 17, title: "زكي نجيب محمود", singer: "", parts: [{ item: "201801_20180115", file: "1 -  ذكي نجيب محمود.mp3", dur: 3117 }] },
  { n: 18, title: "سعد الدين وهبة", singer: "", parts: [{ item: "1642017_20170427", file: "شاهد على العصر  - الكاتب سعد الدين وهبة  16-4-2017.mp3", dur: 2676 }] },
  { n: 19, title: "سمير سرحان", singer: "", parts: [{ item: "20200105_20200105_0545", file: "شاهد على العصر ـ سمير سرحان.mp3", dur: 2642 }] },
  { n: 20, title: "د. سيد الفولي", singer: "", parts: [{ item: "20200301_20200301_0527", file: "شاهد على العصر ـ د. سيد الفولى.mp3", dur: 2567 }] },
  { n: 21, title: "سيد مرعي", singer: "", parts: [{ item: "1_20211126", file: "شاهد على العصر ـ سيد مرعى 1.mp3", dur: 3796, title: "الجزء 1" }, { item: "2_20211126", file: "شاهد على العصر ـ سيد مرعى 2.mp3", dur: 1829, title: "الجزء 2" }] },
  { n: 22, title: "صلاح حافظ", singer: "", parts: [{ item: "20200322_20200322_0544", file: "شاهد على العصر ـ صلاح حافظ.mp3", dur: 2737 }] },
  { n: 23, title: "صلاح طاهر", singer: "", parts: [{ item: "01._20190731_20190731_1722", file: "11. البرنامج الإذاعي׃ شاهد على العصر ˖˖ صلاح طاهر.mp3", dur: 884 }] },
  { n: 24, title: "طاهر أبو فاشا", singer: "", parts: [{ item: "28-2023_20230830", file: "الراديو صديقى( شاهد على العصر مع الشاعر طاهر ابو فاشا )  28 اغسطس 2023.mp3", dur: 2581 }] },
  { n: 25, title: "د. عائشة راتب", singer: "", parts: [{ item: "567845", file: "شاهد على العصر ـ د. عائشة راتب 1.mp3", dur: 2718, title: "الجزء 1" }, { item: "765432", file: "شاهد على العصر ـ د. عائشة راتب 2.mp3", dur: 2726, title: "الجزء 2" }] },
  { n: 26, title: "عبد الرحمن الأبنودي", singer: "", parts: [{ item: "6789045", file: "شاهد على العصر ـ عبد الرحمن الأبنودى 1.mp3", dur: 2782, title: "الجزء 1" }, { item: "4532167", file: "شاهد على العصر ـ عبد الرحمن الأبنودى 2.mp3", dur: 2801, title: "الجزء 2" }] },
  { n: 27, title: "عبد الرحمن الشرقاوي", singer: "", parts: [{ item: "01._20190731_20190731_1722", file: "15. البرنامج الإذاعي׃ شاهد على العصر ˖˖ عبد الرحمن الشرقاوي.mp3", dur: 954 }] },
  { n: 28, title: "عبد الرزاق صدقي", singer: "", parts: [{ item: "20200419_20200419_0557", file: "شاهد على العصر ـ عبد الرزاق صدقى.mp3", dur: 3343 }] },
  { n: 29, title: "د. عبد المنعم النمر", singer: "", parts: [{ item: "2.flv", file: "شاهد على العصر - مع الدكتور عبد المنعم النمر وزير الأوقاف الأسبق.mp3", dur: 533 }] },
  { n: 30, title: "د. عبد الوهاب المسيري", singer: "", parts: [{ item: "mohamedasfour96_yahoo_3679", file: "شاهد على العصر ـ د. عبد الوهاب المسيرى 1.mp3", dur: 2869 }] },
  { n: 31, title: "فاتن حمامة", singer: "", parts: [{ item: "19-2025", file: "شاهد على العصر ـ (عمر بطيشة) يحاور (فاتن حمامة) ـ برنامج (من كنوز الإذاعة) ـ 19 يناير 2025.mp3", dur: 1928 }] },
  { n: 32, title: "فاروق جويدة", singer: "", parts: [{ item: "45278", file: "شاهد على العصر ـ فاروق جويدة 1.mp3", dur: 2678, title: "الجزء 1" }, { item: "67954", file: "شاهد على العصر ـ فاروق جويدة 2.mp3", dur: 2801, title: "الجزء 2" }] },
  { n: 33, title: "فاروق خورشيد", singer: "", parts: [{ item: "01._20190731_20190731_1722", file: "14. البرنامج الإذاعي׃ شاهد على العصر ˖˖ فاروق خورشيد.mp3", dur: 766 }] },
  { n: 34, title: "د. كمال أبو المجد", singer: "", parts: [{ item: "45689", file: "شاهد على العصر ـ كمال أبو المجد 1.mp3", dur: 1912, title: "الجزء 1" }, { item: "678900", file: "شاهد على العصر ـ كمال أبو المجد 2.mp3", dur: 1998, title: "الجزء 2" }] },
  { n: 35, title: "د. لطيفة الزيات", singer: "", parts: [{ item: "798054", file: "شاهد على العصر ـ لطيفة الزيات.mp3", dur: 2707 }] },
  { n: 36, title: "لويس جريس", singer: "", parts: [{ item: "2132020_20200328", file: "شاهد على العصر ( الكاتب الصحفى لويس جريس ) 21-3-2020.mp3", dur: 2695 }] },
  { n: 37, title: "د. لويس عوض", singer: "", parts: [{ item: "yuip989", file: "شاهد على العصر ـ لويس عوض.mp3", dur: 2719 }] },
  { n: 38, title: "الشيخ محمد الغزالي", singer: "", parts: [{ item: "2.flv", file: "شاهد على العصر 1  الشيخ محمد الغزالي.mp3", dur: 2437, title: "الجزء 1" }, { item: "2.flv", file: "شــــــــــــــاهد على العصر 2.flv.mp3", dur: 2860, title: "الجزء 2" }] },
  { n: 39, title: "محمد عبد الوهاب", singer: "", parts: [{ item: "01._20190731_20190731_1722", file: "03. البرنامج الإذاعي׃ شاهد على العصر ˖˖ محمد عبد الوهاب.mp3", dur: 863 }] },
  { n: 40, title: "د. محمد علي محجوب", singer: "", parts: [{ item: "20200216_20200216_0338", file: "شاهد على العصر ـ محمد على محجوب.mp3", dur: 2700 }] },
  { n: 41, title: "محمد لطفي عبد الخالق", singer: "", parts: [{ item: "20200119_20200119_0428", file: "شاهد على العصر ـ محمد لطفى عبد الخالق.mp3", dur: 2655 }] },
  { n: 42, title: "الشيخ محمد متولي الشعراوي", singer: "", parts: [{ item: "01._20190731_20190731_1722", file: "13. البرنامج الإذاعي׃ شاهد على العصر ˖˖ محمد متولي الشعراوي.mp3", dur: 1210 }] },
  { n: 43, title: "محمد محمود شعبان", singer: "", parts: [{ item: "20200329_20200329_0452", file: "شاهد على العصر ـ محمد محمود شعبان.mp3", dur: 2662 }] },
  { n: 44, title: "محمود سالم", singer: "", parts: [{ item: "1_20200405_202004", file: "شاهد على العصر ـ محمود سالم 1.mp3", dur: 2644, title: "الجزء 1" }, { item: "2_20200405", file: "شاهد على العصر ـ محمود سالم 2.mp3", dur: 2712, title: "الجزء 2" }] },
  { n: 45, title: "مصطفى أمين", singer: "", parts: [{ item: "67904", file: "شاهد على العصر ـ مصطفى أمين.mp3", dur: 3598 }] },
  { n: 46, title: "د. مصطفى محمود", singer: "", parts: [{ item: "01._20190731_20190731_1722", file: "12. البرنامج الإذاعي׃ شاهد على العصر ˖˖ مصطفى محمود.mp3", dur: 826 }] },
  { n: 47, title: "مفيدة عبد الرحمن", singer: "", parts: [{ item: "4579054", file: "شاهد على العصر ـ مفيدة عبد الرحمن 1.mp3", dur: 1967, title: "الجزء 1" }, { item: "789543", file: "شاهد على العصر ـ مفيدة عبد الرحمن 2.mp3", dur: 1901, title: "الجزء 2" }] },
  { n: 48, title: "نجيب محفوظ", singer: "", parts: [{ item: "2712018_201801", file: "شاهد على العصر ( نجيب محفوظ ) 27-1-2018.mp3", dur: 3360 }] },
  { n: 49, title: "د. يحيى الرخاوي", singer: "", parts: [{ item: "20240126_20240126_0732", file: "شاهد على العصر ـ عمر بطيشة ـ د. يحيى الرخاوى.mp3", dur: 842 }] },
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
});

export const COLLECTIONS = { october: OCTOBER, wataniyat: WATANIYAT, laugh: LAUGH, zekrayat: ZEKRAYAT, shahed: SHAHED, jahin: JAHIN, tasgeelat: TASGEELAT } as const;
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
