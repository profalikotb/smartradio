import { normalize } from "../search/normalize";

/**
 * Umm Kulthum library, built from Internet Archive items. Every audio file becomes a *version* of a
 * song (studio recording or a dated concert); versions of the same song are grouped together.
 * Pure functions: shared by the API route and the tests.
 */

export interface UmmSource {
  key: string;
  item: string;
  name: string;
  url: string;
  /** How to label versions from this item when the file name says nothing more. */
  kind: "studio" | "concert" | "mixed";
  /** Take only matching files from this item (a single song from a mixed upload). */
  only?: RegExp;
  /** Title to give the matched file(s) (when the upload's own title is untidy). */
  title?: string;
}

export const UMM_SOURCES: UmmSource[] = [
  { key: "ward2u", item: "ward2u_06", name: "Internet Archive — جميع أغاني أم كلثوم", url: "https://archive.org/details/ward2u_06", kind: "mixed" },
  { key: "studio", item: "omkolthoum", name: "Internet Archive — أغاني أم كلثوم (تسجيلات استوديو)", url: "https://archive.org/details/omkolthoum", kind: "studio" },
  { key: "concerts", item: "51970", name: "Internet Archive — المجموعة الكاملة لأغاني أم كلثوم (حفلات)", url: "https://archive.org/details/51970", kind: "concert" },
  { key: "all", item: "Um-Kalthoum", name: "Internet Archive — Um Kalthoum, All Songs", url: "https://archive.org/details/Um-Kalthoum", kind: "mixed" },
];

export interface Version {
  /** Stable id "<item>/<file>" — saved listening progress is keyed by it. */
  id: string;
  songKey: string;
  songTitle: string;
  /** e.g. «تسجيل استوديو», «حفلة 25 مارس 1965» */
  label: string;
  /** Full display title for the player and lock screen. */
  title: string;
  audioUrl: string;
  duration: number;
  year?: number;
  sourceKey: string;
  sourceName: string;
  sourceUrl: string;
}

export interface Song {
  key: string;
  title: string;
  /** true when the title is Arabic (false = only a Latin transliteration was available). */
  arabic: boolean;
  versions: Version[];
}

export interface Library {
  generatedAt: string;
  sources: { key: string; name: string; url: string; ok: boolean; files: number }[];
  songs: Song[];
}

export interface IaFile {
  name: string;
  source?: string;
  format?: string;
  title?: string;
  length?: string;
  /** For a derivative (e.g. "VBR MP3"), the original file it was made from. */
  original?: string;
}

