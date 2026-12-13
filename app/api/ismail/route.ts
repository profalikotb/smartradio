import { ARTISTS } from "@/lib/umm/artists";
import { artistLibraryResponse } from "@/lib/server/artistLibrary";

/** GET /api/ismail → the ismail song library (songs → versions) from the Internet Archive. */
export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function GET() {
  return artistLibraryResponse(ARTISTS.ismail);
}
