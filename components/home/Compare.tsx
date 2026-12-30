"use client";
import Link from "next/link";
import { useState } from "react";
import { Add } from "@/components/ui/Card";
import { Pic } from "@/components/ui/bits";
import { generics } from "@/lib/generics";
import { cx, taka } from "@/lib/format";
import { each, packOf, products, sameAs } from "@/lib/products";

const picks = ["esomeprazole", "omeprazole", "montelukast", "atorvastatin", "metformin", "losartan"];
/** The same medicine from different makers, with the price of one tablet as a bar. */
export function Compare() {
  const [g, set] = useState(picks[0]), list = sameAs(products.find((p) => p.gen === g)!), max = Math.max(...list.map(each)), low = each(list[0]), best = Math.round((1 - low / max) * 100);
  return (
    <section className="wrap grid gap-x-20 gap-y-10 py-20 lg:grid-cols-[1fr_1.45fr] lg:py-28">
      <div><h2 className="title-lg">Same medicine, <i className="say">smaller bill</i></h2><p className="mt-5 max-w-[42ch] text-[17px] text-muted">Many brands hold the same medicine in the same strength. See what one tablet costs, then ask your doctor or our pharmacist before you switch.</p>
        <div className="mt-7 flex flex-wrap gap-2" role="group" aria-label="Medicine">{picks.map((id) => <button key={id} type="button" className="chip" aria-pressed={id === g} onClick={() => set(id)}>{generics[id].name.replace(" potassium", "")}</button>)}</div>
        <p className="num mt-9 text-[clamp(3.6rem,7vw,6rem)] font-medium leading-[.9] tracking-[-.06em]" aria-live="polite">{best}%<span className="mt-3 block text-[17px] font-normal leading-normal tracking-normal text-muted">between the highest and the lowest price</span></p></div>
      <ul key={g} className="self-center border-t border-line">{list.map((p, i) => <li key={p.slug} className="rise grid grid-cols-[76px_1fr_auto] items-center gap-x-4 border-b border-line py-3.5 sm:gap-x-5" style={{ "--i": i } as React.CSSProperties}><Link href={`/p/${p.slug}`} tabIndex={-1} aria-hidden><Pic slug={p.slug} className="tile size-19 rounded-[18px]" /></Link>
        <div className="min-w-0"><p className="flex flex-wrap items-baseline justify-between gap-x-4"><Link href={`/p/${p.slug}`} className="py-1.5 text-[19px] font-medium tracking-tight underline-offset-4 hover:underline">{p.name} <span className="text-[15px] font-normal text-muted">{p.maker}</span></Link><span className="num text-[19px] font-medium tracking-tight">{taka(each(p))} <span className="text-[15px] font-normal text-muted">each</span></span></p>
          <div className="mt-1.5 h-1.5 rounded-full bg-mist"><div className={cx("h-full rounded-full", i ? "bg-[#9dc3ea]" : "bg-blue")} style={{ width: (each(p) / max) * 100 + "%" }} /></div><p className="num mt-2 text-[14.5px] text-muted">{packOf(p)}, {taka(p.price)}</p></div><Add p={p} round /></li>)}</ul>
    </section>
  );
}
