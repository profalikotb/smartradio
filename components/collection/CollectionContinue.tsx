"use client";
import { Icon } from "@/components/Icon";
import { COLLECTIONS, type CollectionSlug } from "@/lib/october";
import { clock, ddmmyyyy } from "@/lib/tafsir/format";
import { useLang, useMounted } from "@/lib/ui";

/** «استكمال الاستماع» card for a song collection. */
export function CollectionContinue({ slug, compact = false }: { slug: CollectionSlug; compact?: boolean }) {
  const c = COLLECTIONS[slug];
  const mounted = useMounted();
  const ar = useLang() === "ar";
  const last = c.store.use((p) => p.last);
  const saved = c.store.use((p) => (p.last ? p.episodes[p.last.episodeId] : undefined));
  if (!mounted || !last) return null;
  const song = c.songOf(last.episodeId);
  const pos = saved && !saved.done ? saved.pos : last.pos;
  return (
    <section className={`continue-card is-${slug} ${compact ? "is-compact" : ""}`} aria-label={ar ? "استكمال الاستماع" : "Continue listening"}>
      <div className="cc-text">
        <span className="cc-kicker">
          {c.cfg.mark} {ar ? c.cfg.titleAr : c.cfg.titleEn}
          {last.stationId === c.mixId ? (ar ? " · عشوائي" : " · shuffle") : ""}
        </span>
        <strong className="cc-title">{song ? c.label(song) : ""}</strong>
        <span className="cc-meta">
          {ar ? "آخر استماع: الدقيقة " : "Stopped at "}
          <bdi dir="ltr">{clock(pos)}</bdi>
          {saved?.dur ? (
            <>
              {" / "}
              <bdi dir="ltr">{clock(saved.dur)}</bdi>
            </>
          ) : null}
          {" · "}
          <bdi dir="ltr">{ddmmyyyy(last.at)}</bdi>
        </span>
        {saved?.dur ? (
          <span className="cc-bar" aria-hidden>
            <span style={{ width: `${Math.min(100, (pos / saved.dur) * 100)}%` }} />
          </span>
        ) : null}
      </div>
      <button className="btn btn-gold cc-btn" onClick={() => c.continueLast()}>
        <Icon name="play" size={18} /> {ar ? "استكمال الاستماع من آخر موضع" : "Continue from where I stopped"}
      </button>
    </section>
  );
}
