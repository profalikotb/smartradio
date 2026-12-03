"use client";
/**
 * Playback diagnostics: a small ring buffer of engine events (stalls, retries, errors, offline blips) with
 * the network type, kept on this device so the cause of interruptions can be seen and shared.
 */
export interface DiagEvent {
  t: number;
  ev: string;
  st?: string;
  host?: string;
  net?: string;
  data?: Record<string, unknown>;
}

const KEY = "smart-radio:diag:v1";
const MAX = 400;
let buf: DiagEvent[] | null = null;
let saveTimer: number | undefined;

function load(): DiagEvent[] {
  if (buf) return buf;
  try {
    buf = JSON.parse(localStorage.getItem(KEY) || "[]") as DiagEvent[];
  } catch {
    buf = [];
  }
  return buf;
}

function net(): string | undefined {
  const c = (navigator as unknown as { connection?: { effectiveType?: string; type?: string; downlink?: number } }).connection;
  if (!c) return navigator.onLine ? undefined : "offline";
  return [c.type, c.effectiveType, c.downlink ? `${c.downlink}Mbps` : ""].filter(Boolean).join(" ");
}

export function diagLog(ev: string, ctx: { station?: string; url?: string }, data?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const b = load();
  let host: string | undefined;
  try {
    host = ctx.url ? new URL(ctx.url).host : undefined;
  } catch {
    /* ignore */
  }
  b.push({ t: Date.now(), ev, st: ctx.station, host, net: net(), data });
  if (b.length > MAX) b.splice(0, b.length - MAX);
  window.clearTimeout(saveTimer);
  saveTimer = window.setTimeout(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(b));
    } catch {
      /* full */
    }
  }, 2000);
}

export function diagEvents(): DiagEvent[] {
  return typeof window === "undefined" ? [] : [...load()];
}

export function diagClear() {
  buf = [];
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}

const pad = (n: number) => String(n).padStart(2, "0");
export function fmtTime(t: number) {
  const d = new Date(t);
  const h = d.getHours();
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(h % 12 || 12)}:${pad(d.getMinutes())}:${pad(d.getSeconds())} ${h < 12 ? "AM" : "PM"}`;
}

/** Plain-text report to copy/share. */
export function diagReport(): string {
  const ev = diagEvents();
  const count = (k: string) => ev.filter((e) => e.ev === k).length;
  const head = [
    `تقرير التشغيل – ${fmtTime(Date.now())}`,
    `UA: ${navigator.userAgent}`,
    `standalone: ${matchMedia("(display-mode: standalone)").matches}`,
    `waiting: ${count("waiting")} · stalled: ${count("stalled")} · recovered: ${count("recovered")} · retry: ${count("retry")} · error: ${count("error")} · offline: ${count("offline")}`,
    "",
  ];
  return head.concat(ev.slice(-200).map((e) => `${fmtTime(e.t)} | ${e.ev} | ${e.st ?? ""} | ${e.host ?? ""} | ${e.net ?? ""} | ${e.data ? JSON.stringify(e.data) : ""}`)).join("\n");
}
