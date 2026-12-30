"use client";
import Link from "next/link";
import { Heart, Minus, Plus } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Organ } from "@/components/three/Organ";
import type { OrganId } from "@/components/three/glass";
import { perDay, times, write, type Dose } from "@/lib/dose";
import { cx, taka } from "@/lib/format";
import { off, pic, type Product } from "@/lib/products";
import { toggleSaved, useStore } from "@/lib/store";
import { base } from "@/lib/base";

/** A product picture on a clear background: a real photo if there is one, else our own drawing. */
export const Pic = ({ slug, className, first, alt = "" }: { slug: string; className?: string; first?: boolean; alt?: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={pic(slug)} width={640} height={640} alt={alt} loading={first ? "eager" : "lazy"} decoding="async" draggable={false} className={className} />
);
export const Head = ({ title, text, href, label }: { title: ReactNode; text?: string; href?: string; label?: string }) => (
  <div className="mb-7 flex flex-wrap items-end justify-between gap-x-10 gap-y-3 lg:mb-9"><div><h2 className="title-lg">{title}</h2>{text && <p className="mt-3 max-w-[54ch] text-[17px] text-muted">{text}</p>}</div>{href && <Link href={href} className="link inline-flex min-h-11 items-center font-medium">{label}</Link>}</div>
);
type HeadProps = { title: ReactNode; text?: ReactNode; children?: ReactNode; crumbs?: ReactNode };
/** Plain page top, for pages where people have work to do: checkout, orders, account. */
export const PageHead = ({ title, text, children, crumbs }: HeadProps) => (
  <div className="wrap pt-7 lg:pt-11">{crumbs}<h1 className="title-xl max-w-[18ch]">{title}</h1>{text && <p className="mt-4 max-w-[58ch] text-[17px] text-muted">{text}</p>}{children}</div>
);
/** Page top in a piece of sky, with a glass organ or something else on the right. */
export const Banner = ({ title, text, children, crumbs, organ, side }: HeadProps & { organ?: OrganId; side?: ReactNode }) => (
  <div className="px-2 pt-2 lg:px-3 lg:pt-3"><div className="sky-soft relative isolate overflow-hidden rounded-[28px] lg:rounded-[40px]">
    <div className={cx("inner relative grid gap-x-10 gap-y-7 pb-8 pt-4 lg:min-h-[330px] lg:pb-12 lg:pt-6", side ? "lg:grid-cols-[1.15fr_1fr]" : "lg:grid-cols-[1.5fr_1fr]")}>
      <div className="flex min-w-0 flex-col">{crumbs ?? <span className="h-4 lg:h-9" />}<div className={cx("my-auto", organ && "max-lg:pt-[126px]")}><h1 className="title-xl max-w-[16ch]">{title}</h1>{text && <p className="mt-4 max-w-[52ch] text-[17px] text-ink/75">{text}</p>}{children}</div></div>
      {side}
      {organ && <>
        <Organ id={organ} hold breathe first className="absolute -bottom-10 -right-2 -z-[1] aspect-square h-[calc(100%+76px)] max-lg:hidden xl:right-8" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${base}/organs/${organ}.webp`} alt="" width={1000} height={1000} className="absolute -right-10 -top-8 -z-[1] w-[222px] lg:hidden" /></>}
    </div>
  </div></div>
);
export const Crumbs = ({ list }: { list: [string, string?][] }) => <nav aria-label="You are here" className="mb-3 flex flex-wrap items-center gap-x-2 text-[15px] text-ink/70">{list.map(([n, h], i) => <span key={n + i} className="flex min-h-9 items-center gap-2">{i > 0 && <span aria-hidden>/</span>}{h ? <Link href={h} className="link inline-flex min-h-9 items-center">{n}</Link> : <span aria-current="page">{n}</span>}</span>)}</nav>;

export const Price = ({ now, was, big }: { now: number; was?: number; big?: boolean }) => (
  <span className="num inline-flex flex-wrap items-baseline gap-x-2"><span className={big ? "text-[38px] font-medium leading-none tracking-[-.045em]" : "text-[18.5px] font-medium tracking-[-.02em]"}>{taka(now)}</span>{was && was > now ? <s className="text-[15px] text-muted"><span className="sr-only">Printed price </span>{taka(was)}</s> : null}</span>
);
export const Off = ({ p, className }: { p: Product; className?: string }) => (off(p) > 0 ? <span className={cx("num text-[14.5px] font-medium text-sale", className)}>{off(p)}% off</span> : null);
export const Save = ({ slug, name, className }: { slug: string; name: string; className?: string }) => { const on = useStore((s) => s.saved.includes(slug)); return <button type="button" aria-pressed={on} aria-label={`${on ? "Remove from saved" : "Save"}: ${name}`} onClick={() => toggleSaved(slug)} className={cx("grid size-11 place-items-center rounded-full transition-transform hover:scale-110", className)}><Heart size={20} strokeWidth={1.8} fill={on ? "currentColor" : "none"} className={cx(on && "text-sale")} /></button>; };

export function Step({ value, onChange, min = 0, max = 20, label, small }: { value: number; onChange: (n: number) => void; min?: number; max?: number; label: string; small?: boolean }) {
  const b = cx("grid place-items-center rounded-full transition-colors hover:bg-mist disabled:opacity-35", small ? "size-10" : "size-11");
  return <div role="group" aria-label={label} className="num inline-flex items-center rounded-full border border-[#c2ccd9] bg-white p-[2px] font-medium"><button type="button" className={b} aria-label="One less" disabled={value <= min} onClick={() => onChange(value - 1)}><Minus size={17} /></button><span aria-live="polite" className="min-w-8 text-center">{value}</span><button type="button" className={b} aria-label="One more" disabled={value >= max} onClick={() => onChange(value + 1)}><Plus size={17} /></button></div>;
}
/** 1+0+1 as three round marks: light, brighter, dark. */
export const DoseMark = ({ dose, className }: { dose: Dose; className?: string }) => <span className={cx("inline-flex items-center gap-1 font-medium", className)} aria-label={write(dose)}>{dose.map((n, i) => <span key={i} aria-hidden className="flex items-center gap-1">{i > 0 && <span className="text-muted">+</span>}<span className={cx("num grid size-7 place-items-center rounded-full text-[14.5px]", i === 0 ? "bg-morning" : i === 1 ? "bg-noon" : "bg-night text-white", !n && "opacity-35")}>{n}</span></span>)}</span>;
export function DoseInput({ dose, onChange }: { dose: Dose; onChange: (d: Dose) => void }) {
  return <div className="grid grid-cols-3 gap-1.5">{times.map((t) => { const go = (n: number) => { const d = [...dose] as Dose; d[t.id] = Math.max(0, Math.min(3, n)); if (perDay(d)) onChange(d); }; return (
    <div key={t.id} role="group" aria-label={`${t.name}: ${dose[t.id]}`} className={cx("flex flex-col items-center rounded-[18px] px-1 pb-1.5 pt-3 text-center", t.color, t.id === 2 && "text-white")}><span className="text-[14.5px]">{t.name}</span><span className="num text-[36px] font-medium leading-[1.1] tracking-[-.05em]">{dose[t.id]}</span><span className="flex"><button type="button" aria-label={`Less in the ${t.name.toLowerCase()}`} disabled={!dose[t.id]} onClick={() => go(dose[t.id] - 1)} className="grid size-11 place-items-center rounded-full disabled:opacity-30"><Minus size={17} /></button><button type="button" aria-label={`More in the ${t.name.toLowerCase()}`} disabled={dose[t.id] > 2} onClick={() => go(dose[t.id] + 1)} className="grid size-11 place-items-center rounded-full disabled:opacity-30"><Plus size={17} /></button></span></div>); })}</div>;
}
export const Empty = ({ title, text, children, slug = "napa-500" }: { title: string; text: string; children?: ReactNode; slug?: string }) => <div className="tile grid justify-items-center rounded-[28px] px-6 pb-14 pt-8 text-center"><Pic slug={slug} className="w-52" /><h2 className="title-md">{title}</h2><p className="mt-2.5 max-w-[44ch] text-muted">{text}</p>{children && <div className="mt-6 flex flex-wrap justify-center gap-3">{children}</div>}</div>;

/** Time left until midnight. The offers really do change with the date. */
export function UntilMidnight() { const [t, set] = useState(""); useEffect(() => { const f = () => { const n = new Date(), e = new Date(n); e.setHours(24, 0, 0, 0); const s = Math.floor((+e - +n) / 1000); set([s / 3600, (s / 60) % 60, s % 60].map((x) => String(Math.floor(x)).padStart(2, "0")).join(":")); }; f(); const i = setInterval(f, 1000); return () => clearInterval(i); }, []); return <span className="num inline-block min-w-[5.2ch]">{t || "00:00:00"}</span>; }
export const Field = ({ label, bad, hint, children, className }: { label: string; bad?: string; hint?: string; children: ReactNode; className?: string }) => <div className={cx("grid content-start gap-1.5", className)}><label className="grid gap-1.5"><span className="text-[15px] font-medium">{label}</span>{children}</label>{bad ? <span role="alert" className="text-[15px] font-medium text-sale">{bad}</span> : hint ? <span className="text-[15px] text-muted">{hint}</span> : null}</div>;
