"use client";
import { useEffect, useState } from "react";
import { Icon } from "./Icon";
import { diagClear, diagEvents, diagReport, fmtTime, type DiagEvent } from "@/lib/player/diag";
import { useLang } from "@/lib/ui";

const LABEL: Record<string, string> = {
  waiting: "توقف لانتظار البيانات",
  stalled: "توقف تحميل البث",
  recovered: "عاد التشغيل تلقائيًا",
  retry: "إعادة اتصال",
  error: "خطأ",
  offline: "انقطاع الشبكة",
  online: "عودة الشبكة",
  playing: "بدأ التشغيل",
};

/** «تشخيص التقطع»: what interrupted playback recently, on this device. */
export function PlaybackDiag() {
  const ar = useLang() === "ar";
  const [ev, setEv] = useState<DiagEvent[]>([]);
  const [copied, setCopied] = useState(false);
  useEffect(() => setEv(diagEvents()), []);
  const since = Date.now() - 24 * 3600_000;
  const day = ev.filter((e) => e.t >= since);
  const n = (k: string) => day.filter((e) => e.ev === k).length;
  const hosts = new Map<string, number>();
  for (const e of day) if ((e.ev === "waiting" || e.ev === "retry" || e.ev === "error") && e.host) hosts.set(e.host, (hosts.get(e.host) ?? 0) + 1);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(diagReport());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      /* ignore */
    }
  };
  return (
    <section className="panel">
      <h2 className="section-title">
        <Icon name="radio" size={18} /> {ar ? "تشخيص التقطع (آخر 24 ساعة)" : "Interruptions (last 24 h)"}
      </h2>
      <p className="hint">
        {ar ? "توقف لانتظار البيانات: " : "Waits: "}
        <bdi dir="ltr">{n("waiting") + n("stalled")}</bdi> · {ar ? "عاد تلقائيًا: " : "recovered: "}
        <bdi dir="ltr">{n("recovered")}</bdi> · {ar ? "إعادة اتصال: " : "reconnects: "}
        <bdi dir="ltr">{n("retry")}</bdi> · {ar ? "انقطاع شبكة: " : "offline: "}
        <bdi dir="ltr">{n("offline")}</bdi>
      </p>
      {hosts.size > 0 && (
        <p className="hint">
          {ar ? "أكثر المصادر تقطعًا: " : "Most affected: "}
          {[...hosts.entries()]
            .sort((a, b) => b[1] - a[1])
            .slice(0, 3)
            .map(([h, c]) => `${h} (${c})`)
            .join(" · ")}
        </p>
      )}
      <ul className="diag-list">
        {day
          .slice(-12)
          .reverse()
          .map((e, i) => (
            <li key={i} className="muted small">
              <bdi dir="ltr">{fmtTime(e.t).slice(11)}</bdi> — {ar ? LABEL[e.ev] ?? e.ev : e.ev}
              {e.net ? <span dir="ltr"> · {e.net}</span> : null}
            </li>
          ))}
      </ul>
      <div className="chips">
        <button className="btn" onClick={copy}>
          {copied ? (ar ? "✓ نُسخ التقرير" : "✓ Copied") : ar ? "نسخ تقرير التشغيل" : "Copy report"}
        </button>
        <button
          className="btn"
          onClick={() => {
            diagClear();
            setEv([]);
          }}
        >
          {ar ? "مسح" : "Clear"}
        </button>
      </div>
    </section>
  );
}
