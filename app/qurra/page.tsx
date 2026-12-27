"use client";
import Link from "next/link";
import { ARTISTS, type ArtistSlug } from "@/lib/umm/artists";
import { CLIENTS } from "@/lib/umm/client";
import { useLang } from "@/lib/ui";

/** «كبار القرّاء»: one page for all the reciters' sections, most recently heard first. */
const ORDER: ArtistSlug[] = ["refaat", "ismail", "minshawi", "basit", "husary", "shoaisha", "behtimi"];

export default function QurraPage() {
  const ar = useLang() === "ar";
  const lasts = ORDER.map((k) => CLIENTS[k].store.use((p) => p.last?.at ?? 0)); // eslint-disable-line react-hooks/rules-of-hooks
  const list = ORDER.map((k, i) => ({ k, at: lasts[i] ?? 0 })).sort((a, b) => b.at - a.at || ORDER.indexOf(a.k) - ORDER.indexOf(b.k));
  return (
    <div className="page qurra-page">
      <header className="tafsir-head">
        <span className="umm-mark" aria-hidden>
          🕋
        </span>
        <div>
          <h1>{ar ? "كبار القرّاء" : "The great reciters"}</h1>
          <p className="tafsir-sub">{ar ? "التلاوات المجودة لأعلام دولة التلاوة المصرية · مرتبة حسب السورة" : "Mujawwad recitations of Egypt's great reciters, by surah"}</p>
        </div>
      </header>
      <ul className="qurra-list">
        <li>
          <Link href="/hifz" className="qurra-card artist-husary qurra-new">
            <span className="qurra-name">{ar ? "🔁 تكرار الآيات للحفظ – الشيخ الحصري" : "🔁 Ayah repetition — El-Husary"}</span>
            <span className="qurra-sub">{ar ? "آية آية مع عدد مرات التكرار ومهلة للترديد" : "Ayah by ayah, with repeats and a pause to repeat after him"}</span>
          </Link>
        </li>
        <li>
          <Link href="/banna-khatma" className="qurra-card artist-basit qurra-new">
            <span className="qurra-name">{ar ? "🆕 المصحف المرتل – الشيخ محمود علي البنا" : "🆕 El-Banna — complete murattal"}</span>
            <span className="qurra-sub">{ar ? "رواية حفص · نسخة الإذاعة المصرية بدون صدى · 114 سورة" : "Hafs, radio copy, 114 surahs"}</span>
          </Link>
        </li>
        <li>
          <Link href="/husary-khatma" className="qurra-card artist-husary qurra-new">
            <span className="qurra-name">{ar ? "🆕 ختمات الحصري المرتلة – حفص وورش" : "🆕 El-Husary — murattal khatmas (Hafs & Warsh)"}</span>
            <span className="qurra-sub">{ar ? "حفص: نسخة الإذاعة المصرية · ورش عن نافع · 114 سورة لكل رواية" : "Hafs (Egyptian Radio) and Warsh, 114 surahs each"}</span>
          </Link>
        </li>
        <li>
          <Link href="/minshawi-1967" className="qurra-card artist-minshawi qurra-new">
            <span className="qurra-name">{ar ? "🆕 المصحف المرتل الجديد – الشيخ المنشاوي" : "🆕 El-Minshawi — the new murattal (1967)"}</span>
            <span className="qurra-sub">{ar ? "ختمة الإذاعة المصرية المُعاد تسجيلها 1967 · 114 سورة" : "Egyptian Radio khatma, 114 surahs"}</span>
          </Link>
        </li>
        {list.map(({ k, at }) => {
          const a = ARTISTS[k];
          return (
            <li key={k}>
              <Link href={a.route} className={`qurra-card artist-${k}`}>
                <span className="qurra-name">{ar ? a.nameAr : a.nameEn}</span>
                <span className="qurra-sub">{ar ? a.subtitleAr : a.subtitleEn}</span>
                {at > 0 && <span className="qurra-last">{ar ? "استمعت إليه مؤخرًا" : "Recently heard"}</span>}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
