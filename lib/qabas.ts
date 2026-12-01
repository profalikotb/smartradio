"use client";
import { createProgressStore, setLast, type TafsirProgress } from "./tafsir/progress";

/**
 * «قبس من نور النبوة» — إذاعة القرآن الكريم من القاهرة (برنامج تراثي).
 *
 * Playback stays on the station's own site: misrquran.gov.eg streams each episode as signed,
 * per-session HLS (webvideocore CDN), so there is no stable audio URL to keep here. This section
 * is an index + tracker: every row opens the official episode page, and opening / "heard" marks
 * are stored on this device like every other section.
 *
 * Presenter is as credited on the station's site ("تسجيلات أخرى" cards); "" = not credited there.
 * Snapshot of the programme page: 01/12/2026 — 31 episodes.
 */

export const QABAS_PROGRAMME_URL = "https://misrquran.gov.eg/programmes/details/592c26bf-dfec-4020-939f-3157b7c0c334";
export const QABAS_EPISODE_BASE = "https://misrquran.gov.eg/episodedetails/";
export const FAWZI = "د. فوزي خليل";

export interface QabasEpisode {
  n: number;
  id: string; // misrquran episode UUID
  title: string;
  presenter: string; // "" = غير مذكور على الموقع
  prep?: string; // إعداد
}

export const QABAS_EPISODES: QabasEpisode[] = [
  { n: 1, id: "b5e3f5a4-2ee7-42e3-8e42-1d29eac9737b", title: "قصة إسلام الصحابي عَدي بن حاتم", presenter: FAWZI },
  { n: 2, id: "4d918527-90c3-4ac0-8c6d-e2316305c0b1", title: "أمرنا رسول الله ﷺ بسبع ونهانا عن سبع", presenter: FAWZI },
  { n: 3, id: "1d24ec36-5ba0-45cb-86ab-476256524074", title: "أبو هريرة رضي الله عنه.. أشهر الرواة وسيد الحفاظ", presenter: "السيد صالح" },
  { n: 4, id: "f6bbd07b-96a4-425c-94d0-5f31da869a81", title: "دواء المبطون بالعسل فيه شفاء للناس", presenter: "" },
  { n: 5, id: "9b840042-6c85-4143-b5d8-6795bb28096f", title: "أحكام العقيقة", presenter: FAWZI },
  { n: 6, id: "e29d21e9-7a7e-40ab-b3b4-8f6c08962f3a", title: "آداب المجلس والجليس", presenter: FAWZI },
  { n: 7, id: "c32011b0-c32e-4084-a612-3f9a7eb24386", title: "آداب الصيام وأجره العظيم", presenter: "كمال النجار" },
  { n: 8, id: "5d66fb31-db58-4550-b233-e39d196afca2", title: "صلة الرحم وأجرها الكبير وشأنها العظيم عند الله", presenter: FAWZI, prep: "الشيخ عبد الغفار ياسين" },
  { n: 9, id: "8540ce90-6391-45ac-82ee-fe441df09500", title: "ضرورة الحج بمال حلال", presenter: "" },
  { n: 10, id: "385eff6b-3ac3-4c56-8a0b-42a64c388b82", title: "باب استحباب السلام", presenter: FAWZI },
  { n: 11, id: "c35c4d9d-0587-4f5d-8e59-9f5d57c7248c", title: "التبشير بقدوم رمضان", presenter: FAWZI, prep: "الشيخ محمد صابر البرديسي" },
  { n: 12, id: "e889d9ee-0a18-46d0-9458-65690f894397", title: "فضل الصيام", presenter: FAWZI, prep: "الشيخ علي عبد المقصود" },
  { n: 13, id: "63e2a03e-00e1-4142-8cc5-cf58184c0a37", title: "الحيلة والخداع في الحرب", presenter: "" },
  { n: 14, id: "7f4181fc-1869-4280-b1fb-93919338fac4", title: "ستر الله تعالى على عبده في الدنيا والآخرة", presenter: "" },
  { n: 15, id: "181c6f33-c658-4181-93de-aace1c918f58", title: "عناية الله تعالى بهذه الأمة والتسليم لقضاء الله", presenter: FAWZI, prep: "الشيخ محمد صابر البرديسي" },
  { n: 16, id: "80347192-0234-46e9-b565-3c42645147ca", title: "انتقال النبي الكريم إلى الرفيق الأعلى", presenter: FAWZI },
  { n: 17, id: "cd9c9090-31f2-4bed-948e-e9564620728e", title: "أوجبت الشريعة على الرجل العدل بين زوجاته", presenter: "" },
  { n: 18, id: "bce99a09-4823-41a6-8aa8-45276dce9020", title: "وجوب التعاون على البر والتقوى", presenter: "كمال النجار" },
  { n: 19, id: "30e06a4c-b8b5-42ec-b29f-5eec04221824", title: "صفة الرسول ﷺ في التوراة", presenter: "" },
  { n: 20, id: "9116a644-4149-4ce6-8611-76461affda67", title: "من باب زيارة أهل الخير ومجالستهم وصحبتهم ومحبتهم", presenter: "السيد صالح" },
  { n: 21, id: "4a547902-1d87-46b4-adf2-ead0bdf538a0", title: "كيف تتحلل من مظلمة الخلق", presenter: FAWZI, prep: "د. حسن شداد" },
  { n: 22, id: "aa7b9a52-28a9-4fc5-80d2-a85e0adfa6f6", title: "الصبر على البلاء والرضا بالقضاء", presenter: FAWZI, prep: "الشيخ محمد صابر البرديسي" },
  { n: 23, id: "104ab0ab-8a0f-4335-a4a6-84985068b8ba", title: "الواجب على من جلس في الطريق أن يعطي الطريق حقه", presenter: "شحاتة العرابي" },
  { n: 24, id: "57458d5e-df2f-4f38-aa14-a750dbffc019", title: "العدل والرحمة في معاملة الرسول لزوجاته", presenter: FAWZI },
  { n: 25, id: "09fcf50b-4a42-4583-b03c-59fd0dfc046f", title: "أنبياء الله جميعهم إخوة في الدين وإن اختلفت شرائعهم", presenter: FAWZI },
  { n: 26, id: "b06bfc5c-371d-477f-ba2b-e2b1ba761784", title: "محبة النبي ﷺ من أصول الإيمان", presenter: "عبد العزيز سلطان" },
  { n: 27, id: "277086a6-612a-47ea-ae78-26933b6aebed", title: "الحث على الإنفاق على الأقارب وصلة الرحم", presenter: "كمال النجار" },
  { n: 28, id: "1e70cbec-c7b5-46c0-ab1b-378a0f7a4110", title: "قضاء الحكم بين الناس في وقائع قصها النبي ﷺ عمن قبلنا", presenter: "كمال النجار" },
  { n: 29, id: "d3e127ac-871e-47c5-8d82-9233e9c034b0", title: "الحلم وضبط النفس عند الغضب", presenter: "" },
  { n: 30, id: "0e1875c3-866c-4a91-95d3-1fef586822b8", title: "فضل الكسب من عمل اليد", presenter: "شحاتة العرابي" },
  { n: 31, id: "ffe53a66-9dd7-4693-bc49-ec635acfc94d", title: "أهمية الإكثار من الاستغفار والتوبة", presenter: "" },
];