/** Latin transliterations seen in the archive items → Arabic song titles. */
const TRANSLIT: [string, string[]][] = [
  ["الأطلال", ["al atlal", "el atlal", "alatilal", "atlal", "al-atlal"]],
  ["ألف ليلة وليلة", ["alf layla", "alf lela we lela", "alf leila wa leila", "alf leila", "alf lela"]],
  ["أغدًا ألقاك", ["aghadan alqak", "aghad alqaq", "aghdaan alqak", "aghadan alqaak", "aghadan al2ak"]],
  ["أقبل الليل", ["aqbal ellayl", "aqbil allayl", "akbal el leil", "aqbal el layl"]],
  ["أمل حياتي", ["amal hayati", "amul hayati", "amal hayaty"]],
  ["أنساك", ["ansak"]],
  ["أراك عصي الدمع", ["arak assy al damey", "arak asy el dam3", "araka asiya al dam3"]],
  ["بعيد عنك", ["baeed annak", "baeid eank", "ba3id 3anak", "baeed anak"]],
  ["ودارت الأيام", ["daret el ayam", "wadarat al ayam", "w daret el ayam", "we daret el ayam"]],
  ["الحب كله", ["elhob koloh", "alhabu kulh", "el hob kollo", "elhob kolloh"]],
  ["إنت الحب", ["enta el hobb", "enta el hob", "inta el hob"]],
  ["إنت عمري", ["enta omry", "iint eumry", "enta omri", "inta omri"]],
  ["اسأل روحك", ["esaal ro7ak", "esal rohak", "isal rohak", "esaal rohak"]],
  ["فكروني", ["fakarouni", "fakruni", "fakarony", "fakaroni"]],
  ["فات الميعاد", ["fat el maad", "fat almiead", "fat el mi3ad", "fat el meaad"]],
  ["حكم علينا الهوى", ["hakam aleena el hawa", "hakam alina el hawa"]],
  ["هذه ليلتي", ["hathehi laylati", "hazihi laylati", "hazehi lailati"]],
  ["القلب يعشق كل جميل", ["alqalb ye3shaq kol gameel", "el alb ye3sha2 kol gamil", "alqalb yaashaq kol gameel"]],
  ["جددت حبك ليه", ["gaddet hobak", "gadet hobak", "gadedt hobak"]],
  ["حديث الروح", ["hadeeth el roh", "hadith alruwh", "hadith el roh"]],
  ["غريب على باب الرجاء", ["ghareeb ala bab al ragaa"]],
  ["حب إيه", ["hob eh", "hob eih"]],
  ["أغار من نسمة الجنوب", ["aghar men nesmat al janoub", "aghar men nesmet el ganoub"]],
  ["ليلة حب", ["leilet hob", "lelat hob", "laylat hob"]],
  ["للصبر حدود", ["lelsabr hedod", "lel sabr hedoud", "lilsabr hodood"]],
  ["لسه فاكر", ["lessa faker", "lisah fakir", "lessa fakir"]],
  ["من أجل عينيك", ["men agl aynik", "min agl aynayk"]],
  ["ظلموني الناس", ["zalamony el nas", "zalamouni el nas"]],
  ["ظلمنا الحب", ["zalmna el hob", "zalamna el hob"]],
  ["ذكريات", ["zekreat", "zekryat", "dhikriat", "zekrayat"]],
  ["ثورة الشك", ["thawrat alshaki", "thawret el shak", "sawret el shak"]],
  ["سيرة الحب", ["sirat alhab", "seret el hob", "sirat el hob"]],
  ["يا مسهرني", ["ya musaharni", "ya mesaharni", "ya msaharny"]],
  ["رباعيات الخيام", ["rubaeyat alkhiam", "robaiyat el khayam", "rubaiyat al khayyam"]],
  ["دليلي احتار", ["dalili iihtar", "dalili ehtar", "dalily ehtar"]],
  ["أقول لك إيه عن الشوق", ["aqwlk iyh ean alshuwq", "a2olak eh"]],
  ["هو صحيح الهوى غلاب", ["howa sahih el hawa ghalab"]],
  ["الأولة في الغرام", ["el awela fel gharam", "alawla fi algharam"]],
  ["رق الحبيب", ["raq el habib", "ra2 el habib"]],
  ["مصر التي في خاطري", ["masr elly fi khatry", "masr allati fi khatiri"]],
  ["يا ظالمني", ["ya zalemny", "ya zalemni"]],
  ["حيرت قلبي معاك", ["hayart albi maak", "hayart qalbi ma3ak"]],
  ["الآهات", ["el ahat", "al ahat"]],
  ["شمس الأصيل", ["shams el aseel", "shams al aseel"]],
  ["سهران لوحدي", ["sahran lewahdi", "sahran lwahdy"]],
  ["يا صباح الخير", ["ya sabah el kheir"]],
];

