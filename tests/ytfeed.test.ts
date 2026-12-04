import { afterEach, describe, expect, it, vi } from "vitest";
import { GET } from "@/app/api/yt-feed/route";

const xml = `<feed><title>تكوين Taqueen</title>
<entry><yt:videoId>gGYBZW08-1E</yt:videoId><title>هل يجوز إمامة المرأة للصلاة؟</title><published>2026-12-03T13:00:14+00:00</published></entry>
<entry><yt:videoId>68iU76s1VXY</yt:videoId><title>معركة صفين: من الحرب إلى خدعة التحكيم؛ القصة الكاملة مع د. إبراهيم العسال</title><published>2026-12-02T18:13:37+00:00</published></entry>
<entry><yt:videoId>ScPWuffDoso</yt:videoId><title>ماذا فعل الخليفة عثمان بن عفان وقت الحصار؟</title><published>2026-11-29T13:20:58+00:00</published></entry>
<entry><yt:videoId>48kOzo7fXXk</yt:videoId><title>كيف وصل الصحابة إلى ساحة القتال؟ القصة الكاملة لموقعة الجمل مع د. إبراهيم العسال</title><published>2026-11-25T16:14:13+00:00</published></entry>
</feed>`;

afterEach(() => vi.unstubAllGlobals());

describe("/api/yt-feed", () => {
  it("returns only the series' full episodes (not clips), oldest first", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response(xml, { status: 200 })));
    const j = await (await GET(new Request("http://x/api/yt-feed?s=assal"))).json();
    expect(j.items.map((x: { id: string }) => x.id)).toEqual(["48kOzo7fXXk", "68iU76s1VXY"]);
  });
  it("refuses unknown series", async () => {
    expect((await GET(new Request("http://x/api/yt-feed?s=evil"))).status).toBe(404);
  });
});
