/** Groups a flat list of YouTube videos ("Serial – cast – الحلقة 3 من 30 · 12 د (القناة)") into one entry per serial. */
export interface GroupEp {
  id: string;
  i: number;
  /** Episode name, e.g. «الحلقة 3» or «الحمار المربوط». */
  label: string;
  /** Duration and (when it differs between episodes) source. */
  meta: string;
  /** Sub-heading inside the serial (e.g. the cast of that season); "" when none. */
  section: string;
}
export interface VideoGroup {
  key: string;
  name: string;
  sub: string;
  source: string;
  eps: GroupEp[];
}

const SEP = " – ";
const SRC = /\s*\(([^()]*)\)\s*$/;

export function groupVideos(items: { id: string; i: number; title: string }[]): VideoGroup[] {
  const map = new Map<string, { id: string; i: number; rest: string }[]>();
  for (const it of items) {
    const t = it.title.trim();
    const k = t.indexOf(SEP);
    const name = (k > 0 ? t.slice(0, k) : t.replace(SRC, "")).trim();
    const rest = k > 0 ? t.slice(k + SEP.length) : (SRC.exec(t)?.[0] ?? "").trim();
    map.set(name, [...(map.get(name) ?? []), { id: it.id, i: it.i, rest }]);
  }
  return [...map].map(([full, rows]) => {
    // «قشتمر (عن رواية نجيب محفوظ)» → name «قشتمر», note in the subtitle.
    const note = rows.length > 1 ? (SRC.exec(full)?.[1] ?? "") : "";
    const name = note ? full.replace(SRC, "") : full;
    const srcs = rows.map((r) => SRC.exec(r.rest)?.[1] ?? "");
    const source = srcs.every((s) => s && s === srcs[0]) ? srcs[0]! : "";
    const parsed = rows.map((r, j) => {
      const body = r.rest.replace(SRC, "").trim();
      const [head, ...tail] = body.split(" · ");
      const meta = [...tail, source ? "" : srcs[j]!].filter(Boolean).join(" · ");
      return { segs: (head ?? "").split(SEP).filter(Boolean), meta };
    });
    let sub = note;
    if (rows.length === 1) {
      const one = [parsed[0]!.segs.join(SEP), parsed[0]!.meta].filter(Boolean).join(" · ");
      sub = [note, one].filter(Boolean).join(" · ");
      return { key: full, name, sub, source, eps: [{ id: rows[0]!.id, i: rows[0]!.i, label: "", meta: "", section: "" }] };
    }
    // Leading parts shared by every episode (usually the cast) become the subtitle.
    let n = 0;
    while (parsed.every((p) => p.segs.length > n + 1 && p.segs[n] === parsed[0]!.segs[n])) n++;
    if (n) sub = [note, parsed[0]!.segs.slice(0, n).join(SEP)].filter(Boolean).join(" · ");
    const rests = parsed.map((p) => p.segs.slice(n));
    // A first part repeated across episodes (e.g. each season's cast) becomes a sub-heading.
    const firsts = rests.filter((s) => s.length > 1).map((s) => s[0]!);
    const sectioned = firsts.length > 1 && new Set(firsts).size * 2 <= firsts.length;
    const eps = rows.map((r, j) => {
      const segs = rests[j]!;
      const section = sectioned && segs.length > 1 ? segs[0]! : "";
      const label = (section ? segs.slice(1) : segs).join(SEP).replace(/(الحلقة \d+) من \d+/, "$1").trim();
      return { id: r.id, i: r.i, label, meta: parsed[j]!.meta, section };
    });
    if (sectioned) {
      // Keep each section together, in first-appearance order.
      const order = [...new Set(eps.map((e) => e.section))];
      eps.sort((a, b) => order.indexOf(a.section) - order.indexOf(b.section));
    }
    return { key: full, name, sub, source, eps };
  });
}
