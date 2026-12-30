"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { UntilMidnight } from "@/components/ui/bits";
import { Rail } from "@/components/ui/Card";
import { today } from "@/lib/format";
import { todays, type Product } from "@/lib/products";
/** Twelve offers that change every midnight, in one long drawer. */
export function Offers() {
  const [list, set] = useState<Product[]>(() => todays("2026-01-01")); useEffect(() => set(todays(today())), []);
  return (
    <section className="px-2 lg:px-3"><div className="sky-deep overflow-clip rounded-[28px] pb-8 pt-12 text-white lg:rounded-[40px] lg:pb-10 lg:pt-16"><div className="inner">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-5"><div><h2 className="title-lg">Today’s <i className="say">offers</i></h2><p className="mt-3 text-[17px] text-white/90">A new set every day at midnight.</p></div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3"><p className="text-[clamp(2.1rem,4vw,3.5rem)] font-medium leading-none tracking-[-.05em]"><UntilMidnight /><span className="ml-2 text-[16px] font-normal tracking-normal text-white/90">left</span></p><Link href="/offers" className="btn btn-white">All offers</Link></div></div>
      <div className="[&_.rail]:-mx-[18px]! [&_.rail]:px-[18px]! lg:[&_.rail]:-mx-9! lg:[&_.rail]:px-9!"><Rail key={list[0].slug} list={list} label="Today’s offers" /></div>
    </div></div></section>
  );
}
