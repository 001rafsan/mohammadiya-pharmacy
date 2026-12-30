"use client";
import Link from "next/link";
import { Minus, Plus } from "lucide-react";
import { useRef } from "react";
import { cx, taka } from "@/lib/format";
import { each, packOf, type Product } from "@/lib/products";
import { get, MAX, put, qtyOf, say, useStore } from "@/lib/store";
import { Off, Pic, Price, Save, Step } from "./bits";

/** Sends a copy of the picture to the cart button. */
export function fly(from: HTMLElement | null) {
  const img = from?.querySelector("img"), to = [...document.querySelectorAll<HTMLElement>("[data-cart]")].find((e) => e.offsetParent !== null); if (!img || !to || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const a = img.getBoundingClientRect(), b = to.getBoundingClientRect(), c = img.cloneNode() as HTMLElement; c.setAttribute("alt", ""); c.className = ""; c.style.cssText = `position:fixed;z-index:95;pointer-events:none;left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px;max-width:none`; document.body.append(c);
  const x = b.left + b.width / 2 - a.left - a.width / 2, y = b.top + b.height / 2 - a.top - a.height / 2; c.animate([{ transform: "none", opacity: 1 }, { transform: `translate(${x * 0.45}px, ${Math.min(y, 0) * 0.6 - 60}px) scale(.62) rotate(-8deg)`, opacity: 1, offset: 0.5 }, { transform: `translate(${x}px, ${y}px) scale(.12) rotate(10deg)`, opacity: 0.6 }], { duration: 720, easing: "cubic-bezier(.45,0,.3,1)" }).onfinish = () => { c.remove(); to.animate([{ transform: "scale(1)" }, { transform: "scale(1.08)" }, { transform: "scale(1)" }], { duration: 320 }); };
}
type AddProps = { p: Product; box?: boolean; host?: () => HTMLElement | null; wide?: boolean; round?: boolean };
/** Adds a product to the cart. `round` is a plus that grows into an upright counter; `wide` is the big button of a product page. */
export function Add({ p, box, host, wide, round }: AddProps) {
  const n = useStore((s) => qtyOf(s, p.slug, box)), first = () => { put(p.slug, 1, box); fly(host?.() ?? null); if (!get().drawer) say(`${p.name} is in your cart`); };
  if (round) return (
    <div role="group" aria-label={`How many: ${p.name}`} className={cx("grid w-11 justify-items-center overflow-hidden rounded-full text-white", n > 0 && "bg-ink")}>
      <button type="button" aria-label={n ? `One more ${p.name}` : `Add ${p.name} to cart`} disabled={n >= MAX} onClick={() => (n ? put(p.slug, n + 1, box) : first())} className={cx("grid w-11 place-items-center transition-colors", n ? "h-10 pt-0.5" : "h-11 rounded-full bg-ink hover:bg-blue")}><Plus size={19} /></button>
      {n > 0 && <><span aria-live="polite" className="num text-[15px] font-medium leading-[22px]">{n}</span><button type="button" aria-label={`One less ${p.name}`} onClick={() => put(p.slug, n - 1, box)} className="grid h-10 w-11 place-items-center pb-0.5"><Minus size={19} /></button></>}
    </div>);
  if (n) return <Step value={n} label={`How many: ${p.name}`} onChange={(q) => put(p.slug, q, box)} />;
  return <button type="button" aria-label={`Add ${p.name} to cart`} onClick={first} className={cx("btn", wide ? "capsule w-full justify-start" : "btn-line btn-sm pl-3.5! pr-5!")}>{!wide && <Plus size={18} />}{wide ? "Add to cart" : "Add"}</button>;
}
/** The product stands in soft grey light; its name and price are on a lighter plate below. `low` puts the plus on that plate. */
export function Card({ p, first, i = 0, low }: { p: Product; first?: boolean; i?: number; low?: boolean }) {
  const ref = useRef<HTMLElement>(null), e = each(p), n = useStore((s) => qtyOf(s, p.slug));
  return (
    <article ref={ref} className="tile group relative flex h-full flex-col rounded-[24px] p-1.5 text-ink" style={{ "--i": i } as React.CSSProperties}>
      <div className="relative"><div className="overflow-hidden rounded-[19px]"><Pic slug={p.slug} first={first} className="mx-auto w-[90%] transition-transform duration-700 ease-out-soft group-hover:scale-[1.05]" /></div>
        {p.rx && <span className="absolute left-2 top-2 z-[1] rounded-full bg-white/80 px-2.5 py-1.5 text-[13px] font-medium leading-none"><span aria-hidden>Rx</span><span className="sr-only">Prescription needed</span></span>}
        {!low && <div className="absolute bottom-1.5 right-1.5 z-[3]"><Add p={p} round host={() => ref.current} /></div>}</div>
      <Save slug={p.slug} name={p.name} className="absolute right-1.5 top-1.5 z-[2]" />
      <div className="mt-auto flex flex-1 flex-col rounded-[19px] bg-white/75 px-3.5 pb-3 pt-3 transition-colors duration-300 group-hover:bg-white">
        <h3 className="text-[17.5px] leading-[1.2] tracking-[-.02em]"><Link href={`/p/${p.slug}`} className="after:absolute after:inset-0 after:z-[1] after:rounded-[24px]">{p.name}</Link></h3>
        <p className="mt-1 text-[14.5px] leading-snug text-muted">{p.sub}</p>
        {low ? <div className="mt-auto pt-2"><Price now={p.price} was={p.milk ? undefined : p.mrp} /><div className="mt-0.5 flex h-11 items-center justify-between gap-1">{!n && <Off p={p} />}<div className="relative z-[3] ml-auto">{n ? <Step small value={n} label={`How many: ${p.name}`} onChange={(q) => put(p.slug, q)} /> : <Add p={p} round host={() => ref.current} />}</div></div></div>
        : <div className="mt-auto pt-3"><p className="flex flex-wrap items-baseline justify-between gap-x-2"><Price now={p.price} was={p.milk ? undefined : p.mrp} />{e ? null : <Off p={p} />}</p>{e ? <p className="num text-[14.5px] text-muted">{taka(e)} each<span className="max-sm:hidden">, {packOf(p).toLowerCase().replace(/ (tablets|capsules|softgels|sachets|pills)$/, "")}</span></p> : null}</div>}
      </div>
    </article>
  );
}
export const Grid = ({ list, first = 0 }: { list: Product[]; first?: number }) => <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4">{list.map((p, i) => <li key={p.slug} className={cx("min-w-0", i < 12 && "rise")} style={{ "--i": i % 12 } as React.CSSProperties}><Card p={p} first={i < first} /></li>)}</ul>;
export const Rail = ({ list, label }: { list: Product[]; label: string }) => <ul className="rail" tabIndex={0} aria-label={`${label}. Scroll sideways to see more.`}>{list.map((p) => <li key={p.slug} className="w-[200px] sm:w-[262px]"><Card p={p} /></li>)}</ul>;
