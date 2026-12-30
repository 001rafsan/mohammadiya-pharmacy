"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { Dialog } from "@/components/ui/Dialog";
import { Empty } from "@/components/ui/bits";
import { Grid } from "@/components/ui/Card";
import { cat, cats } from "@/lib/cats";
import { cx, plural, taka } from "@/lib/format";
import { each, off, product, type Product } from "@/lib/products";

const sorts = [["best", "Suggested"], ["low", "Lowest price"], ["high", "Highest price"], ["off", "Biggest discount"], ["name", "Name, A to Z"]] as const;
const PAGE = 24;
type F = { sec: string[]; maker: string[]; cat: string[]; max: number; kind: "" | "rx" | "otc"; offer: boolean };
const none: F = { sec: [], maker: [], cat: [], max: 0, kind: "", offer: false };

/** A product list with filters. `by` says which groups make sense on this page. */
export function Listing({ slugs, by = ["sec", "maker"], empty }: { slugs: string[]; by?: ("sec" | "maker" | "cat")[]; empty?: React.ReactNode }) {
  const all = useMemo(() => slugs.map((s) => product(s)!).filter(Boolean), [slugs]), [f, setF] = useState<F>(none), [sort, setSort] = useState<string>("best"), [n, setN] = useState(PAGE), [open, setOpen] = useState(false);
  const top = Math.ceil(Math.max(0, ...all.map((p) => p.price)) / 50) * 50, hasRx = all.some((p) => p.rx) && all.some((p) => !p.rx), change = (x: Partial<F>) => { setF({ ...f, ...x }); setN(PAGE); };
  const fits = (p: Product, skip?: keyof F) => (skip === "sec" || !f.sec.length || f.sec.includes(p.sec)) && (skip === "maker" || !f.maker.length || f.maker.includes(p.maker)) && (skip === "cat" || !f.cat.length || f.cat.includes(p.cat)) && (!f.max || p.price <= f.max) && (!f.kind || p.rx === (f.kind === "rx")) && (!f.offer || off(p) >= 10);
  const list = all.filter((p) => fits(p)); if (sort === "low") list.sort((a, b) => a.price - b.price); if (sort === "high") list.sort((a, b) => b.price - a.price); if (sort === "off") list.sort((a, b) => off(b) - off(a)); if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
  const count = (k: "sec" | "maker" | "cat") => { const m = new Map<string, number>(); all.forEach((p) => m.set(p[k], 0)); all.filter((p) => fits(p, k)).forEach((p) => m.set(p[k], m.get(p[k])! + 1)); return [...m].sort((a, b) => (k === "maker" ? a[0].localeCompare(b[0]) : 0)); };
  const label = { sec: "Shelf", maker: "Maker", cat: "Category" }, nameOf = (k: string, v: string) => (k === "cat" ? cat(v)!.name : v), on: [string, () => void][] = [...(["sec", "cat", "maker"] as const).flatMap((k) => f[k].map((v) => [nameOf(k, v), () => change({ [k]: f[k].filter((x) => x !== v) })] as [string, () => void])), ...(f.max ? [[`Up to ${taka(f.max)}`, () => change({ max: 0 })] as [string, () => void]] : []), ...(f.kind ? [[f.kind === "rx" ? "Needs a prescription" : "No prescription", () => change({ kind: "" })] as [string, () => void]] : []), ...(f.offer ? [["10% off or more", () => change({ offer: false })] as [string, () => void]] : [])];
  if (!all.length) return <>{empty ?? <Empty title="Nothing here yet" text="We have no products on this shelf right now." slug="napa-500"><Link href="/shop" className="btn capsule">See every category</Link></Empty>}</>;
  const filters = (id: string) => (
    <div className="grid gap-7">
      {by.filter((k) => new Set(all.map((p) => p[k])).size > 1).map((k) => <fieldset key={k}><legend className="mb-1 text-[17.5px] font-medium">{label[k]}</legend><Fold list={count(k)} on={f[k]} nameOf={(v) => nameOf(k, v)} toggle={(v) => change({ [k]: f[k].includes(v) ? f[k].filter((x) => x !== v) : [...f[k], v] })} /></fieldset>)}
      {top > 100 && <div><label htmlFor={`max-${id}`} className="flex items-baseline justify-between text-[17.5px] font-medium">Price <span className="num text-[16px] font-normal">{f.max ? `up to ${taka(f.max)}` : "any"}</span></label><input id={`max-${id}`} type="range" min={50} max={top} step={50} value={f.max || top} onChange={(e) => change({ max: +e.target.value >= top ? 0 : +e.target.value })} className="mt-1.5 h-11 w-full accent-[#0c1222]" /></div>}
      {hasRx && <fieldset><legend className="mb-1 text-[17.5px] font-medium">Prescription</legend>{([["", "Show both"], ["otc", "No prescription needed"], ["rx", "Needs a prescription"]] as const).map(([v, t]) => <label key={v} className="check"><input type="radio" name={`rx-${id}`} checked={f.kind === v} onChange={() => change({ kind: v })} />{t}</label>)}</fieldset>}
      <label className="check"><input type="checkbox" checked={f.offer} onChange={(e) => change({ offer: e.target.checked })} />Only 10% off or more</label>
    </div>);
  return (
    <div className="grid gap-x-12 lg:grid-cols-[250px_1fr]">
      <aside aria-label="Filters" className="max-lg:hidden"><div className="sticky top-[92px] max-h-[calc(100svh-120px)] overflow-y-auto pb-8 pl-1 pr-3 pt-2 [scrollbar-width:thin]" data-lenis-prevent>{filters("side")}</div></aside>
      <div>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3"><p className="num text-[17px]" aria-live="polite"><b>{plural(list.length, "product")}</b></p>
          <div className="flex items-center gap-2"><button type="button" onClick={() => setOpen(true)} className="btn btn-line btn-sm lg:hidden"><SlidersHorizontal size={18} aria-hidden />Filters{on.length > 0 && ` (${on.length})`}</button><label className="flex items-center gap-2"><span className="max-sm:sr-only">Sort by</span><select className="field !min-h-11 !w-auto !rounded-full !pr-3 font-medium" value={sort} onChange={(e) => setSort(e.target.value)}>{sorts.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select></label></div></div>
        {on.length > 0 && <div className="mb-6 flex flex-wrap gap-2">{on.map(([t, go]) => <button key={t} type="button" onClick={go} className="chip !min-h-10 bg-wash! border-transparent!"><span className="sr-only">Remove filter: </span>{t}<X size={16} aria-hidden /></button>)}<button type="button" className="link min-h-10 px-2 font-medium" onClick={() => change(none)}>Clear all</button></div>}
        {list.length ? <Grid key={sort} list={list.slice(0, n)} first={4} /> : <Empty title="Nothing fits these filters" text="Take one off and try again." slug="cotton-roll"><button type="button" className="btn capsule" onClick={() => change(none)}>Clear all filters</button></Empty>}
        {list.length > n && <div className="mt-12 text-center"><p className="num mb-3 text-muted">{n} of {list.length} shown</p><button type="button" className="btn btn-line" onClick={() => setN(n + PAGE)}>Show more</button></div>}
      </div>
      <Dialog side open={open} onClose={() => setOpen(false)} title="Filters"><div className="pb-24">{filters("sheet")}</div><div className="sticky -bottom-6 -mx-6 border-t border-line bg-white px-6 py-4"><button type="button" className="btn capsule w-full justify-start" onClick={() => setOpen(false)}>Show {plural(list.length, "product")}</button></div></Dialog>
    </div>
  );
}
/** Long lists of makers show the first eight until asked. */
function Fold({ list, on, toggle, nameOf }: { list: [string, number][]; on: string[]; toggle: (v: string) => void; nameOf: (v: string) => string }) {
  const [all, set] = useState(false), show = all ? list : list.filter(([v], i) => i < 8 || on.includes(v));
  return <>{show.map(([v, c]) => <label key={v} className={cx("check", !c && !on.includes(v) && "opacity-50")}><input type="checkbox" checked={on.includes(v)} onChange={() => toggle(v)} /><span className="flex-1 leading-tight">{nameOf(v)}</span><span className="num text-[15px] text-muted">{c}</span></label>)}{list.length > 8 && <button type="button" className="link mt-1 min-h-10 font-medium" onClick={() => set(!all)}>{all ? "Show fewer" : `Show all ${list.length}`}</button>}</>;
}
