"use client";
import { Icon } from "@/components/Icon";
import { OctoberContinue } from "@/components/OctoberContinue";
import { OCTOBER_SONGS, OCTOBER_SOURCE, octEpId, octoberStore, playOctober } from "@/lib/october";
import { player, usePlayer } from "@/lib/player/controller";
import { toggleFavId } from "@/lib/tafsir/progress";
import { useLang } from "@/lib/ui";

export default function OctoberPage() {
  const ar = useLang() === "ar";
  const snap = usePlayer();
  const progress = octoberStore.use((p) => p);
  const playingId = snap.station?.id.startsWith("october:") ? snap.station.streams[snap.streamIndex]?.id : undefined;
  const active = snap.status === "playing" || snap.status === "buffering";
  return (
    <div className="page tafsir october">
      <header className="tafsir-hero">
        <span className="tafsir-mark october-mark" aria-hidden>🇪🇬</span>
        <div>
          <h1 className="page-title">{ar ? "أغاني نصر أكتوبر 1973" : "October 1973 victory songs"}</h1>
          <p className="tafsir-sub">{ar ? "بسم الله · عاش اللي قال · دولا مين · أم البطل…" : "Bismillah · Aash Elli Qal · Dola Meen…"}</p>
        </div>
      </header>

      <OctoberContinue />

      <div className="chips" role="group" style={{ margin: "8px 0" }}>
        <button className="btn btn-gold" onClick={() => playOctober(0, { fromStart: true })}>
          <Icon name="play" size={18} /> {ar ? "تشغيل الكل بالترتيب" : "Play all"}
        </button>
        <button className="btn" onClick={() => playOctober(0, { shuffle: true, fromStart: true })}>
          🔀 {ar ? "عشوائي" : "Shuffle"}
        </button>
      </div>

      <ul className="surah-list">
        {OCTOBER_SONGS.map((s, i) => {
          const id = octEpId(s.n);
          const ep = progress.episodes[id];
          const fav = progress.favIds.includes(id);
          const now = playingId === id;
          const pct = ep?.done ? 100 : ep?.dur ? Math.min(100, (ep.pos / ep.dur) * 100) : 0;
          return (
            <li key={id} className={`surah-row ${now || (!playingId && progress.last?.episodeId === id) ? "is-last" : ""}`}>
              <button className="surah-link" onClick={() => (now && active ? player().stop() : playOctober(i))}>
                <span className="surah-num" aria-hidden>
                  {now && active ? "■" : i + 1}
                </span>
                <span className="surah-main">
                  <strong>{s.title}</strong>
                  <span className="muted small">
                    {s.singer}
                    {ep?.done ? (ar ? " · ✓ استمعت" : " · ✓ heard") : ""}
                  </span>
                  {pct > 0 && (
                    <span className="surah-bar" aria-hidden>
                      <span style={{ width: `${pct}%` }} />
                    </span>
                  )}
                </span>
              </button>
              <button className={`icon-btn ${fav ? "is-on" : ""}`} aria-pressed={fav} aria-label={ar ? "المفضلة" : "Favorite"} onClick={() => octoberStore.update((p) => toggleFavId(p, id))}>
                <Icon name="star" size={20} />
              </button>
            </li>
          );
        })}
      </ul>
      <p className="hint">
        {ar ? "المصدر: " : "Source: "}
        <a href={OCTOBER_SOURCE} target="_blank" rel="noreferrer">
          Internet Archive — {ar ? "ألبوم أغاني وطنيات" : "Wataniyat album"}
        </a>
        {ar ? ". يُحفظ موضع كل أغنية تلقائيًا، والتشغيل متصل أغنية بعد أغنية بلا إعلانات." : ". Position saved per song; plays continuously, no ads."}
      </p>
    </div>
  );
}
