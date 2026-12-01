"use client";
import { episodeOfKey, markOpened, qabasStore, qabasUrl } from "@/lib/qabas";
import { ddmmyyyy } from "@/lib/tafsir/format";
import { useLang, useMounted } from "@/lib/ui";

/** «آخر حلقة فتحتها» card for «قبس من نور النبوة». Playback is on the station's site. */
export function QabasContinue({ compact = false }: { compact?: boolean }) {
  const mounted = useMounted();
  const ar = useLang() === "ar";
  const last = qabasStore.use((p) => p.last);
  const ep = last ? episodeOfKey(last.episodeId) : undefined;
  if (!mounted || !last || !ep) return null;
  const next = ep; // reopen the same episode
  return (
    <section className={`continue-card is-qabas ${compact ? "is-compact" : ""}`} aria-label={ar ? "آخر حلقة" : "Last episode"}>
      <div className="cc-text">
        <span className="cc-kicker">✨ {ar ? "قبس من نور النبوة" : "Qabas Min Nour Al-Nubuwwa"}</span>
        <strong className="cc-title">{ep.title}</strong>
        <span className="cc-meta">
          {ar ? `الحلقة ${ep.n} · ${ep.presenter || "المقدم غير مذكور"} · آخر فتح ` : `Episode ${ep.n} · opened `}
          <bdi dir="ltr">{ddmmyyyy(last.at)}</bdi>
        </span>
      </div>
      <a
        className="btn btn-gold cc-btn"
        href={qabasUrl(next)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => qabasStore.update((p) => markOpened(p, next), true)}
      >
        ↗ {ar ? "افتح الحلقة على إذاعة القرآن الكريم" : "Open on Quran Radio"}
      </a>
    </section>
  );
}
