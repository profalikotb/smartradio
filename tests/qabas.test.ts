import { describe, expect, it } from "vitest";
import { EMPTY } from "@/lib/tafsir/progress";
import { FAWZI, markOpened, QABAS_EPISODES, QABAS_PRESENTERS, qabasKey, qabasUrl, toggleHeard } from "@/lib/qabas";

describe("قبس من نور النبوة", () => {
  it("has 31 numbered, unique episodes with official URLs", () => {
    expect(QABAS_EPISODES).toHaveLength(31);
    expect(QABAS_EPISODES.map((e) => e.n)).toEqual(Array.from({ length: 31 }, (_, i) => i + 1));
    expect(new Set(QABAS_EPISODES.map((e) => e.id)).size).toBe(31);
    for (const e of QABAS_EPISODES) expect(qabasUrl(e)).toMatch(/^https:\/\/misrquran\.gov\.eg\/episodedetails\/[0-9a-f-]{36}$/);
  });
  it("every credited presenter is a known chip; Fawzi Khalil has 14", () => {
    for (const e of QABAS_EPISODES) if (e.presenter) expect(QABAS_PRESENTERS as readonly string[]).toContain(e.presenter);
    expect(QABAS_EPISODES.filter((e) => e.presenter === FAWZI)).toHaveLength(14);
  });
  it("opening records last; heard toggles and survives reopening", () => {
    const e = QABAS_EPISODES[4]!;
    let p = markOpened({ ...EMPTY }, e, 1000);
    expect(p.last?.episodeId).toBe(qabasKey(e));
    expect(p.episodes[qabasKey(e)]?.done).toBe(false);
    p = toggleHeard(p, e);
    expect(p.episodes[qabasKey(e)]?.done).toBe(true);
    p = markOpened(p, e, 2000);
    expect(p.episodes[qabasKey(e)]?.done).toBe(true);
    expect(p.last?.at).toBe(2000);
    expect(toggleHeard(p, e).episodes[qabasKey(e)]?.done).toBe(false);
  });
});