/** Abdel Halim Hafez: known titles (help split «اهواك حفل أضواء المدينة 1957» into song + concert). */
const HALIM_TITLES: [string, string[]][] = [
  ["قارئة الفنجان", ["qareat el fengan", "kariat el fingan", "qariat al finjan"]],
  ["أي دمعة حزن لا", ["ay damet hozn la", "ay dam3et 7ozn la"]],
  ["الوطن الأكبر", ["el watan el akbar", "al watan al akbar"]],
  ["أسمر يا أسمراني", ["asmar ya asmarani"]],
  ["زي الهوا", ["zay el hawa", "zay al hawa"]],
  ["سواح", ["sawah", "sawwah"]],
  ["موعود", ["mawood", "maw3oud", "mawoud"]],
  ["جانا الهوى", ["gana el hawa", "gana al hawa"]],
  ["على حسب وداد قلبي", ["ala hesb wedad", "3ala 7asab wedad"]],
  ["أهواك", ["ahwak", "ahwaak"]],
  ["صافيني مرة", ["safini marra", "safeeni mara"]],
  ["بتلوموني ليه", ["betlomoni leh", "betloumouni leh"]],
  ["الهوى هوايا", ["el hawa hawaya"]],
  ["أول مرة تحب يا قلبي", ["awel mara t7eb ya alby", "awel marra tehib ya albi"]],
  ["بيني وبينك إيه", ["beny w beink eh"]],
  ["كفاية نورك عليا", ["kefaya nourek alaya"]],
  ["يا مولعين بالسهر", ["ya mewal3een bel sahar"]],
  ["الماء والخضرة", ["el maa wel khodra"]],
  ["في يوم في شهر في سنة", ["fi yom fi shahr fi sana"]],
  ["فاتت جنبنا", ["fatet ganbena", "fatet gambena"]],
  ["رسالة من تحت الماء", ["resala men taht el maa", "risala min taht al maa"]],
  ["مداح القمر", ["maddah el amar", "madah el amar"]],
  ["حاول تفتكرني", ["hawel tefteker ni", "hawel teftekerni"]],
  ["نبتدي منين الحكاية", ["nebtedi menein el hekaya"]],
  ["لا تكذبي", ["la takzeby", "la takdhibi"]],
  ["توبة", ["toba", "tooba"]],
  ["بتقولي بكره", ["betolly bokra"]],
  ["جبار", ["gabbar", "gabar"]],
  ["حبك نار", ["habak nar", "hobak nar"]],
  ["خسارة خسارة", ["khosara khosara"]],
  ["قولي حاجة", ["olly haga", "oulli haga"]],
  ["وحياة قلبي وأفراحه", ["we hayat alby", "wehyat albi"]],
  ["بالأحضان", ["bel ahdan"]],
  ["الحلوة", ["el helwa"]],
  ["على قد الشوق", ["ala ad el shoq", "ala add el shouk"]],
  ["ضحك ولعب وجد وحب", ["dehk we leab"]],
  ["نار يا حبيبي نار", ["nar ya habibi nar"]],
  ["بحلم بيك", ["bahlam bik"]],
  ["عدى النهار", ["adda el nahar", "ada el nahar"]],
  ["المسيح", ["el maseeh", "al masih"]],
  ["صورة", ["soura", "sura"]],
  ["تخونوه", ["tekhonoh", "takhounou"]],
  ["ظلموه", ["zalamooh", "zalamouh"]],
  ["أنا لك على طول", ["ana lak ala tool"]],
  ["في يوم من الأيام", ["fi yom men el ayam"]],
  ["ليه تشغل بالك", ["leh teshghel balak"]],
  ["يا خلي القلب", ["ya khaly el alb"]],
  ["تخونوه", ["takhonoh"]],
  ["الليل", ["el leil", "al layl"]],
];

