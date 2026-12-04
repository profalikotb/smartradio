import { NextResponse } from "next/server";

/**
 * GET /api/yt-feed?s=<series> → new official episodes of a YouTube series, from the channel's public RSS feed
 * (latest ~15 uploads). Only series listed here are allowed (no open proxy); titles must match the series
 * pattern, which also leaves out the channel's short clips.
 */
export const dynamic = "force-dynamic";

const SERIES: Record<string, { channelId: string; match: RegExp }> = {
  assal: { channelId: "UCghhRXyt-Zzj7ebfKlFGUIQ", match: /العس+ّ?ال/ },
};

const decode = (s: string) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

export async function GET(req: Request) {
  const key = new URL(req.url).searchParams.get("s") ?? "";
  const cfg = SERIES[key];
  if (!cfg) return NextResponse.json({ error: "unknown series" }, { status: 404 });
  try {
    const r = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${cfg.channelId}`, {
      signal: AbortSignal.timeout(8000),
      next: { revalidate: 21600 },
    });
    if (!r.ok) throw new Error(String(r.status));
    const xml = await r.text();
    const items = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)]
      .map((m) => {
        const e = m[1]!;
        return {
          id: e.match(/<yt:videoId>([\w-]{11})<\/yt:videoId>/)?.[1] ?? "",
          title: decode(e.match(/<title>([^<]*)<\/title>/)?.[1] ?? "").trim(),
          published: e.match(/<published>([^<]+)<\/published>/)?.[1] ?? "",
        };
      })
      .filter((x) => x.id && cfg.match.test(x.title))
      .sort((a, b) => a.published.localeCompare(b.published));
    return NextResponse.json({ items }, { headers: { "Cache-Control": "public, s-maxage=21600, stale-while-revalidate=86400" } });
  } catch {
    return NextResponse.json({ items: [] }, { status: 200, headers: { "Cache-Control": "public, s-maxage=600" } });
  }
}
