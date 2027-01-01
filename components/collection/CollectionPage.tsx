"use client";
import { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { CollectionContinue } from "./CollectionContinue";
import { COLLECTIONS, type CollectionSlug } from "@/lib/october";
import { player, usePlayer } from "@/lib/player/controller";
import { toggleFavId } from "@/lib/tafsir/progress";
import { useLang } from "@/lib/ui";
import { makeMatcher } from "@/lib/search/match";
import { SectionTabs } from "@/components/SectionTabs";
import { clock } from "@/lib/tafsir/format";

export function CollectionPage({ slug }: { slug: CollectionSlug }) {
  const c = COLLECTIONS[slug];
  const cfg = c.cfg;
  const ar = useLang() === "ar";
  const snap = usePlayer();
  const progress = c.store.use((p) => p);
  const [singer, setSinger] = useState<string>("");
  const [favOnly, setFavOnly] = useState(false);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<number | null>(null);
  const [, setReady] = useState(0);
  useEffect(() => {
    let live = true;
    void c.prepare().then(() => live && setReady((x) => x + 1));
    return () => {
      live = false;
    };
  }, [c]);
  // Opened from the global search: start filtered to that query.
  useEffect(() => {
    const v = new URLSearchParams(location.search).get("q");
    if (v) setQ(v);
  }, []);
  const playingId = snap.station?.id.startsWith(cfg.prefix) ? snap.station.streams[snap.streamIndex]?.id : undefined;
  const active = snap.status === "playing" || snap.status === "buffering";
  const ep1 = cfg.unit === "episode";
  const ser = cfg.unit === "serial";
  const play1 = cfg.unit === "play";
  const list = useMemo(
    () => {
      const match = makeMatcher(q);
      return cfg.songs.filter(
        (s) =>
          (!singer || s.singer.includes(singer)) &&
          (!favOnly || progress.favIds.includes(c.epId(s.n))) &&
          (match.empty || match(`${s.title} ${s.singer} ${s.note ?? ""} ${s.parts?.map((p) => p.title ?? "").join(" ") ?? ""}`)),
      );
    },
    [cfg.songs, singer, favOnly, progress.favIds, c, q],
  );
  return (
    <div className={`page tafsir collection ${slug}`}>
      <header className="tafsir-hero">
        <span className={`tafsir-mark ${slug}-mark`} aria-hidden>
          {cfg.mark}
        </span>
        <div>
          <h1 className="page-title">{ar ? cfg.titleAr : cfg.titleEn}</h1>
          <p className="tafsir-sub">{ar ? cfg.subAr : cfg.subEn}</p>
        </div>
      </header>

      {cfg.tabs && <SectionTabs tabs={cfg.tabs} />}
      {cfg.related && !cfg.tabs && (
        <Link href={cfg.related.href} className="btn btn-sm related-link">
          {ar ? cfg.related.labelAr : cfg.related.labelEn} ←
        </Link>
      )}

      {cfg.external?.length ? (
        <div className="external-links">
          {cfg.external.map((x) => (
            <a key={x.href} href={x.href} target="_blank" rel="noopener noreferrer" className="btn btn-sm external-link">
              {ar ? x.labelAr : x.labelEn} ↗
            </a>
          ))}
        </div>
      ) : null}

      <CollectionContinue slug={slug} />

      <div className="chips" role="group" style={{ margin: "8px 0" }}>
        <button className="btn btn-gold" disabled={!list.length} onClick={() => c.play(0, { fromStart: true, songs: list })}>
          <Icon name="play" size={18} /> {ar ? "تشغيل الكل بالترتيب" : "Play all"}
        </button>
        <button className="btn" disabled={!list.length} onClick={() => c.play(0, { shuffle: true, fromStart: true, songs: list })}>
          🔀 {ar ? "عشوائي" : "Shuffle"}
        </button>
      </div>

      {cfg.search && (
        <label className="search-box">
          <Icon name="search" size={18} />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={ar ? (cfg.searchHintAr ?? "ابحث باسم الضيف أو البرنامج…") : "Search…"} aria-label={ar ? "بحث" : "Search"} inputMode="search" />
        </label>
      )}
      <div className="chips" role="group" aria-label={ar ? "تصفية" : "Filter"}>
        {cfg.singers && (
          <>
            <button className={`chip-btn ${!singer ? "is-on" : ""}`} aria-pressed={!singer} onClick={() => setSinger("")}>
              {ar ? "الكل" : "All"} <span className="muted">({cfg.songs.length})</span>
            </button>
            {cfg.singers.map((sg) => (
              <button key={sg} className={`chip-btn ${singer === sg ? "is-on" : ""}`} aria-pressed={singer === sg} onClick={() => setSinger(sg)}>
                {sg} <span className="muted">({cfg.songs.filter((s) => s.singer.includes(sg)).length})</span>
              </button>
            ))}
          </>
        )}
        <button className={`chip-btn ${favOnly ? "is-on" : ""}`} aria-pressed={favOnly} onClick={() => setFavOnly((v) => !v)}>
          ★ {ar ? "المفضلة" : "Favorites"}
        </button>
      </div>

      <ul className="surah-list">
        {list.map((s, i) => {
          const id = c.epId(s.n);
          const ids = c.idsOf(s);
          const st = c.progressOf(s, progress);
          const fav = progress.favIds.includes(id);
          const now = !!playingId && ids.includes(playingId);
          const pct = st.pct;
          const partNo = now && ids.length > 1 ? ids.indexOf(playingId!) + 1 : 0;
          return (
            <li key={id} className={`surah-row ${now || (!playingId && ids.includes(progress.last?.episodeId ?? "")) ? "is-last" : ""}`}>
              <button className="surah-link" onClick={() => (now && active ? player().stop() : c.play(i, { songs: list }))}>
                <span className="surah-num" aria-hidden>
                  {now && active ? "■" : i + 1}
                </span>
                <span className="surah-main">
                  <strong>{s.title}</strong>
                  {cfg.showSinger && <span className="col-singer">{s.singer}</span>}
                  <span className="muted small">
                    {s.note ?? (s.parts?.some((x) => x.title) ? s.parts.map((x) => x.title).filter(Boolean).join(" · ") : s.singer)}
                    {s.parts && s.parts.length > 0 ? (
                      <>
                        {" · "}
                        <bdi dir="ltr">{Math.round(st.total / 60)}</bdi> {ar ? "دقيقة" : "min"}
                      </>
                    ) : null}
                    {partNo ? (ar ? ` · يُشغَّل الآن: ${s.parts?.[partNo - 1]?.title ?? `الجزء ${partNo}`} (${partNo} من ${ids.length})` : ` · part ${partNo}/${ids.length}`) : ""}
                    {st.done ? (ar ? " · ✓ استمعت" : " · ✓ heard") : ""}
                  </span>
                  {pct > 0 && (
                    <span className="surah-bar" aria-hidden>
                      <span style={{ width: `${pct}%` }} />
                    </span>
                  )}
                </span>
              </button>
              {ids.length > 1 && (
                <button
                  className={`icon-btn parts-toggle ${open === s.n ? "is-on" : ""}`}
                  aria-expanded={open === s.n}
                  aria-label={ar ? `الحلقات (${ids.length})` : `Episodes (${ids.length})`}
                  onClick={() => setOpen((v) => (v === s.n ? null : s.n))}
                >
                  <span className="parts-count">{ids.length}</span>
                  <span aria-hidden>{open === s.n ? "▴" : "▾"}</span>
                </button>
              )}
              <button className={`icon-btn ${fav ? "is-on" : ""}`} aria-pressed={fav} aria-label={ar ? "المفضلة" : "Favorite"} onClick={() => c.store.update((p) => toggleFavId(p, id))}>
                <Icon name="star" size={20} />
              </button>
              {open === s.n && ids.length > 1 && (
                <ol className="part-list">
                  {s.parts!.map((pt, k) => {
                    const e = progress.episodes[ids[k]!];
                    const on = playingId === ids[k];
                    return (
                      <li key={ids[k]}>
                        <button className={`part-row ${on ? "is-on" : ""} ${e?.done ? "is-done" : ""}`} onClick={() => (on && active ? player().stop() : c.play(i, { songs: list, part: k }))}>
                          <span className="part-no">{on && active ? "■" : k + 1}</span>
                          <span className="part-title">{pt.title ?? (ar ? `الجزء ${k + 1}` : `Part ${k + 1}`)}</span>
                          <span className="muted small part-meta">
                            {e?.done ? "✓" : e?.pos ? <bdi dir="ltr">{clock(e.pos)}</bdi> : <bdi dir="ltr">{Math.round(pt.dur / 60)}′</bdi>}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              )}
            </li>
          );
        })}
        {!list.length && <li className="muted">{ar ? (play1 ? "لا توجد مسرحيات في هذا الاختيار." : ser ? "لا توجد مسلسلات في هذا الاختيار." : ep1 ? "لا توجد حلقات في هذا الاختيار." : "لا توجد أغانٍ في هذا الاختيار.") : "Nothing here."}</li>}
      </ul>
      <p className="hint">
        {ar ? "المصدر: " : "Source: "}
        <a href={c.source} target="_blank" rel="noreferrer">
          Internet Archive — {ar ? cfg.sourceNameAr : cfg.item}
        </a>
        {ar ? (play1 ? ". يُحفظ موضعك في كل مسرحية تلقائيًا، والتشغيل متصل مسرحية بعد مسرحية بلا إعلانات." : ser ? ". يُحفظ موضعك في كل مسلسل تلقائيًا، والتشغيل متصل مسلسل بعد مسلسل بلا إعلانات." : ep1 ? ". يُحفظ موضع كل حلقة تلقائيًا، والتشغيل متصل حلقة بعد حلقة بلا إعلانات." : ". يُحفظ موضع كل أغنية تلقائيًا، والتشغيل متصل أغنية بعد أغنية بلا إعلانات.") : ". Position saved; plays continuously, no ads."}
      </p>
    </div>
  );
}
