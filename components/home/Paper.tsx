"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DoseMark, Pic } from "@/components/ui/bits";
import { Tilt } from "@/components/ui/Tilt";
import { need, write, type Dose } from "@/lib/dose";
import { r2, taka } from "@/lib/format";
import { product } from "@/lib/products";

const list: { hand: string; slug: string; dose: Dose; days: number }[] = [{ hand: "Tab. Napa 500", slug: "napa-500", dose: [1, 1, 1], days: 5 }, { hand: "Cap. Seclo 20", slug: "seclo-20", dose: [1, 0, 0], days: 14 }, { hand: "Tab. Alatrol", slug: "alatrol", dose: [0, 0, 1], days: 10 }];
const rows = list.map((l) => { const p = product(l.slug)!, n = need(l.dose, l.days), strips = Math.ceil(n / p.n!); return { ...l, p, n, strips, cost: r2(strips * p.price) }; });
/** Shows what happens to a prescription photo: each handwritten line is read and turned into a pack and a price. */
export function Paper() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; gsap.registerPlugin(ScrollTrigger);
    const c = gsap.context(() => { const t = gsap.timeline({ scrollTrigger: { trigger: "[data-paper]", start: "top 66%" } }); t.from("[data-paper]", { rotate: -9, y: 70, opacity: 0, duration: 0.9, ease: "power3.out" }).fromTo("[data-beam]", { top: "24%", opacity: 0 }, { top: "88%", opacity: 1, duration: 1.7, ease: "none" }, "-=.25").to("[data-beam]", { opacity: 0, duration: 0.25 }); rows.forEach((_, i) => { t.fromTo(`[data-mark="${i}"]`, { scaleX: 0 }, { scaleX: 1, duration: 0.4, ease: "power2.inOut" }, 0.95 + i * 0.5).from(`[data-got="${i}"]`, { x: -70, opacity: 0, duration: 0.7, ease: "power3.out" }, 1.15 + i * 0.5); }); t.from("[data-sum]", { opacity: 0, y: 14, duration: 0.5 }, "-=.3"); }, ref);
    return () => c.revert();
  }, []);
  return (
    <section ref={ref} className="wrap grid items-center gap-x-16 gap-y-12 overflow-x-clip py-20 lg:grid-cols-[1fr_1.05fr] lg:py-28">
      <div className="tile grid place-items-center rounded-[36px] px-4 py-10 sm:px-10 lg:min-h-[640px]"><Tilt max={5}><div data-paper className="relative mx-auto w-full max-w-[420px] -rotate-2 overflow-hidden rounded-[6px] bg-white px-6 pb-9 pt-6 shadow-[0_2px_3px_rgba(12,18,34,.08),0_50px_60px_-34px_rgba(7,42,94,.6)] sm:px-9" role="img" aria-label="A handwritten prescription: Napa 500, 1+1+1 for 5 days. Seclo 20, 1+0+0 for 14 days. Alatrol, 0+0+1 for 10 days.">
        <div className="flex justify-between border-b border-ink pb-3 text-[13px] leading-snug" aria-hidden><span><b className="block text-[16px] font-medium">Doctor’s name</b>MBBS, FCPS</span><span className="text-right">Name, age<br />Date</span></div>
        <p aria-hidden className="mt-4 text-[32px] font-medium leading-none">℞</p>
        <div aria-hidden className="mt-3 grid gap-6 font-[Hand] text-[30px] leading-[.95] text-[#1c39a0] sm:text-[35px]">{rows.map((r, i) => <p key={r.slug} className="relative isolate w-max max-w-full pr-3"><span data-mark={i} className="absolute -inset-x-2 bottom-0 top-1 -z-10 origin-left -rotate-1 rounded-[6px] bg-leaf/60" />{i + 1}. {r.hand}<br /><span className="pl-8">{write(r.dose)}, {r.days} days</span></p>)}</div>
        <span data-beam aria-hidden className="absolute inset-x-0 top-[24%] h-24 -translate-y-full bg-gradient-to-b from-transparent to-[#6cf59a66] opacity-0 shadow-[0_1px_0_#2fd873]" />
      </div></Tilt></div>
      <div><h2 className="title-lg">Hard to read? <i className="say">Not for us.</i></h2><p className="mt-5 max-w-[48ch] text-[17px] text-muted">Take a photo of the prescription. A pharmacist reads it, counts the tablets and calls you with the price. You pay only after you say yes.</p>
        <ul className="mt-7 border-t border-line">{rows.map((r, i) => <li key={r.slug} data-got={i} className="border-b border-line"><Link href={`/p/${r.slug}`} className="group flex items-center gap-4 py-3"><Pic slug={r.slug} className="tile size-19 rounded-[18px]" /><span className="min-w-0 flex-1"><span className="block text-[19px] font-medium leading-tight tracking-tight underline-offset-4 group-hover:underline">{r.p.name}</span><span className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] text-muted"><DoseMark dose={r.dose} className="text-ink" />{r.n} tablets, {r.strips} {r.strips === 1 ? "strip" : "strips"}</span></span><span className="num text-[19px] font-medium">{taka(r.cost)}</span></Link></li>)}</ul>
        <div data-sum className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4"><Link href="/prescription" className="btn capsule">Send a photo</Link><span className="num text-[17px]">This one comes to <b className="font-medium">{taka(r2(rows.reduce((s, r) => s + r.cost, 0)))}</b></span></div></div>
    </section>
  );
}
