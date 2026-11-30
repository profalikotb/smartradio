import type { Artist } from "./artists";

const SURAH_COUNT = { one: "سورة واحدة", two: "سورتان", few: "سور", many: "سورة" };
const SONG_COUNT = { one: "أغنية واحدة", two: "أغنيتان", few: "أغانٍ", many: "أغنية" };

/** Arabic wording of a section: songs (singers) or recitations (Quran reciters). */
export function wordsOf(a: Artist) {
  return a.quran
    ? { tab: "التلاوات", lib: "التلاوات", search: "ابحث باسم السورة…", searchLabel: "بحث في التلاوات", count: SURAH_COUNT, one: "تلاوة", next: "تلاوة جديدة", all: "كل التلاوات", last: "آخر تلاوة", missing: "التلاوة غير موجودة في المكتبة الحالية", contTitle: "الاستماع المتصل – تلاوة بعد تلاوة", contDesc: "كل تلاوات المكتبة بترتيب عشوائي، تلاوة بعد تلاوة بلا توقف، ويُحفظ موضعك في كل تلاوة. ليست بثًا مباشرًا.", en: { tab: "Recitations", search: "Search surahs…", count: "surahs", all: "← All recitations", next: "New recitation", cont: "Continuous — recitation after recitation" } }
    : { tab: "الأغاني", lib: "الأغاني", search: "ابحث باسم الأغنية…", searchLabel: "بحث في الأغاني", count: SONG_COUNT, one: "أغنية", next: "أغنية جديدة", all: "كل الأغاني", last: "آخر أغنية", missing: "الأغنية غير موجودة في المكتبة الحالية", contTitle: "الاستماع المتصل – أغنية بعد أغنية", contDesc: "كل أغاني المكتبة بترتيب عشوائي، أغنية بعد أغنية بلا توقف، ويُحفظ موضعك في كل أغنية. ليست بثًا مباشرًا.", en: { tab: "Songs", search: "Search songs…", count: "songs", all: "← All songs", next: "New song", cont: "Continuous — song after song" } };
}