/** Fairuz: known titles + transliterations used by the archive uploads (e.g. "Fairouz-BhebakMaBaarif"). */
const FAIRUZ_TITLES: [string, string[]][] = [
  ["أعطني الناي وغنِّ", ["aateny el nay wa ghany", "aatini al nay", "aateni el nay"]],
  ["أحترف الحزن والانتظار", ["ahtarifou al houzna", "ahtarif el hozn"]],
  ["الله معك يا هوانا", ["alah maak ya hawana", "allah maak ya hawana"]],
  ["على جسر اللوزية", ["ala jisr el laouzieh", "ala jesr el lawzieh"]],
  ["بعدك على بالي", ["baadak ala bali", "ba3dak 3ala bali"]],
  ["بحبك ما بعرف", ["bhebak ma baarif", "b7ebak ma ba3ref"]],
  ["بكوخنا يا ابني", ["bkoukhna yabni", "bkokhna ya ebni"]],
  ["درج الورد", ["daraj el ward"]],
  ["بقطفلك بس", ["bakteflek bas", "ba2tefellak bass"]],
  ["بكرا بيجي نيسان", ["bokra byeji nisan"]],
  ["سألوني الناس", ["saalouni el nas", "sa2alouni el nas"]],
  ["شادي", ["shady", "shadi"]],
  ["زهرة المدائن", ["zahrat al madaen", "zahret el madayen"]],
  ["نسم علينا الهوى", ["nassam alayna el hawa", "nasam 3alayna el hawa"]],
  ["كيفك إنت", ["kifak enta", "keefak inta"]],
  ["سهار بعد سهار", ["sahar baad sahar"]],
  ["حبيتك بالصيف", ["habbaytak bel sayf", "7abaytak bel seif"]],
  ["قديش كان في ناس", ["addesh kan fi nas", "adeish kan fi nas"]],
  ["أنا لحبيبي", ["ana la habibi", "ana lahabibi"]],
  ["يا دارة دوري فينا", ["ya dara douri fina"]],
  ["نحنا والقمر جيران", ["nehna wel amar jiran", "nehna wel 2amar jiran"]],
  ["سكن الليل", ["sakana el layl", "sakan el leil"]],
  ["سنرجع يومًا", ["sanarjeou yawman", "sanarja3 yawman"]],
  ["شط إسكندرية", ["shatt eskendereya"]],
  ["يا أنا يا أنا", ["ya ana ya ana"]],
  ["ليالي الشمال الحزينة", ["layali el shamal el hazina"]],
  ["بيروت هل ذرفت", ["bairut hal zarafat", "beirut hal tharafat"]],
  ["الكويت", ["al kuwait", "el kuwait"]],
  ["دبكة لبنان", ["debka lebonan", "dabke lebnan"]],
  ["بكتب اسمك يا حبيبي", ["bektob esmak", "bektoub esmak", "biktob ismak", "bektob esmak ya habibi"]],
  ["راجعين يا هوى", ["ragaen ya hawa", "rajeen ya hawa", "rajeen ya hawa"]],
  ["أسامينا", ["asamina", "asameena"]],
  ["وحدون", ["wahdon", "wehdon", "wahdun"]],
  ["يا مارق عالطواحين", ["ya mareq al tawahin", "ya mari2 3al tawahin"]],
  ["زوروني كل سنة", ["zorouni kol sana", "zourouni koll sana"]],
  ["ليل بترجع يا ليل", ["leil btrjaa ya leil"]],
  ["يوم ويومين", ["yom w yomein", "yawm w yawmein"]],
  ["سألتك حبيبي", ["saaltak habibi", "sa2altak 7abibi"]],
  ["أنا عندي حنين", ["ana indi haneen", "ana 3endi 7anin"]],
  ["حبيتك تنسيت النوم", ["habbaytak tnassayt el nom"]],
  ["سلم لي عليه", ["sallimleh alayh", "sallemli alayh"]],
  ["شهر أيلول", ["shahr aylul", "aylul"]],
  ["ورقه الأصفر", ["war2o el asfar", "waraqo al asfar"]],
  ["صباح ومسا", ["sabah wu masaa", "sabah w masa"]],
  ["رجعت الشتوية", ["rejaet el shatwiyeh", "raj3et el shitwiyye"]],
  ["كنا نتلاقى", ["konna netlaka", "kenna netla2a"]],
  ["يا ريت منن", ["ya rayt mennon", "ya reit minnon"]],
  ["يا طير", ["ya tayr", "ya teir"]],
];

/** How one artist's archive files are read: titles, name prefixes to strip, files that are not songs. */
export interface ParseOpts {
  translit: [string, string[]][];
  stripPrefix: RegExp;
  exclude: RegExp;
  /** Extra text removed anywhere in a name (album tags like «أغاني الحنين», "( Fairuz )"). */
  cleanup?: RegExp;
  /** Re-group an identified title (e.g. recitations → their surah). */
  group?: (title: string) => { song: string; detail: string } | null;
  /** Sort key for the song list (default: alphabetical). */
  order?: (songTitle: string) => number;
  /** Several sources hold the same recordings: drop a version within this many seconds of one already kept (same song). */
  dedupeSeconds?: number;
  /** Pass titles the song parser rejects straight to `group` (Quran libraries with Latin surah names). */
  groupRawTitles?: boolean;
  /** Repair Windows-1256 Arabic titles that were stored as Latin-1 («ÓæÑÉ» → «سورة»). */
  fixMojibake?: boolean;
}

