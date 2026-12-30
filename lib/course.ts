import { iso, plusDays, today } from "./format";
import { lasts, perDay, times, write } from "./dose";
import type { Course } from "./store";
const days = (a: string, b: string) => Math.round((+new Date(b + "T12:00:00") - +new Date(a + "T12:00:00")) / 864e5);
/** What is left today, and the last day it covers. */
export const status = (c: Course) => { const gone = Math.max(0, days(c.from, today())), left = Math.max(0, c.have - gone * perDay(c.dose)), end = plusDays(c.from, lasts(c.have, c.dose) - 1), n = Math.max(0, days(today(), end) + 1); return { left, end, days: n }; };
/** A calendar file with one daily alarm for each time, and one three days before the medicine runs out. Works in every phone calendar. */
export function calendar(list: Course[]) {
  const z = (s: string) => s.replace(/-/g, ""), esc = (s: string) => s.replace(/([,;\\])/g, "\\$1"), stamp = new Date().toISOString().replace(/[-:]|\.\d+/g, ""), ev: string[] = [];
  for (const c of list) { const s = status(c); if (!s.days) continue; const alarm = (t: string) => ["BEGIN:VALARM", "ACTION:DISPLAY", "TRIGGER:PT0M", `DESCRIPTION:${t}`, "END:VALARM"];
    times.forEach((t) => { if (!c.dose[t.id]) return; const h = t.hour.replace(":", "") + "00", name = esc(`${c.name}: ${c.dose[t.id]} now`); ev.push("BEGIN:VEVENT", `UID:${c.id}-${t.id}@mohammadiya`, `DTSTAMP:${stamp}`, `DTSTART:${z(today())}T${h}`, "DURATION:PT5M", `RRULE:FREQ=DAILY;COUNT=${s.days}`, `SUMMARY:${name}`, `DESCRIPTION:${esc(write(c.dose))}`, ...alarm(name), "END:VEVENT"); });
    const r = plusDays(s.end, -2), day = r < today() ? today() : r, name = esc(`${c.name} runs out soon`); ev.push("BEGIN:VEVENT", `UID:${c.id}-end@mohammadiya`, `DTSTAMP:${stamp}`, `DTSTART:${z(day)}T100000`, "DURATION:PT5M", `SUMMARY:${name}`, ...alarm(name), "END:VEVENT"); }
  const text = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Mohammadiya//Medicine//EN", ...ev, "END:VCALENDAR", ""].join("\r\n"), u = URL.createObjectURL(new Blob([text], { type: "text/calendar" })), a = document.createElement("a"); a.href = u; a.download = `my-medicines-${iso(new Date())}.ics`; a.click(); setTimeout(() => URL.revokeObjectURL(u), 4000);
}
