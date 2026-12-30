/** "1+0+1" is how doctors in Bangladesh write a dose: morning + noon + night. */
export const times = [
  { id: 0, name: "Morning", bn: "সকাল", hour: "08:00", color: "bg-morning" },
  { id: 1, name: "Noon", bn: "দুপুর", hour: "14:00", color: "bg-noon" },
  { id: 2, name: "Night", bn: "রাত", hour: "21:00", color: "bg-night" },
] as const;
export type Dose = [number, number, number];
export const parse = (s?: string): Dose => { const a = (s ?? "1+0+1").split("+").map(Number); return [a[0] || 0, a[1] || 0, a[2] || 0]; };
export const write = (d: Dose) => d.join("+");
export const perDay = (d: Dose) => d[0] + d[1] + d[2];
export const need = (d: Dose, days: number) => perDay(d) * days;
export const lasts = (have: number, d: Dose) => (perDay(d) ? Math.floor(have / perDay(d)) : 0);
export const saying = (d: Dose) => { const t = times.filter((x) => d[x.id]).map((x) => `${d[x.id]} ${x.id === 2 ? "at night" : x.id === 1 ? "at noon" : "in the morning"}`); return t.length ? t.join(", ") : "None"; };
/** Reads "Napa 500 1+0+1 5 days" style lines typed by a customer. */
export function readLine(s: string) { const d = s.match(/(\d)\s*\+\s*(\d)\s*\+\s*(\d)/), n = s.match(/(\d+)\s*(?:days?|din|দিন)/i); return { name: s.replace(/(\d)\s*\+\s*(\d)\s*\+\s*(\d)/, "").replace(/(\d+)\s*(?:days?|din|দিন)/i, "").replace(/\b(tab|cap|syp|inj)\.?\s/gi, "").replace(/[,;]+/g, " ").trim(), dose: d ? ([+d[1], +d[2], +d[3]] as Dose) : null, days: n ? +n[1] : 0 }; }
