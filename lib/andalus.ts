"use client";
import { createCollection, type ColSong } from "./collections";

/** «الأندلس من الفتح إلى السقوط» — د. راغب السرجاني: the complete 12-lecture series. */
export const ANDALUS_SONGS: ColSong[] = [
  { n: 1, title: "الطريق إلى الأندلس", singer: "", note: "المحاضرة 1 من 12", parts: [{ item: "AndalosR-QN", file: "-1الطريق الى الأندلس.mp3", dur: 3295 }] },
  { n: 2, title: "عهد الفتح الإسلامي", singer: "", note: "المحاضرة 2 من 12", parts: [{ item: "AndalosR-QN", file: "02-عهد الفتح الاسلامي.mp3", dur: 3390 }] },
  { n: 3, title: "عهد الولاة", singer: "", note: "المحاضرة 3 من 12", parts: [{ item: "AndalosR-QN", file: "03-عهد الولاة.mp3", dur: 3427 }] },
  { n: 4, title: "عبد الرحمن الداخل (صقر قريش)", singer: "", note: "المحاضرة 4 من 12", parts: [{ item: "AndalosR-QN", file: "-عبدالرحمن الداخل (صقر قريش)04.mp3", dur: 3564 }] },
  { n: 5, title: "الإمارة الأموية", singer: "", note: "المحاضرة 5 من 12", parts: [{ item: "AndalosR-QN", file: "-الإمارة الأموية05.mp3", dur: 3108 }] },
  { n: 6, title: "الخلافة الأموية", singer: "", note: "المحاضرة 6 من 12", parts: [{ item: "AndalosR-QN", file: "-الخلافة الأموية06.mp3", dur: 3333 }] },
  { n: 7, title: "عهد الدولة العامرية والفتنة", singer: "", note: "المحاضرة 7 من 12", parts: [{ item: "AndalosR-QN", file: "-عهد الولة العامرية والفتنة07.mp3", dur: 3430 }] },
  { n: 8, title: "عهد ملوك الطوائف", singer: "", note: "المحاضرة 8 من 12", parts: [{ item: "AndalosR-QN", file: "-عهد ملوك الطوائف08.mp3", dur: 3613 }] },
  { n: 9, title: "دولة المرابطين", singer: "", note: "المحاضرة 9 من 12", parts: [{ item: "AndalosR-QN", file: "-دولة المرابطين09.mp3", dur: 4315 }] },
  { n: 10, title: "بين المرابطين والموحدين", singer: "", note: "المحاضرة 10 من 12", parts: [{ item: "AndalosR-QN", file: "-بين المرابطين و الموحدين10.mp3", dur: 3449 }] },
  { n: 11, title: "دولة الموحدين", singer: "", note: "المحاضرة 11 من 12", parts: [{ item: "AndalosR-QN", file: "-دولة الموحدين11.mp3", dur: 4248 }] },
  { n: 12, title: "سقوط الأندلس", singer: "", note: "المحاضرة 12 من 12", parts: [{ item: "AndalosR-QN", file: "-سقوط الأندلس12.mp3", dur: 4595 }] },
];

export const ANDALUS = createCollection({
  slug: "andalus",
  route: "/andalus",
  prefix: "andalus:",
  item: "AndalosR-QN",
  file: () => "",
  titleAr: "الأندلس من الفتح إلى السقوط – د. راغب السرجاني",
  titleEn: "Al-Andalus from conquest to fall — Dr Ragheb El-Sergany",
  subAr: "السلسلة كاملة: 12 محاضرة (حوالي 12 ساعة)",
  subEn: "The complete series: 12 lectures",
  mark: "🕌",
  sourceNameAr: "أرشيف الإنترنت",
  storeKeys: ["smart-radio:andalus-progress:v1", "andalus-progress"],
  songs: ANDALUS_SONGS,
  category: "culture",
  unit: "episode",
});
