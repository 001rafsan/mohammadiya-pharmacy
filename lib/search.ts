import { cats, problems } from "./cats";
import { generics } from "./generics";
import { products, type Product } from "./products";
import { labs } from "./labs";

const clean = (s: string) => s.toLowerCase().normalize("NFC").replace(/[^a-z0-9\u0980-\u09ff]+/g, " ").trim();
/** One line of text per product with every word a customer may use for it, in English, Bangla and Banglish. */
const index = products.map((p) => {
  const c = cats.find((x) => x.id === p.cat)!, pr = p.probs.map((i) => problems.find((x) => x.id === i)!);
  return { p, name: clean(p.name), gen: clean(p.gen ? generics[p.gen].name : ""), rest: clean([p.maker, p.sub, p.sec, c.name, c.bn, p.plain, ...pr.flatMap((x) => [x.name, x.bn, x.find])].join(" ")) };
});
const spell: Record<string, string> = { osud: "medicine", oshudh: "medicine", tablet: "tablet", nappa: "napa", secalo: "seclo", serjel: "sergel", sarjel: "sergel", orsalin: "orsaline", orsalain: "orsaline", gastrik: "gastric", vitamine: "vitamin", dayper: "diaper", daiper: "diaper", shabon: "soap", shampu: "shampoo", dudh: "milk", modhu: "honey", madhu: "honey", biral: "cat", kukur: "dog", inhelar: "inhaler", glucometer: "glucose meter", oximetre: "oximeter" };

/** How many letters differ, up to 2. Enough to forgive one typing mistake. */
function near(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1 || a[0] !== b[0]) return false; let i = 0, j = 0, d = 0;
  while (i < a.length && j < b.length) { if (a[i] === b[j]) { i++; j++; continue; } if (++d > 1) return false; if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; } } return d + (a.length - i) + (b.length - j) <= 1;
}
export function search(q: string): Product[] {
  const ws = clean(q).split(" ").filter(Boolean).flatMap((w) => (spell[w] ?? w).split(" ")); if (!ws.length) return [];
  const score = (loose: boolean) => index.map(({ p, name, gen, rest }) => {
    let s = 0; for (const w of ws) { const n = name.split(" "), g = gen.split(" "); if (n[0] === w) s += 60; else if (n[0].startsWith(w)) s += 40; else if (n.some((x) => x.startsWith(w))) s += 28; else if (g.some((x) => x.startsWith(w))) s += 22; else if (w.length > 1 && ` ${rest}`.includes(" " + w)) s += 8; else if (loose && w.length > 3 && (n.some((x) => near(w, x)) || g.some((x) => near(w, x)))) s += 14; else return { p, s: 0 }; } return { p, s };
  }).filter((x) => x.s).sort((a, b) => b.s - a.s).map((x) => x.p);
  const exact = score(false); return exact.length ? exact : score(true);
}
export function suggest(q: string) {
  const k = clean(q); if (!k) return { items: [], probs: [], gens: [], tests: [] };
  const hit = (s: string) => ` ${clean(s)}`.includes(" " + k);
  return { items: search(q).slice(0, 6), probs: problems.filter((p) => hit(`${p.name} ${p.bn} ${p.find}`)).slice(0, 3), gens: Object.entries(generics).filter(([, g]) => hit(g.name)).slice(0, 3).map(([id, g]) => ({ id, name: g.name })), tests: labs.filter((l) => hit(`${l.name} ${l.plain} ${l.find ?? ""}`)).slice(0, 2) };
}
