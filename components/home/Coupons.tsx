"use client";
import Link from "next/link";
import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Pic } from "@/components/ui/bits";
import { codes } from "@/lib/site";
import { say } from "@/lib/store";
const pics = ["napa-500", "seclo-20", "cerave-cream"];
/** Offer codes as paper coupons with a torn edge. */
export function Coupons({ wide }: { wide?: boolean }) {
  const [done, set] = useState("");
  return <ul className={wide ? "grid gap-4 lg:grid-cols-3" : "rail lg:mx-0! lg:grid! lg:grid-cols-3! lg:px-0!"}>{codes.map((c, i) => <li key={c.code} className={`stub flex border border-line bg-white ${wide ? "" : "w-[min(86vw,400px)] lg:w-auto"}`}><div className="tile grid w-[var(--cut)] shrink-0 place-items-center"><Pic slug={pics[i]} className="w-[112%] max-w-none" /></div>
    <div className="flex min-w-0 flex-1 flex-col border-l border-dashed border-[#b6c1cf] p-4 sm:p-5"><h3 className="text-[19px]">{c.title}</h3><p className="mt-1 text-[15px] leading-snug text-muted">{c.text}</p><div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3.5"><span className="num text-[14px] text-muted">Over ৳{c.min.toLocaleString("en-IN")}</span><button type="button" className="inline-flex min-h-10 items-center gap-2 rounded-[10px] border border-dashed border-ink/50 px-3.5 text-[15px] font-medium tracking-[.03em] transition-colors hover:bg-ink hover:text-white" onClick={() => { navigator.clipboard?.writeText(c.code).catch(() => {}); set(c.code); say(`${c.code} is copied. Paste it at checkout.`); }}>{c.code}{done === c.code ? <Check size={16} aria-label="Copied" /> : <Copy size={16} aria-label="Copy" />}</button></div></div></li>)}</ul>;
}
export const CouponRow = () => <section aria-label="Offer codes" className="wrap overflow-x-clip pt-6 lg:pt-8"><Coupons /><p className="mt-4 text-center text-[15px] text-muted">Next-day delivery is free over ৳999. <Link href="/offers" className="link">All offers</Link></p></section>;