/** Presenter chips, in display order (unknown last). */
export const QABAS_PRESENTERS = [FAWZI, "كمال النجار", "السيد صالح", "شحاتة العرابي", "عبد العزيز سلطان"] as const;
export const UNKNOWN_PRESENTER = "?";

export const qabasUrl = (e: QabasEpisode) => QABAS_EPISODE_BASE + e.id;
export const qabasKey = (e: QabasEpisode) => `qabas:${e.id}`;
export const qabasStore = createProgressStore("smartradio.qabas.v1", "qabas");

/** Pure: record that an episode was opened (becomes "last"). */
export function markOpened(p: TafsirProgress, e: QabasEpisode, at = Date.now()): TafsirProgress {
  const k = qabasKey(e);
  const prev = p.episodes[k];
  const withEp = { ...p, episodes: { ...p.episodes, [k]: { pos: 0, dur: 0, done: prev?.done ?? false, at } } };
  return setLast(withEp, { stationId: "qabas", surah: 0, key: k, episodeId: k, index: e.n - 1, pos: 0, at });
}

/** Pure: toggle the "heard" mark. */
export function toggleHeard(p: TafsirProgress, e: QabasEpisode, at = Date.now()): TafsirProgress {
  const k = qabasKey(e);
  const prev = p.episodes[k];
  return { ...p, episodes: { ...p.episodes, [k]: { pos: 0, dur: 0, at: prev?.at ?? at, done: !prev?.done } } };
}

export const episodeOfKey = (k: string) => QABAS_EPISODES.find((e) => qabasKey(e) === k);

