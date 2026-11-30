"use client";
import { Icon } from "./Icon";
import { continueOctober, octoberStore, songLabel, songOfEp } from "@/lib/october";
import { clock, ddmmyyyy } from "@/lib/tafsir/format";
import { useLang, useMounted } from "@/lib/ui";

/** «استكمال الاستماع» card for October songs. */
export function OctoberContinue({ compact = false }: { compact?: boolean }) {
  const mounted = useMounted();
  const ar = useLang() === "ar";
  const last = octoberStore.use((p) => p.last);
  const saved = octoberStore.use((p) => (p.last ? p.episodes[p.last.episodeId] : undefined));
  if (!mounted || !last) return null;
  const song = songOfEp(last.episodeId);
  const pos = saved && !saved.done ? saved.pos : last.pos;
  return (
    <section className={`continue-card is-october ${compact ? "is-compact" : ""}`} aria-label={ar ? "استكمال الاستماع" : "Continue listening"}>
      <div className="cc-text">
        <span className="cc-kicker">
          🇪🇬 {ar ? "أغاني نصر أكتوبر" : "October 1973 songs"}
          {last.stationId === "october:mix" ? (ar ? " · عشوائي" : " · shuffle") : ""}
        </span>
        <strong className="cc-title">{song ? songLabel(song) : ""}</strong>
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
      <button className="btn btn-gold cc-btn" onClick={() => continueOctober()}>
        <Icon name="play" size={18} /> {ar ? "استكمال الاستماع من آخر موضع" : "Continue from where I stopped"}
      </button>
    </section>
  );
}