const CP1256_HI = "€پ‚ƒ„…†‡ˆ‰ٹ‹Œچژڈگ‘’“”•–—ک™ڑ›œ‌‍ں ،¢£¤¥¦§¨©ھ«¬­®¯°±²³´µ¶·¸¹؛»¼½¾؟ہءآأؤإئابةتثجحخدذرزسشصض×طظعغـفقكàلâمنهوçèéêëىيîïًٌٍَôُِ÷ّùْûüژ‏ے";
/** «ÓæÑÉ ÇáäãÜá» (cp1256 bytes read as Latin-1) → «سورة النمل»; other text unchanged. */
export function fixMojibake(s: string): string {
  if (!/[ÀÁÂÃÄÅÆÇÈÉÊËÌÍÎÏÐÑÒÓÔÕÖØÙÚÛÜÝÞßáãäåæíïóõ]{2}/.test(s) || /[\u0600-\u06FF]/.test(s)) return s;
  let out = "";
  for (const ch of s) {
    const c = ch.charCodeAt(0);
    out += c >= 0x80 && c <= 0xff ? CP1256_HI[c - 0x80]! : ch;
  }
  return out;
}
export const UMM_PARSE: ParseOpts = { translit: TRANSLIT, stripPrefix: /^أم كلثوم\s*[-–—]\s*/, exclude: /qur'?an|quran|قرآن|قران/i };
export const HALIM_PARSE: ParseOpts = {
  translit: HALIM_TITLES,
  stripPrefix: /^(?:عبد\s*ال?حليم\s*حافظ|بد\s*الحليم\s*حافظ|العندليب|حليم|حافظ)\s*[.\-–—_:]*\s*/,
  // Interviews, talks and programmes are not songs.
  exclude: /حوار|برنامج|لقاء|يحكى|يحكي|يتعالج|يتعالح|مقابلة|حديث مع|حديث عن|interview|adil imam|qur'?an|قرآن/i,
};

export const FAIRUZ_PARSE: ParseOpts = {
  translit: FAIRUZ_TITLES,
  stripPrefix: /^(?:alarab[_\s]+)?(?:السيدة\s+)?(?:فيروز|fairou?z|fayrouz|feyrouz)\s*[.\-–—_:]*\s*/i,
  exclude: /the best of|تشكيلة|أجمل اغاني|اجمل اغاني|من جميع الألبومات|interview|حوار|لقاء/i,
  cleanup: /\(\s*fairou?z\s*\)|[اأ]غاني الحنين|\s+[-–—]?\s*فيروز\s*$|\s*\|.*$|\(MP3_\d+K\)|(?:^|\s)فيروز(?=\s|$)|\s*[-–—]?\s*تحميل\s*MP\s*3(?:[_\s]*\d+)?|_\d+$|^\s*Tarabyon\.com.*$/gi,
};

interface Compiled {
  bySkeleton: Map<string, string>;
  known: string[];
}
const compiled = new WeakMap<ParseOpts, Compiled>();
function compile(o: ParseOpts): Compiled {
  let c = compiled.get(o);
  if (!c) {
    const bySkeleton = new Map<string, string>();
    for (const [ar, variants] of o.translit) for (const v of variants) bySkeleton.set(skeleton(v), ar);
    const known = [...new Set(o.translit.map(([ar]) => ar))].sort((a, b) => normalize(b).length - normalize(a).length);
    compiled.set(o, (c = { bySkeleton, known }));
  }
  return c;
}

/** Consonant skeleton of a Latin transliteration: tolerant of vowel and spacing variants. */
export function skeleton(latin: string): string {
  return latin
    .toLowerCase()
    .replace(/[^a-z]/g, "")
    .replace(/[aeiouy]/g, "")
    .replace(/(.)\1+/g, "$1");
}


const isArabic = (s: string) => /[؀-ۿ]{2}/.test(s);
const MONTHS = /(يناير|جانفي|فبراير|فيفري|مارس|أبريل|ابريل|أفريل|افريل|مايو|ماي|يونيو|جوان|يوليو|جويلية|أغسطس|اغسطس|أوت|سبتمبر|أكتوبر|اكتوبر|نوفمبر|ديسمبر)/;

export function songKey(title: string): string {
  const n = normalize(title).replace(/\s+/g, " ").trim();
  let h = 5381;
  for (const ch of n) h = (Math.imul(h, 33) ^ ch.codePointAt(0)!) | 0;
  return (h >>> 0).toString(36);
}

/** Split an Arabic name like «أراك عصي الدمع 25 مارس 1965 الأزبكية» into song + version detail. */
export function splitArabic(name: string, opts: ParseOpts = UMM_PARSE): { song: string; detail: string } {
  const clean = name.replace(/\s+/g, " ").trim();
  const n = normalize(clean);
  for (const ar of compile(opts).known) {
    const k = normalize(ar);
    if (n.startsWith(k)) {
      // Cut the original string after the same number of words.
      const words = ar.split(" ").length;
      const parts = clean.split(" ");
      return { song: ar, detail: parts.slice(words).join(" ").replace(/^[-–—\s]+/, "").trim() };
    }
  }
  const m = /^(.*?)(?:\s*[-–—]\s*|\s+)(?=\d|حفل|حفله|حفلة|تسجيل|استوديو|ستوديو|نسخة|الوصلة)(.*)$/.exec(clean);
  if (m && m[1]!.trim().length >= 2) return { song: m[1]!.trim(), detail: m[2]!.trim() };
  return { song: clean, detail: "" };
}

function cleanBase(file: string): string {
  return file
    .split("/")
    .pop()!
    .replace(/\.mp3$/i, "")
    .replace(/^\s*\d{1,3}\s*[.\-_)]\s*/, "")
    .replace(/^(studio|ستوديو|استوديو)\s*[-_ ]\s*/i, "")
    .replace(/[_]+/g, " ")
    // «الهوى هوايا.تسجيل حفلة» → «الهوى هوايا - تسجيل حفلة»
    .replace(/(?<=[\u0600-\u06FF])\.+(?=[\u0600-\u06FF\s])/g, " - ")
    .replace(/^[-–—.\s]+|[-–—.\s]+$/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function parseSeconds(len?: string): number {
  if (!len) return 0;
  const v = len.includes(":") ? len.split(":").reduce((a, x) => a * 60 + Number(x), 0) : Number(len);
  return Number.isFinite(v) && v > 0 ? Math.round(v) : 0;
}

/** Title for one file: folder (Arabic) → distinctive Arabic metadata title → Arabic file name → known transliteration → Latin. */
export function identify(f: IaFile, titleCounts: Map<string, number>, opts: ParseOpts = UMM_PARSE): { song: string; arabic: boolean; detail: string } | null {
  let r = identifyRaw(f, titleCounts, opts);
  if (r && opts.cleanup && r.detail) r = { ...r, detail: r.detail.replace(opts.cleanup, " ").replace(/\s+/g, " ").replace(/^[-–—_\s]+|[-–—_\s]+$/g, "").trim() };
  if (!opts.group) return r;
  if (!r) {
    // Titles the song parser can't read («009 - At-Tawba»): let the grouper try the raw title.
    if (!opts.groupRawTitles) return null;
    const raw = (f.title || f.name.replace(/\.[a-z0-9]{2,5}$/i, "")).trim();
    if (!raw || opts.exclude.test(raw)) return null;
    const g0 = opts.group(raw);
    return g0 ? { ...g0, arabic: true } : null;
  }
  const g = opts.group(`${r.song} ${r.detail}`.trim());
  return g ? { ...g, arabic: true } : null;
}

function identifyRaw(f: IaFile, titleCounts: Map<string, number>, opts: ParseOpts): { song: string; arabic: boolean; detail: string } | null {
  const c = compile(opts);
  let base = cleanBase(f.name).replace(opts.stripPrefix, "").replace(opts.stripPrefix, "").trim();
  if (opts.cleanup) base = base.replace(opts.cleanup, " ").replace(/\s+/g, " ").replace(/^[-–—\s]+|[-–—\s]+$/g, "").trim();
  // "BhebakMaBaarif" → "Bhebak Ma Baarif" (CamelCase transliterations)
  if (!/\s/.test(base) && /[a-z][A-Z]/.test(base)) base = base.replace(/([a-z])([A-Z])/g, "$1 $2");
  if (opts.exclude.test(base) || opts.exclude.test(f.title ?? "")) return null; // not a song
  const folder = f.name.includes("/") ? f.name.split("/").slice(-2, -1)[0]!.trim() : "";
  if (folder && isArabic(folder)) {
    const s = splitArabic(folder.replace(opts.stripPrefix, ""), opts);
    const rest = isArabic(base) ? splitArabic(base, opts).detail || base.replace(folder, "").trim() : "";
    return { song: s.song, arabic: true, detail: rest };
  }
  const meta = f.title?.trim();
  if (meta && isArabic(meta) && (titleCounts.get(meta) ?? 0) <= 2) {
    const s = splitArabic(meta.replace(opts.stripPrefix, "").replace(/\(.*?\)/g, "").trim(), opts);
    return { song: s.song, arabic: true, detail: s.detail };
  }
  if (isArabic(base)) {
    const s = splitArabic(base, opts);
    return { song: s.song, arabic: true, detail: s.detail };
  }
  const versionNo = /\s*(\d+)\s*$/.exec(base)?.[1];
  const latin = base.replace(/\s*\d+\s*$/, "").trim();
  const ar = c.bySkeleton.get(skeleton(latin));
  if (ar) return { song: ar, arabic: true, detail: versionNo ? `نسخة ${versionNo}` : "" };
  if (!latin) return null;
  return { song: latin.replace(/\b\w/g, (c) => c.toUpperCase()), arabic: false, detail: versionNo ? `نسخة ${versionNo}` : "" };
}

function versionLabel(src: UmmSource, detail: string): string {
  if (detail) {
    if (/^\d/.test(detail) && MONTHS.test(detail)) return `حفلة ${detail}`;
    return detail;
  }
  return src.kind === "studio" ? "تسجيل استوديو" : src.kind === "concert" ? "تسجيل حفلة" : "تسجيل";
}

/**
 * Playable audio of an item: original MP3s, and for originals in other formats (WMA, OGG, WAV…)
 * the archive's own MP3 derivative of that file (plays on iPhone too).
 */
export function playableFiles(files: IaFile[]): IaFile[] {
  const out: IaFile[] = [];
  const audioExt = /\.(mp3|ogg|wma|wav|flac|m4a|aac|opus)$/i;
  for (const o of files) {
    if (o.source !== "original" || !audioExt.test(o.name)) continue;
    if (/\.mp3$/i.test(o.name)) {
      out.push(o);
      continue;
    }
    const d = files.find((x) => x.source === "derivative" && x.original === o.name && /\.mp3$/i.test(x.name) && /mp3/i.test(x.format ?? ""));
    if (d) out.push({ ...d, title: d.title ?? o.title, length: d.length ?? o.length });
  }
  return out;
}

export function buildLibrary(input: { source: UmmSource; files: IaFile[] | null }[], now = new Date(), opts: ParseOpts = UMM_PARSE): Library {
  const songs = new Map<string, Song>();
  const sources: Library["sources"] = [];
  for (const { source, files } of input) {
    const audio = playableFiles(files ?? []);
    sources.push({ key: source.key, name: source.name, url: source.url, ok: !!files, files: audio.length });
    const counts = new Map<string, number>();
    if (opts.fixMojibake) for (const f of audio) if (f.title) f.title = fixMojibake(f.title);
    for (const f of audio) if (f.title) counts.set(f.title.trim(), (counts.get(f.title.trim()) ?? 0) + 1);
    for (const f of audio) {
      const seconds = parseSeconds(f.length);
      if (seconds && seconds < 60) continue; // fragments / intros
      const idn = identify(f, counts, opts);
      if (!idn) continue;
      const key = songKey(idn.song);
      let song = songs.get(key);
      if (song && opts.dedupeSeconds && seconds && song.versions.some((v) => v.duration && Math.abs(v.duration - seconds) <= opts.dedupeSeconds!)) continue;
      if (!song) songs.set(key, (song = { key, title: idn.song, arabic: idn.arabic, versions: [] }));
      else if (!song.arabic && idn.arabic) Object.assign(song, { title: idn.song, arabic: true });
      const label = versionLabel(source, idn.detail);
      const year = Number(/\b(19[2-7]\d)\b/.exec(idn.detail)?.[1]) || undefined;
      song.versions.push({
        id: `${source.item}/${f.name}`,
        songKey: key,
        songTitle: idn.song,
        label,
        title: "",
        audioUrl: `https://archive.org/download/${source.item}/${f.name.split("/").map(encodeURIComponent).join("/")}`,
        duration: seconds,
        year,
        sourceKey: source.key,
        sourceName: source.name,
        sourceUrl: source.url,
      });
    }
  }
  const coll = new Intl.Collator("ar", { sensitivity: "base", numeric: true });
  const list = [...songs.values()];
  for (const s of list) {
    // Studio first, then concerts by year, then the rest.
    // Studio first, then a plain recording (no concert details — usually the original), then concerts by year.
    const rank = (v: Version) => (v.label === "تسجيل استوديو" ? 0 : v.label === "تسجيل" ? 0.5 : v.year ? 1 : 2);
    s.versions.sort((a, b) => rank(a) - rank(b) || (a.year ?? 0) - (b.year ?? 0) || coll.compare(a.label, b.label));
    for (const v of s.versions) v.title = `${s.title} — ${v.label}`;
  }
  const ord = opts.order;
  list.sort((a, b) => (ord ? ord(a.title) - ord(b.title) : 0) || Number(b.arabic) - Number(a.arabic) || coll.compare(a.title, b.title));
  return { generatedAt: now.toISOString(), sources, songs: list };
}

/** Display names for the player ids "<prefix>all" / "<prefix>my" / "<prefix>s:<key>" (songs registered at runtime). */
const names = new Map<string, string>();
const PREFIX_NAMES: Record<string, [string, string]> = { "umm:": ["أم كلثوم", "Umm Kulthum"], "halim:": ["عبد الحليم حافظ", "Abdel Halim Hafez"], "fairuz:": ["فيروز", "Fairuz"], "october:": ["أغاني نصر أكتوبر", "October 1973 songs"], "wataniyat:": ["وطنيات أم كلثوم وعبد الحليم وشادية", "Patriotic songs"], "laugh:": ["ساعة لقلبك", "Saa Le Albak"], "zekrayat:": ["حديث الذكريات", "Hadith El-Zekrayat"], "shahed:": ["شاهد على العصر", "Shahed Ala El-Asr"], "jahin:": ["صلاح جاهين", "Salah Jahin"], "tasgeelat:": ["تسجيلات من زمن فات", "Tasgeelat Men Zaman Fat"], "fattah:": ["عبد الفتاح مصطفى", "Abdel Fattah Mostafa"], "maktaba:": ["زيارة إلى مكتبة فلان", "Maktabet Folan"], "qutuf:": ["قطوف الأدب من كلام العرب", "Qutuf Al-Adab"], "serials:": ["المسلسلات الإذاعية", "Radio serials"], "qal:": ["قال الفيلسوف", "Qal El-Faylasouf"], "ghinaa:": ["البرامج الغنائية الإذاعية", "Radio song programmes"], "zakireen:": ["مع الذاكرين", "Ma'a Al-Zakireen"], "kelmeteen:": ["كلمتين وبس – فؤاد المهندس", "Kelmeteen W Bass"], "elmiman:": ["العلم والإيمان – د. مصطفى محمود", "Science and Faith"], "andalus:": ["الأندلس – د. راغب السرجاني", "Al-Andalus — El-Sergany"], "ibtihalat:": ["الابتهالات", "Ibtihalat"], "religious:": ["الأغاني الدينية", "Religious songs"], "minshawi1967:": ["المصحف المرتل الجديد – المنشاوي", "Minshawi 1967 murattal"], "husarykhatma:": ["ختمات الحصري المرتلة", "Husary khatmas"], "bannakhatma:": ["المصحف المرتل – البنا", "El-Banna murattal"], "arabic:": ["اللغة العربية", "Arabic language"], "olo:": ["أولو العزم", "Olu Al-Azm"], "thaqafi:": ["مسرحيات البرنامج الثاني", "Cultural Programme plays"], "refaat:": ["الشيخ محمد رفعت", "Sheikh Mohamed Refaat"], "behtimi:": ["الشيخ كامل يوسف البهتيمي", "Sheikh Kamel Youssef El-Behtimi"], "ismail:": ["الشيخ مصطفى إسماعيل", "Sheikh Mostafa Ismail"], "minshawi:": ["الشيخ محمد صديق المنشاوي", "Sheikh El-Minshawi"], "basit:": ["الشيخ عبد الباسط عبد الصمد", "Sheikh Abdul Basit"], "husary:": ["الشيخ محمود خليل الحصري", "Sheikh El-Husary"], "shoaisha:": ["الشيخ أبو العينين شعيشع", "Sheikh Shoaisha"] };
export function registerSongNames(lib: Library, prefix = "umm:") {
  for (const s of lib.songs) names.set(prefix + s.key, s.title);
}
export function ummName(id: string): { nameAr: string; nameEn: string } | null {
  const prefix = Object.keys(PREFIX_NAMES).find((p) => id.startsWith(p));
  if (!prefix) return null;
  const [ar, en] = PREFIX_NAMES[prefix]!;
  const rest = id.slice(prefix.length);
  if (rest === "all") return { nameAr: `${ar} – الاستماع المتصل`, nameEn: `${en} — continuous` };
  if (rest === "my") return { nameAr: `${ar} – ملفاتي`, nameEn: `${en} — my files` };
  const t = names.get(prefix + rest.slice(2));
  return { nameAr: t ? `${ar} – ${t}` : ar, nameEn: t ? `${en} — ${t}` : en };
}
export const artistName = ummName;
