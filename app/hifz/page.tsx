"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/ui";
import { SURAHS } from "@/lib/surahs";
import { player } from "@/lib/player/controller";
import {
  AYAH_COUNTS,
  DEFAULT_SETTINGS,
  VOICES,
  ayahUrl,
  bismillahUrl,
  firstStep,
  nextStep,
  normalize,
  silenceWav,
  stripBasmala,
  type HifzSettings,
  type HifzStep,
  type HifzVoice,
} from "@/lib/hifz";

const KEY = "smart-radio:hifz:v1";
const TEXT_KEY = (s: number) => `smart-radio:hifz-text:${s}`;

function load(): HifzSettings {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return normalize({ ...DEFAULT_SETTINGS, ...JSON.parse(raw) });
  } catch {}
  return DEFAULT_SETTINGS;
}

/** Uthmani text of a surah (api.alquran.cloud), cached per surah. */
async function surahText(surah: number): Promise<string[]> {
  try {
    const c = localStorage.getItem(TEXT_KEY(surah));
    if (c) return JSON.parse(c);
  } catch {}
  const r = await fetch(`https://api.alquran.cloud/v1/surah/${surah}/quran-uthmani`);
  const j = await r.json();
  const ayat: string[] = j.data.ayahs.map((a: { text: string }, i: number) => stripBasmala(a.text, surah, i + 1));
  try {
    localStorage.setItem(TEXT_KEY(surah), JSON.stringify(ayat));
  } catch {}
  return ayat;
}

