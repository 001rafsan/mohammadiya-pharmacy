"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Organ } from "@/components/three/Organ";
import { organFile } from "@/components/three/glass";
import { body } from "@/lib/body";
import { problem } from "@/lib/cats";
import { cx, plural, taka } from "@/lib/format";
import { doctors, lab } from "@/lib/labs";
import { products } from "@/lib/products";
import { scrollToY } from "@/lib/scroll";

const many = (id: string) => products.filter((p) => (p.probs as string[]).includes(id)).length;
const spots = ["left-[1%] top-[13%]", "right-[0%] top-[25%]", "left-[0%] bottom-[25%]", "right-[4%] bottom-[12%]"];
/** Pick the place that hurts: the page turns to that organ, and shows the medicine, the test and the doctor for it. */
export function Body() {
  const sec = useRef<HTMLElement>(null), [i, setI] = useState(0), b = body[i], doc = doctors.find((d) => d.id === b.doctor)!, total = products.filter((p) => p.probs.some((x) => b.probs.includes(x))).length;
  const notes = [...b.probs.map((id) => ({ href: `/problem/${id}`, t: problem(id)!.name, x: plural(many(id), "product") })), ...b.tests.slice(0, 1).map((id) => ({ href: `/lab-tests?add=${id}`, t: `${lab(id)!.name} at home`, x: `Lab test, ${taka(lab(id)!.price)}` }))].slice(0, 3);
  notes.push({ href: `/doctors?d=${doc.id}`, t: doc.id === "gp" ? "Talk to a doctor" : `${doc.name} doctor`, x: `From ${taka(doc.fee)}` });
  // On a large screen the list follows the scroll, like a book whose pages turn by themselves.
  useEffect(() => {
    const el = sec.current!, wide = matchMedia("(min-width: 1024px)"); let raf = 0;
    const f = () => { raf = 0; if (!wide.matches) return; const r = el.getBoundingClientRect(), room = r.height - innerHeight; if (room < 50) return; const k = Math.max(0, Math.min(0.9999, -r.top / room)); if (r.top < innerHeight && r.bottom > 0) setI(Math.floor(k * body.length)); }, on = () => { if (!raf) raf = requestAnimationFrame(f); };
    addEventListener("scroll", on, { passive: true }); f(); return () => { removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, []);
  // The next organ is fetched before it is needed.
  useEffect(() => { const n = body[i + 1]; if (n && i) organFile(n.id).catch(() => {}); }, [i]);
  const jump = (k: number) => { if (!matchMedia("(min-width: 1024px)").matches) return setI(k); const el = sec.current!, room = el.offsetHeight - innerHeight; scrollToY(scrollY + el.getBoundingClientRect().top + (room * (k + 0.5)) / body.length); };
  return (
    <section ref={sec} id="body" className="relative lg:h-[calc(100svh+8*30svh)]">
      <div className="lg:sticky lg:top-0 lg:h-[100svh] lg:overflow-clip lg:pt-[76px]"><div className="wrap grid gap-x-10 py-16 lg:h-full lg:grid-cols-[minmax(0,25rem)_1fr] lg:items-center lg:py-0">
        <div className="min-w-0"><h2 className="title-lg lg:whitespace-nowrap lg:text-[2.6rem]!">Where does it <i className="say">hurt?</i></h2>
          {/* Phone: a row of names. Large screen: the list. */}
          <div className="noscroll -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-1 lg:hidden" role="group" aria-label="Part of the body">{body.map((x, k) => <button key={x.id} type="button" className="chip" aria-pressed={k === i} onClick={(e) => { jump(k); e.currentTarget.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" }); }}>{x.name}</button>)}</div>
          <ul className="mt-[3.2svh] border-t border-line max-lg:hidden">{body.map((x, k) => <li key={x.id} className="border-b border-line"><button type="button" aria-expanded={k === i} onClick={() => jump(k)} className={cx("flex min-h-[min(50px,6.2svh)] w-full items-center justify-between gap-4 text-left text-[18px] font-medium tracking-[-.015em] transition-colors", k === i ? "text-ink" : "text-muted hover:text-ink")}>{x.name}<span lang="bn" className="text-[15px] font-normal">{x.bn}</span></button>
            <div className="fold" data-open={k === i}><div><p className="text-[15.5px] leading-snug text-muted">{x.line}</p><Link href={x.probs.length ? `/problem/${x.probs[0]}` : "/lab-tests"} className="btn btn-ink btn-sm my-3.5">See what helps<ArrowRight size={17} aria-hidden /></Link></div></div></li>)}</ul>
          <p className="mt-4 text-[14.5px] leading-snug text-muted max-lg:hidden">Chest pain, trouble breathing, a fit or heavy bleeding? Do not order. Call <a href="tel:999" className="link font-medium text-ink">999</a>.</p>
        </div>
        <div className="relative mx-auto aspect-square w-full max-w-[min(720px,82svh)] max-lg:mt-4">
          <Rings />
          <Organ id={b.id} hold className="absolute inset-[9%]" />
          <ul key={b.id} className="max-lg:hidden">{notes.map((n, k) => <li key={n.href} className={cx("rise absolute z-[2]", spots[k])} style={{ "--i": k * 3 + 4 } as React.CSSProperties}><Link href={n.href} className="group flex items-center gap-3 rounded-[16px] bg-white/85 py-2 pl-4 pr-2 shadow-[0_14px_34px_-16px_rgba(7,42,94,.45),0_0_0_1px_rgba(12,18,34,.06)]"><span className="leading-tight"><span className="block font-medium">{n.t}</span><span className="num text-[14px] text-muted">{n.x}</span></span><span className="go size-9!"><ArrowRight size={16} aria-hidden /></span></Link></li>)}</ul>
        </div>
        <div className="lg:hidden"><p className="text-[17px] text-muted">{b.line}</p><ul className="mt-4 grid gap-2">{notes.map((n) => <li key={n.href}><Link href={n.href} className="flex items-center justify-between gap-3 rounded-[16px] bg-mist py-2.5 pl-4 pr-2.5"><span className="leading-tight"><span className="block font-medium">{n.t}</span><span className="num text-[14.5px] text-muted">{n.x}</span></span><span className="go size-9!"><ArrowRight size={16} aria-hidden /></span></Link></li>)}</ul><p className="mt-4 text-[15px] text-muted">Chest pain, trouble breathing, a fit or heavy bleeding? Do not order. Call <a href="tel:999" className="link font-medium text-ink">999</a>.</p></div>
        <p className="sr-only" aria-live="polite">{b.name}: {plural(total, "product")}</p>
      </div></div>
    </section>
  );
}
/** Thin rings around the organ, with a soft green light behind it. */
const Rings = () => <svg viewBox="0 0 700 700" aria-hidden className="absolute inset-0 size-full"><defs><radialGradient id="glow"><stop offset="0" stopColor="#8df5b4" stopOpacity=".55" /><stop offset=".55" stopColor="#bfe0fb" stopOpacity=".5" /><stop offset="1" stopColor="#e6f1fb" stopOpacity="0" /></radialGradient></defs><circle cx="350" cy="350" r="330" fill="url(#glow)" />{[214, 282, 348].map((r) => <circle key={r} cx="350" cy="350" r={r} fill="none" stroke="#c3d2e2" strokeWidth="1" />)}</svg>;
