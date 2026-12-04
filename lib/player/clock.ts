/** "1:20" / "80" / "1:02:05" / "١:٢٠" / "1.20" → seconds; null when unreadable. */
export function parseClock(text: string): number | null {
  const t = text.trim().replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x660)).replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x6f0)).replace(/[.,،؛;٫]/g, ":");
  if (!/^\d{1,3}(?::\d{1,2}){0,2}$/.test(t)) return null;
  const parts = t.split(":").map(Number);
  if (parts.slice(1).some((x) => x > 59)) return null;
  return parts.reduce((a, x) => a * 60 + x, 0);
}