export default function HifzPage() {
  const ar = useLang() === "ar";
  const [s, setS] = useState<HifzSettings>(DEFAULT_SETTINGS);
  const [step, setStep] = useState<HifzStep | null>(null);
  const [playing, setPlaying] = useState(false);
  const [text, setText] = useState<string[] | null>(null);
  const [textErr, setTextErr] = useState(false);
  const [err, setErr] = useState("");
  const audio = useRef<HTMLAudioElement | null>(null);
  const run = useRef<{ s: HifzSettings; step: HifzStep | null; lastDur: number; silence: string | null }>({ s, step: null, lastDur: 0, silence: null });
  const ayahRefs = useRef<Record<number, HTMLLIElement | null>>({});

  useEffect(() => setS(load()), []);
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(s));
    } catch {}
  }, [s]);

  useEffect(() => {
    let off = false;
    setText(null);
    setTextErr(false);
    surahText(s.surah)
      .then((t) => !off && setText(t))
      .catch(() => !off && setTextErr(true));
    return () => {
      off = true;
    };
  }, [s.surah]);

  const update = (patch: Partial<HifzSettings>) => {
    setS((p) => {
      const n = { ...p, ...patch };
      if (patch.surah !== undefined) {
        n.from = 1;
        n.to = AYAH_COUNTS[n.surah - 1]!;
      }
      return normalize(n);
    });
  };

  const srcOf = useCallback((cfg: HifzSettings, st: HifzStep): string => {
    if (st.kind === "bismillah") return bismillahUrl(cfg.voice);
    if (st.kind === "ayah") return ayahUrl(cfg.voice, cfg.surah, st.ayah);
    const secs = cfg.gap === "echo" ? Math.min(60, Math.max(2, run.current.lastDur || 5)) : cfg.gap;
    if (run.current.silence) URL.revokeObjectURL(run.current.silence);
    run.current.silence = URL.createObjectURL(new Blob([silenceWav(secs) as BlobPart], { type: "audio/wav" }));
    return run.current.silence;
  }, []);

  const playStep = useCallback(
    (st: HifzStep | null) => {
      const a = audio.current;
      const cfg = run.current.s;
      run.current.step = st;
      setStep(st);
      if (!a) return;
      if (!st) {
        a.pause();
        setPlaying(false);
        return;
      }
      a.src = srcOf(cfg, st);
      a.play().then(
        () => setPlaying(true),
        () => setPlaying(false),
      );
      if ("mediaSession" in navigator && st.kind !== "gap") {
        const name = SURAHS[cfg.surah - 1] ?? "";
        navigator.mediaSession.metadata = new MediaMetadata({
          title: st.kind === "bismillah" ? "بسم الله الرحمن الرحيم" : `سورة ${name} – الآية ${st.ayah}`,
          artist: VOICES[cfg.voice].ar,
          album: `تكرار ${st.rep} من ${cfg.perAyah}`,
        });
      }
    },
    [srcOf],
  );

  useEffect(() => {
    const a = new Audio();
    a.preload = "auto";
    audio.current = a;
    const onEnded = () => {
      const cur = run.current.step;
      if (!cur) return;
      if (cur.kind === "ayah") run.current.lastDur = a.duration || 0;
      playStep(nextStep(run.current.s, cur));
    };
    const onError = () => {
      if (run.current.step?.kind === "gap") return playStep(nextStep(run.current.s, run.current.step));
      setErr("تعذّر تحميل الآية – تحقّق من الاتصال بالإنترنت.");
      setPlaying(false);
    };
    a.addEventListener("ended", onEnded);
    a.addEventListener("error", onError);
    a.addEventListener("pause", () => setPlaying(false));
    a.addEventListener("play", () => setPlaying(true));
    if ("mediaSession" in navigator) {
      navigator.mediaSession.setActionHandler("play", () => void a.play());
      navigator.mediaSession.setActionHandler("pause", () => a.pause());
      navigator.mediaSession.setActionHandler("nexttrack", () => jump(1));
      navigator.mediaSession.setActionHandler("previoustrack", () => jump(-1));
    }
    return () => {
      a.pause();
      a.src = "";
      if (run.current.silence) URL.revokeObjectURL(run.current.silence);
      if ("mediaSession" in navigator) {
        for (const k of ["play", "pause", "nexttrack", "previoustrack"] as MediaSessionAction[]) navigator.mediaSession.setActionHandler(k, null);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playStep]);

  const start = (fromAyah?: number) => {
    setErr("");
    try {
      player().stop();
    } catch {}
    run.current.s = s;
    const st = fromAyah ? { kind: "ayah" as const, ayah: fromAyah, rep: 1, round: 1 } : firstStep(s);
    playStep(st);
  };

  const toggle = () => {
    const a = audio.current;
    if (!a) return;
    if (!run.current.step) return start();
    if (a.paused) void a.play();
    else a.pause();
  };

  const stop = () => playStep(null);

  function jump(d: number) {
    const cur = run.current.step;
    const cfg = run.current.s;
    if (!cur) return;
    const ayah = Math.min(cfg.to, Math.max(cfg.from, cur.ayah + d));
    playStep({ kind: "ayah", ayah, rep: 1, round: cur.round });
  }

  // keep the current ayah in view
  useEffect(() => {
    if (step && step.kind !== "bismillah") ayahRefs.current[step.ayah]?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [step]);

  const max = AYAH_COUNTS[s.surah - 1]!;
  const nums = (n: number) => Array.from({ length: n }, (_, i) => i + 1);
  const live = run.current.s;
  const active = step !== null;

  return (
    <div className="page tafsir hifz-page">
      <header className="tafsir-hero">
        <span className="tafsir-mark hifz-mark" aria-hidden>
          🔁
        </span>
        <div>
          <h1 className="page-title">{ar ? "تكرار الآيات للحفظ – الشيخ الحصري" : "Ayah repetition for memorisation — El-Husary"}</h1>
          <p className="tafsir-sub">{ar ? "اختر السورة والآيات وعدد مرات التكرار، ومهلة للترديد بعد الشيخ" : "Pick the surah, the ayat, how many times, and a pause to repeat after the sheikh"}</p>
        </div>
      </header>

      <section className="hifz-panel" aria-label={ar ? "إعدادات الحفظ" : "Settings"}>
        <label className="hifz-field hifz-wide">
          <span>{ar ? "السورة" : "Surah"}</span>
          <select value={s.surah} onChange={(e) => update({ surah: Number(e.target.value) })} disabled={active}>
            {SURAHS.map((n, i) => (
              <option key={i} value={i + 1}>
                {i + 1}. {n} ({AYAH_COUNTS[i]} {ar ? (AYAH_COUNTS[i]! <= 10 ? "آيات" : "آية") : "ayat"})
              </option>
            ))}
          </select>
        </label>
        <label className="hifz-field">
          <span>{ar ? "من الآية" : "From ayah"}</span>
          <select value={s.from} onChange={(e) => update({ from: Number(e.target.value), to: Math.max(Number(e.target.value), s.to) })} disabled={active}>
            {nums(max).map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
        <label className="hifz-field">
          <span>{ar ? "إلى الآية" : "To ayah"}</span>
          <select value={s.to} onChange={(e) => update({ to: Number(e.target.value) })} disabled={active}>
            {nums(max)
              .filter((n) => n >= s.from)
              .map((n) => (
                <option key={n}>{n}</option>
              ))}
          </select>
        </label>
        <label className="hifz-field">
          <span>{ar ? "تكرار كل آية" : "Repeat each ayah"}</span>
          <select value={s.perAyah} onChange={(e) => update({ perAyah: Number(e.target.value) })} disabled={active}>
            {[1, 2, 3, 4, 5, 7, 10, 15, 20].map((n) => (
              <option key={n} value={n}>
                {n} {ar ? (n === 1 ? "مرة" : n <= 10 ? "مرات" : "مرة") : "×"}
              </option>
            ))}
          </select>
        </label>
        <label className="hifz-field">
          <span>{ar ? "تكرار المقطع كله" : "Repeat the range"}</span>
          <select value={s.rounds} onChange={(e) => update({ rounds: Number(e.target.value) })} disabled={active}>
            {[1, 2, 3, 5, 10].map((n) => (
              <option key={n} value={n}>
                {n} {ar ? (n === 1 ? "مرة" : "مرات") : "×"}
              </option>
            ))}
            <option value={0}>{ar ? "بلا توقف" : "Endless"}</option>
          </select>
        </label>
        <label className="hifz-field">
          <span>{ar ? "مهلة بعد كل آية" : "Pause after each ayah"}</span>
          <select value={String(s.gap)} onChange={(e) => update({ gap: e.target.value === "echo" ? "echo" : Number(e.target.value) })} disabled={active}>
            <option value="0">{ar ? "بدون" : "None"}</option>
            <option value="2">{ar ? "ثانيتان" : "2 s"}</option>
            <option value="5">{ar ? "5 ثوانٍ" : "5 s"}</option>
            <option value="10">{ar ? "10 ثوانٍ" : "10 s"}</option>
            <option value="echo">{ar ? "بطول الآية (للترديد بعد الشيخ)" : "As long as the ayah (repeat after him)"}</option>
          </select>
        </label>
        <label className="hifz-field hifz-wide">
          <span>{ar ? "التسجيل" : "Recording"}</span>
          <select value={s.voice} onChange={(e) => update({ voice: e.target.value as HifzVoice })} disabled={active}>
            {(Object.keys(VOICES) as HifzVoice[]).map((k) => (
              <option key={k} value={k}>
                {ar ? VOICES[k].ar : VOICES[k].en}
              </option>
            ))}
          </select>
        </label>
      </section>

      <div className="hifz-controls">
        <button className="btn btn-gold hifz-main" onClick={toggle}>
          {playing ? (ar ? "⏸ إيقاف مؤقت" : "⏸ Pause") : active ? (ar ? "▶ متابعة" : "▶ Resume") : ar ? "▶ ابدأ الحفظ" : "▶ Start"}
        </button>
        {active && (
          <>
            <button className="btn" onClick={() => jump(-1)} aria-label={ar ? "الآية السابقة" : "Previous ayah"}>
              {ar ? "→ السابقة" : "← Prev"}
            </button>
            <button className="btn" onClick={() => jump(1)} aria-label={ar ? "الآية التالية" : "Next ayah"}>
              {ar ? "التالية ←" : "Next →"}
            </button>
            <button className="btn" onClick={stop}>
              {ar ? "■ إنهاء" : "■ Stop"}
            </button>
          </>
        )}
      </div>

      {active && step && (
        <p className="hifz-status" aria-live="polite">
          {step.kind === "bismillah"
            ? "بسم الله الرحمن الرحيم"
            : `${ar ? "الآية" : "Ayah"} ${step.ayah} · ${ar ? "تكرار" : "rep"} ${step.rep}/${live.perAyah}${live.rounds !== 1 ? ` · ${ar ? "الدورة" : "round"} ${step.round}${live.rounds ? `/${live.rounds}` : ""}` : ""}${step.kind === "gap" ? (ar ? " · رَدِّد الآن…" : " · your turn…") : ""}`}
        </p>
      )}
      {err && <p className="hifz-err">{err}</p>}

      <ol className="hifz-ayat" dir="rtl">
        {text
          ? nums(max)
              .filter((n) => n >= s.from && n <= s.to)
              .map((n) => (
                <li
                  key={n}
                  ref={(el) => {
                    ayahRefs.current[n] = el;
                  }}
                  className={step && step.kind !== "bismillah" && step.ayah === n ? "is-on" : ""}
                >
                  <button onClick={() => start(n)} title={ar ? "ابدأ من هذه الآية" : "Start here"}>
                    <span className="hifz-text">{text[n - 1]}</span> <span className="hifz-no">﴿{n}﴾</span>
                  </button>
                </li>
              ))
          : textErr
            ? <li className="muted">{ar ? "تعذّر تحميل نص الآيات – التلاوة تعمل بدونه." : "Couldn't load the text — audio still works."}</li>
            : <li className="muted">{ar ? "جارٍ تحميل نص الآيات…" : "Loading the text…"}</li>}
      </ol>

      <p className="hint">
        {ar
          ? "التلاوة آية آية من موقع EveryAyah (المصحف المرتل للحصري برواية حفص)، والنص بالرسم العثماني من AlQuran.cloud. يستمر التكرار والشاشة مقفولة، ويُحفظ اختيارك تلقائيًا."
          : "Ayah audio from EveryAyah (El-Husary murattal, Hafs); Uthmani text from AlQuran.cloud. Keeps going with the screen locked; your choices are saved."}{" "}
        <Link href="/husary-khatma">{ar ? "← ختمات الحصري كاملة" : "← Full Husary khatmas"}</Link>
      </p>
    </div>
  );
}
