"use client";
import Link from "next/link";
import { useState } from "react";
import { Check, CircleAlert, X } from "lucide-react";
import { Pic } from "@/components/ui/bits";
import { Add } from "@/components/ui/Card";
import { cx, taka } from "@/lib/format";
import { generics, safeOf } from "@/lib/generics";
import { each, packOf, products, sameAs } from "@/lib/products";

const heads = { en: ["What it is for", "How to take it", "Before you take it", "Side effects"], bn: ["কেন খাবেন", "কীভাবে খাবেন", "খাওয়ার আগে", "পার্শ্বপ্রতিক্রিয়া"] };
/** The leaflet, in two languages. */
export function Leaflet({ gen }: { gen: string }) {
  const g = generics[gen], [l, set] = useState<"en" | "bn">("en");
  return <section aria-labelledby="leaflet"><div className="mb-7 flex flex-wrap items-center justify-between gap-4"><h2 id="leaflet" className="title-lg">About this medicine</h2><div role="group" aria-label="Language" className="flex rounded-full bg-mist p-1">{([["en", "English"], ["bn", "বাংলা"]] as const).map(([v, t]) => <button key={v} type="button" lang={v} aria-pressed={l === v} onClick={() => set(v)} className={cx("min-h-11 rounded-full px-5 font-medium transition-colors", l === v && "bg-ink text-white")}>{t}</button>)}</div></div>
    <dl lang={l} key={l} className="grid gap-x-14 gap-y-7 md:grid-cols-2">{g[l].map((t, i) => <div key={i} className="rise border-t border-[#c2ccd9] pt-4" style={{ "--i": i } as React.CSSProperties}><dt className="text-[19px] font-medium tracking-[-.02em]">{heads[l][i]}</dt><dd className="mt-1.5 max-w-[56ch] text-[17px]">{t}</dd></div>)}</dl>
    <p className="mt-7 text-[15.5px] text-muted">General information, not advice for you alone. Follow your doctor and the leaflet in the pack.</p></section>;
}
const says = { y: ["Fine for most", Check, "text-ok"], a: ["Ask a doctor first", CircleAlert, "text-ink"], n: ["Do not use", X, "text-sale"] } as const;
export function Safety({ gen }: { gen: string }) {
  const s = generics[gen].safe; if (!s) return null;
  return <section aria-labelledby="safe"><h2 id="safe" className="title-md mb-4">Is it safe with…</h2><ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">{safeOf.map((n, i) => { const [t, I, c] = says[s[i] as "y"]; return <li key={n} className={cx("flex items-center gap-3.5 rounded-[18px] px-4 py-3.5", s[i] === "n" ? "bg-[#fdf0ec]" : s[i] === "a" ? "bg-wash" : "bg-mist")}><I size={24} strokeWidth={2.6} aria-hidden className={cx("shrink-0", c)} /><span className="leading-tight"><span className="block font-medium">{n}</span><span className={cx("text-[15.5px]", s[i] === "a" ? "text-ink" : c)}>{t}</span></span></li>; })}</ul></section>;
}
/** Every brand of one medicine in our shop, cheapest tablet first. */
export function Brands({ gen, now }: { gen: string; now?: string }) {
  const list = sameAs(products.find((p) => p.gen === gen)!), max = Math.max(...list.map((p) => each(p) || p.price)); if (list.length < (now ? 2 : 1)) return null;
  return <section aria-labelledby="same"><h2 id="same" className="title-lg">{now ? "Same medicine, other brands" : "Brands we have"}</h2>{list.length > 1 && <p className="mt-3 max-w-[60ch] text-[17px] text-muted">The same medicine in the same strength. Ask your doctor or our pharmacist before you switch.</p>}
    <ul className="mt-7 grid gap-2.5 lg:grid-cols-2 lg:gap-x-5">{list.map((p, i) => { const e = each(p) || p.price; return <li key={p.slug} className={cx("grid grid-cols-[72px_1fr_auto] items-center gap-x-4 rounded-[20px] p-3 pr-4", p.slug === now ? "bg-wash" : "bg-mist")}><Pic slug={p.slug} className="tile size-[72px] rounded-2xl" />
      <div className="min-w-0"><p className="flex flex-wrap items-baseline justify-between gap-x-3"><Link href={`/p/${p.slug}`} aria-current={p.slug === now ? "page" : undefined} className="text-[17.5px] py-2 font-medium leading-tight underline-offset-4 hover:underline">{p.name}</Link><span className="num font-medium">{taka(e)}{each(p) > 0 && <span className="text-[15px] font-normal text-muted"> each</span>}</span></p><div className="mt-0.5 h-1.5 rounded-full bg-white"><div className={cx("h-full rounded-full", i ? "bg-[#9dc3ea]" : "bg-blue")} style={{ width: (e / max) * 100 + "%" }} /></div><p className="mt-1.5 text-[15px] leading-tight text-muted">{p.maker}. {packOf(p)}{p.slug === now && ". You are looking at this one"}</p></div><Add p={p} /></li>; })}</ul></section>;
}
