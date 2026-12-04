import { NextResponse } from "next/server";
import { buildLibrary, type IaFile } from "@/lib/umm/parse";
import type { Artist } from "@/lib/umm/artists";

async function filesOf(item: string): Promise<IaFile[] | null> {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 15000);
  try {
    const r = await fetch(`https://archive.org/metadata/${item}`, { signal: ctrl.signal, cache: "no-store" });
    if (!r.ok) return null;
    const j = (await r.json()) as { files?: IaFile[] };
    return Array.isArray(j.files) ? j.files : null;
  } catch {
    return null;
  } finally {
    clearTimeout(t);
  }
}

/** A singer's library (songs → versions) from the Internet Archive file lists. Edge-cached for a day. */
export async function artistLibraryResponse(artist: Artist) {
  // Several sources may pick songs from the same item: fetch each item's file list once.
  const lists = new Map<string, Promise<IaFile[] | null>>();
  const listOf = (item: string) => {
    if (!lists.has(item)) lists.set(item, filesOf(item));
    return lists.get(item)!;
  };
  const input = await Promise.all(
    artist.sources.map(async (source) => {
      const files = await listOf(source.item);
      const picked = files && source.only ? files.filter((f) => source.only!.test(f.name)) : files;
      return { source, files: picked && source.title ? picked.map((f) => ({ ...f, title: source.title })) : picked };
    }),
  );
  const lib = buildLibrary(input, new Date(), artist.parse);
  if (!lib.songs.length) return NextResponse.json({ error: "sources-unavailable", sources: lib.sources }, { status: 503, headers: { "Cache-Control": "no-store" } });
  return NextResponse.json(lib, { headers: { "Cache-Control": "public, max-age=0, s-maxage=86400, stale-while-revalidate=604800" } });
}
