"use client";
import Link from "next/link";
import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Head, Pic } from "@/components/ui/bits";
import { problem } from "@/lib/cats";
import { taka } from "@/lib/format";
import { product } from "@/lib/products";

const tabs = [
  ["Vitamins", "/shop/supplements", "revital-h-women", "garlic-oil-softgels centrum-women ashwagandha-ksm66 ceevit"],
  ["Medicines", "/shop/medicine", "napa-extra", "sergel-20 monas-10 orsaline-n fexo-120"],
  ["Skin and hair", "/shop/skin", "cerave-cream", "ordinary-niacinamide skin-cafe-sunscreen kirkland-minoxidil parachute-onion-oil"],
  ["Baby and mom", "/shop/baby", "supermom-pants-l", "sudocrem himalaya-baby-lotion twinkle-feeder happy-nappy-wipes"],
  ["Health devices", "/shop/devices", "omron-hem-7120", "contour-plus-meter jumper-oximeter digital-thermometer camry-scale"],
] as const;
/** One product stands large behind frosted glass, four more beside it. */
export function Picks() {
  const [t, set] = useState(0), [name, href, main, rest] = tabs[t], p = product(main)!;
  return (
    <section className="wrap overflow-x-clip py-14 lg:py-20"><Head title={<>Often in <i className="say">the bag</i></>} href={href} label={`See all: ${name.toLowerCase()}`} />
      <div role="tablist" aria-label="Kind of product" className="noscroll -mx-4 -mt-2 mb-7 flex gap-2 overflow-x-auto px-4 pb-1">{tabs.map(([n], i) => <button key={n} role="tab" type="button" id={`tab-${i}`} aria-selected={i === t} aria-controls="often" className="chip" onClick={() => set(i)}>{n}</button>)}</div>
      <div id="often" role="tabpanel" aria-labelledby={`tab-${t}`} key={t} className="grid gap-3 lg:grid-cols-[1fr_1.75fr] lg:gap-3.5">
        <article className="tile rise relative flex min-h-[340px] overflow-hidden rounded-[28px] p-3">
          <Pic slug={main} className="absolute right-[-14%] md:max-lg:right-[6%] top-1/2 w-[min(84%,400px)] max-w-none -translate-y-1/2 max-sm:right-[-22%] max-sm:w-[104%]" />
          <div className="frost relative flex w-[min(62%,250px)] flex-col rounded-[20px] p-4 sm:p-5"><h3 className="text-[24px] leading-[1.05] sm:text-[26px]"><Link href={`/p/${p.slug}`} className="after:absolute after:inset-0">{p.name}</Link></h3><p className="mt-2 text-[15px] leading-snug text-ink/80">{p.plain}</p>
            <div className="mt-auto pt-4"><p className="flex flex-wrap gap-1.5">{p.probs.slice(0, 1).map((x) => <span key={x} className="tag bg-white/70!">{problem(x)!.name}</span>)}<span className="tag bg-white/70!">{p.sub}</span></p><p className="num mt-3 text-[22px] font-medium tracking-tight">{taka(p.price)}</p><span className="btn capsule mt-3">See it</span></div></div>
        </article>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:gap-3.5">{rest.split(" ").map((s, i) => <li key={s} className="rise" style={{ "--i": i * 2 + 2 } as React.CSSProperties}><Card p={product(s)!} /></li>)}</ul>
      </div>
    </section>
  );
}
