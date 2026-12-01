"use client";
import { useMemo, useState } from "react";
import { Icon } from "@/components/Icon";
import { QabasContinue } from "@/components/QabasContinue";
import { FAWZI, markOpened, QABAS_EPISODES, QABAS_PRESENTERS, QABAS_PROGRAMME_URL, qabasKey, qabasStore, qabasUrl, toggleHeard, UNKNOWN_PRESENTER } from "@/lib/qabas";
import { toggleFavId } from "@/lib/tafsir/progress";
import { normalize } from "@/lib/search/normalize";
import { useLang } from "@/lib/ui";

export default function QabasPage() {
  const ar = useLang() === "ar";
  const progress = qabasStore.use((p) => p);
  const [who, setWho] = useState<string>(FAWZI);
  const [favOnly, setFavOnly] = useState(false);
  const [unheard, setUnheard] = useState(false);
  const [q, setQ] = useState("");

  const count = (w: string) => QABAS_EPISODES.filter((e) => (w === UNKNOWN_PRESENTER ? !e.presenter : e.presenter === w)).length;
  const heardCount = QABAS_EPISODES.filter((e) => progress.episodes[qabasKey(e)]?.done).length;

  const list = useMemo(() => {
    const nq = normalize(q.trim());
    return QABAS_EPISODES.filter((e) => {
      const k = qabasKey(e);
      if (who && (who === UNKNOWN_PRESENTER ? !!e.presenter : e.presenter !== who)) return false;
      if (favOnly && !progress.favIds.includes(k)) return false;
      if (unheard && progress.episodes[k]?.done) return false;
      return !nq || normalize(`${e.title} ${e.presenter} ${e.prep ?? ""}`).includes(nq);
    });
  }, [who, favOnly, unheard, q, progress]);

  return (
    <div className="page tafsir collection qabas">
      <header className="tafsir-hero">
        <span className="tafsir-mark qabas-mark" aria-hidden>
          ✨
        </span>
        <div>
          <h1 className="page-title">{ar ? "قبس من نور النبوة" : "Qabas Min Nour Al-Nubuwwa"}</h1>
          <p className="tafsir-sub">
            {ar
              ? `إذاعة القرآن الكريم من القاهرة · ${QABAS_EPISODES.length} حلقة · استمعت إلى ${heardCount}`
              : `Quran Radio Cairo · ${QABAS_EPISODES.length} episodes · ${heardCount} heard`}
          </p>
        </div>
      </header>

      <QabasContinue />

      <label className="search-box">
        <Icon name="search" size={18} />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={ar ? "ابحث في عناوين الحلقات…" : "Search episodes…"} aria-label={ar ? "بحث" : "Search"} inputMode="search" />
      </label>

      <div className="chips" role="group" aria-label={ar ? "المقدم" : "Presenter"}>
        <button className={`chip-btn ${!who ? "is-on" : ""}`} aria-pressed={!who} onClick={() => setWho("")}>
          {ar ? "الكل" : "All"} <span className="muted">({QABAS_EPISODES.length})</span>
        </button>
        {[...QABAS_PRESENTERS, UNKNOWN_PRESENTER].map((w) => (
          <button key={w} className={`chip-btn ${who === w ? "is-on" : ""}`} aria-pressed={who === w} onClick={() => setWho(w)}>
            {w === UNKNOWN_PRESENTER ? (ar ? "غير مذكور" : "Uncredited") : w} <span className="muted">({count(w)})</span>
          </button>
        ))}
      </div>
      <div className="chips" role="group" aria-label={ar ? "تصفية" : "Filter"}>
        <button className={`chip-btn ${unheard ? "is-on" : ""}`} aria-pressed={unheard} onClick={() => setUnheard((v) => !v)}>
          {ar ? "لم أستمع إليها" : "Not heard"}
        </button>
        <button className={`chip-btn ${favOnly ? "is-on" : ""}`} aria-pressed={favOnly} onClick={() => setFavOnly((v) => !v)}>
          ★ {ar ? "المفضلة" : "Favorites"}
        </button>
      </div>

      <ul className="surah-list">
        {list.map((e) => {
          const k = qabasKey(e);
          const st = progress.episodes[k];
          const fav = progress.favIds.includes(k);
          const isLast = progress.last?.episodeId === k;
          return (
            <li key={e.id} className={`surah-row ${isLast ? "is-last" : ""}`}>
              <a
                className="surah-link"
                href={qabasUrl(e)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => qabasStore.update((p) => markOpened(p, e), true)}
              >
                <span className="surah-num" aria-hidden>
                  {e.n}
                </span>
                <span className="surah-main">
                  <strong>{e.title}</strong>
                  <span className="muted small">
                    {e.presenter || (ar ? "المقدم غير مذكور على الموقع" : "Presenter not credited")}
                    {e.prep ? (ar ? ` · إعداد ${e.prep}` : ` · prepared by ${e.prep}`) : ""}
                    {st?.done ? (ar ? " · ✓ استمعت" : " · ✓ heard") : ""}
                  </span>
                </span>
              </a>
              <button
                className={`icon-btn ${st?.done ? "is-on" : ""}`}
                aria-pressed={!!st?.done}
                aria-label={ar ? "استمعت" : "Heard"}
                title={ar ? "علامة: استمعت" : "Mark heard"}
                onClick={() => qabasStore.update((p) => toggleHeard(p, e), true)}
              >
                ✓
              </button>
              <button className={`icon-btn ${fav ? "is-on" : ""}`} aria-pressed={fav} aria-label={ar ? "المفضلة" : "Favorite"} onClick={() => qabasStore.update((p) => toggleFavId(p, k), true)}>
                <Icon name="star" size={20} />
              </button>
            </li>
          );
        })}
        {!list.length && <li className="muted">{ar ? "لا توجد حلقات في هذا الاختيار." : "Nothing here."}</li>}
      </ul>

      <p className="hint">
        {ar ? "المصدر والتشغيل: " : "Source & playback: "}
        <a href={QABAS_PROGRAMME_URL} target="_blank" rel="noopener noreferrer">
          {ar ? "صفحة البرنامج على موقع إذاعة القرآن الكريم" : "programme page on misrquran.gov.eg"}
        </a>
        {ar
          ? ". تعمل الحلقات من مشغّل الإذاعة الرسمي (بث محمي لا يمكن تشغيله داخل التطبيق)، ويُحفظ هنا آخر ما فتحته وعلامة «استمعت» على هذا الجهاز."
          : ". Episodes play in the station's own player (protected stream); last opened and heard marks are saved on this device."}
      </p>
    </div>
  );
}
