"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Bell, Rotate3d, ScanLine } from "lucide-react";
import { DoseInput, Off, Pic, Price, Save, Step } from "@/components/ui/bits";
import { fly } from "@/components/ui/Card";
import { lasts, need, parse, saying, type Dose } from "@/lib/dose";
import { cx, dayLong, plural, plusDays, r2, taka, today } from "@/lib/format";
import { each, generic, off, packOf, product } from "@/lib/products";
import { slugOf } from "@/lib/format";
import { source } from "@/lib/photos";
import { areas, speeds } from "@/lib/site";
import { get, makeId, MAX, put, qtyOf, say, set, unitMrp, unitPrice, useStore } from "@/lib/store";

const Turntable = dynamic(() => import("@/components/three/Turntable"), { ssr: false });

/** Top of the product page: the pack in 3D, the price, and how many you need. */
export function Buy({ slug }: { slug: string }) {
  const p = product(slug)!, g = generic(p), photo = source(slug), [box, setBox] = useState(false), [n, setN] = useState(1), [live, setLive] = useState(false), [go3, setGo3] = useState(false), left = useRef<HTMLDivElement>(null), area = useStore((s) => s.area), inCart = useStore((s) => qtyOf(s, slug, box)), zone = areas.find((a) => a.name === area)?.zone ?? "dhaka", price = unitPrice(p, box), mrp = unitMrp(p, box);
  useEffect(() => { set((s) => ({ seen: [slug, ...s.seen.filter((x) => x !== slug)].slice(0, 12) })); const t = setTimeout(() => setGo3(true), 250); return () => clearTimeout(t); }, [slug]);
  const add = (q: number, b = box) => { put(slug, qtyOf(get(), slug, b) + q, b); fly(left.current); setTimeout(() => set({ drawer: true }), 650); };
  return (
    <div className="grid items-start gap-x-14 gap-y-8 lg:grid-cols-[1.08fr_1fr]">
      <div ref={left} className="min-w-0 lg:sticky lg:top-[96px]"><div className="tile relative aspect-square max-h-[calc(100svh-190px)] w-full sm:min-h-[340px] overflow-hidden rounded-[28px] max-sm:aspect-[1/.9] lg:rounded-[36px]">
        <Pic slug={slug} first alt={`${photo ? "Photo" : "Drawing"} of ${p.name}`} className={cx("mx-auto h-full -translate-y-[3.9%] scale-[.928] object-contain transition-opacity duration-500", live && "opacity-0")} />{go3 && !photo && <Turntable slug={slug} onReady={() => setLive(true)} />}
        {p.rx && <span className="tag absolute left-5 top-5 !min-h-9 !bg-white">Prescription</span>}<Save slug={slug} name={p.name} className="absolute right-4 top-4 z-[2] size-12! bg-white" /></div>
        <p className="mt-3 text-[15px] text-muted">{photo ? <>Photo from {photo.href ? <a href={photo.href} className="link inline-flex min-h-11 items-center">{photo.who}</a> : photo.who}{photo.href && <>, <Link href="/credits" className="link inline-flex min-h-11 items-center">CC BY-SA 3.0</Link></>}. The pack or its size may look different, so read what is written on it.</> : <><span className="mr-1.5 inline-flex items-center gap-1.5 font-medium text-ink"><Rotate3d size={18} aria-hidden />Drag to turn it.</span>This is our own drawing. The real pack may look different, so read the name and strength on it.</>}</p></div>
      <div className="min-w-0">
        <h1 className="title-lg text-[clamp(2.3rem,4.4vw,4rem)]!">{p.name}</h1><p className="mt-2 text-[17.5px]">{p.sub}</p>
        <p className="mt-1.5 flex flex-wrap gap-x-5 text-[16px]">{g && p.gen && <Link href={`/generic/${p.gen}`} className="link inline-flex min-h-10 items-center">{g.name}</Link>}{p.maker !== "Assorted" && <Link href={`/brand/${slugOf(p.maker)}`} className="link inline-flex min-h-10 items-center">{p.maker}</Link>}</p>
        <p className="mt-3 max-w-[54ch] text-[17px]">{p.plain}</p>
        {p.box && <fieldset className="mt-6 grid grid-cols-2 gap-3"><legend className="sr-only">Strip or box</legend>{([[false, "One strip", packOf(p).replace("Strip of ", "")], [true, "Whole box", `${p.box} strips, 3% cheaper`]] as const).map(([v, t, x]) => <label key={t} className="pick !items-center"><span className="check !min-h-0"><input type="radio" name="pack" checked={box === v} onChange={() => { setBox(v); setN(1); }} /></span><span className="leading-tight"><span className="block font-medium">{t}</span><span className="text-[15px] text-muted">{x}</span></span></label>)}</fieldset>}
        <div className="mt-6 flex flex-wrap items-end justify-between gap-4"><div><Price big now={r2(price * n)} was={p.milk ? undefined : r2(mrp * n)} /><p className="num mt-1.5 text-[15.5px] text-muted">{each(p) > 0 && `${taka(box && p.n ? r2(price / (p.box! * p.n)) : each(p))} for one ${p.unit}. `}<Off p={p} /></p></div><Step value={n} min={1} max={MAX} label="How many" onChange={setN} /></div>
        <button type="button" onClick={() => { add(n); setN(1); }} className="btn capsule mt-4 !min-h-[58px] w-full !justify-start text-[17.5px]">Add to cart</button>{inCart > 0 && <p className="mt-2.5 text-[15.5px]"><b className="num">{inCart}</b> already in your cart. <button type="button" className="link min-h-11 font-medium" onClick={() => set({ drawer: true })}>Open cart</button></p>}
        {p.rx && <p className="mt-5 flex gap-3.5 rounded-[20px] bg-mist p-4 text-[16px]"><ScanLine size={24} aria-hidden className="mt-0.5 shrink-0" /><span>A doctor has to prescribe this medicine. Add a photo of the prescription at checkout, or <Link href="/prescription" className="link font-medium">send it now</Link>.</span></p>}
        {p.milk && <p className="mt-5 rounded-[20px] bg-mist p-4 text-[16px]"><b>Breast milk is best for your baby.</b> Doctors advise only breast milk for the first 6 months. Use this only when a doctor or health worker has told you to. By law we cannot give an offer on it.</p>}
        <dl className="mt-6 border-t border-line pt-4 text-[16px]"><dt className="font-medium">Delivery to {area}</dt><dd className="num mt-1 text-muted">{speeds.filter((s) => s.zone === zone).map((s) => `${s.name}: ${s.time}, ${taka(s.price)}`).join(". ")}.</dd></dl>
        {g?.dose && p.n && p.n > 1 && p.unit !== "sachet" && <Count slug={slug} add={add} />}
      </div>
    </div>
  );
}
/** From "1+0+1 for 7 days" to a number of strips. */
function Count({ slug, add }: { slug: string; add: (n: number, box?: boolean) => void }) {
  const p = product(slug)!, mine = useStore((s) => (s.mine ? s.dose : null)), [own, setOwn] = useState<Dose | null>(null), dose = own ?? mine ?? parse(generic(p)!.dose), days = useStore((s) => s.days), t = need(dose, days), strips = Math.ceil(t / p.n!), over = strips * p.n! - t, boxes = p.box ? Math.floor(strips / p.box) : 0, rest = strips - boxes * (p.box ?? 0), cost = r2(boxes * unitPrice(p, true) + rest * p.price), course = useStore((s) => s.courses.find((c) => c.slug === slug)), names = [boxes && plural(boxes, "box", "boxes"), rest && plural(rest, "strip")].filter(Boolean).join(" and ");
  return <section aria-labelledby="count" className="mt-7 rounded-[26px] bg-mist p-4 sm:p-5"><h2 id="count" className="title-md px-1">How many do I need?</h2><p className="mb-4 mt-1.5 px-1 text-[16px] text-muted">Copy the numbers from your prescription.</p><DoseInput dose={dose} onChange={setOwn} />
    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 px-1"><Step value={days} min={1} max={90} label="Days" onChange={(d) => set({ days: d })} /><span className="font-medium">{days === 1 ? "day" : "days"}</span><span className="flex flex-wrap gap-1.5">{[7, 14, 30].map((d) => <button key={d} type="button" aria-pressed={days === d} className="chip !min-h-11 !min-w-11 justify-center !px-3.5" onClick={() => set({ days: d })}>{d}</button>)}</span></div>
    <p className="num mt-4 px-1 text-[17px]" aria-live="polite"><b>{plural(t, p.unit!)}</b>, so {names} for <b>{taka(cost)}</b>.{over > 0 && ` You will have ${over} left.`}</p>
    <div className="mt-4 flex flex-wrap gap-2.5"><button type="button" className="btn btn-ink btn-sm" onClick={() => { set({ mine: false }); setOwn(dose); if (boxes) put(slug, qtyOf(get(), slug, true) + boxes, true); if (rest) add(rest, false); else if (boxes) set({ drawer: true }); }}>Add {names}</button><button type="button" className="btn btn-line btn-sm" aria-pressed={!!course} onClick={() => { const from = today(), have = strips * p.n!; set((s) => ({ courses: [{ id: makeId(), slug, name: p.name, dose, have, from }, ...s.courses.filter((c) => c.slug !== slug)] })); say(`Lasts until ${dayLong(plusDays(from, lasts(have, dose) - 1))}. See My medicines.`); }}><Bell size={18} aria-hidden />{course ? "Update my reminder" : "Remind me before it runs out"}</button></div><p className="sr-only">{saying(dose)}</p></section>;
}
