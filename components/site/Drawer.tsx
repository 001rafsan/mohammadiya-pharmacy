"use client";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { Empty, Pic, Step } from "@/components/ui/bits";
import { Dialog } from "@/components/ui/Dialog";
import { taka } from "@/lib/format";
import { packOf } from "@/lib/products";
import { areas, site } from "@/lib/site";
import { bill, put, set, useStore } from "@/lib/store";

export function Lines() {
  const cart = useStore((s) => s.cart), b = bill(cart);
  return <ul className="divide-y divide-line">{b.lines.map(({ l, p, price, mrp }) => (
    <li key={p.slug + (l.box ? "b" : "")} className="flex gap-4 py-4"><Link href={`/p/${p.slug}`} onClick={() => set({ drawer: false })} className="shrink-0" tabIndex={-1} aria-hidden><Pic slug={p.slug} className="tile size-20 rounded-[18px]" /></Link>
      <div className="min-w-0 flex-1"><div className="flex justify-between gap-3"><Link href={`/p/${p.slug}`} onClick={() => set({ drawer: false })} className="-my-1.5 py-1.5 font-medium leading-snug">{p.name}</Link><span className="num font-medium">{taka(price)}</span></div>
        <p className="text-[15px] text-muted">{l.box ? `Box of ${p.box} strips` : packOf(p)}{p.rx && ", needs a prescription"}</p>
        <div className="mt-2 flex items-center justify-between"><Step small value={l.qty} min={1} label={`How many: ${p.name}`} onChange={(q) => put(p.slug, q, l.box)} /><span className="flex items-center gap-2">{!p.milk && mrp > price && <s className="num text-[15px] text-muted">{taka(mrp)}</s>}<button type="button" className="round" aria-label={`Remove ${p.name}`} onClick={() => put(p.slug, 0, l.box)}><Trash2 size={19} /></button></span></div></div></li>
  ))}</ul>;
}
export function FreeBar() { const cart = useStore((s) => s.cart), area = useStore((s) => s.area), sub = bill(cart).sub, left = site.freeFrom - sub; if (areas.find((a) => a.name === area)?.zone !== "dhaka") return null; return <div className="rounded-2xl bg-wash p-4"><p className="num text-[15.5px] font-medium">{left > 0 ? `Add ${taka(Math.ceil(left))} more and next-day delivery is free` : "Next-day delivery is free for this order"}</p><div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white"><div className="h-full rounded-full bg-blue transition-[width] duration-500" style={{ width: Math.min(100, (sub / site.freeFrom) * 100) + "%" }} /></div></div>; }

export function Drawer() {
  const open = useStore((s) => s.drawer), cart = useStore((s) => s.cart), b = bill(cart), close = () => set({ drawer: false });
  return (
    <Dialog side open={open} onClose={close} title="Your cart">
      {!cart.length ? <Empty title="Nothing here yet" text="Search for a medicine, or send your prescription and we will fill the cart."><Link href="/shop/medicine" onClick={close} className="btn capsule">See medicines</Link><Link href="/prescription" onClick={close} className="btn btn-line">Send prescription</Link></Empty> : (
        <div className="flex min-h-full flex-col"><FreeBar /><Lines />
          {b.rx.length > 0 && <p className="rounded-2xl bg-mist p-4 text-[15.5px]">{b.rx.length === 1 ? `${b.rx[0].name} needs` : `${b.rx.length} medicines need`} a prescription. You can add a photo at checkout.</p>}
          <div className="sticky bottom-0 -mx-6 mt-auto border-t border-line bg-white px-6 pb-2 pt-4"><div className="flex items-baseline justify-between"><span className="text-[17px]">Total, before delivery</span><span className="num text-[26px] font-medium tracking-tight">{taka(b.sub)}</span></div>{b.saved > 0 && <p className="num text-right font-medium text-ok">You save {taka(b.saved)}</p>}<Link href="/checkout" onClick={close} className="btn capsule mt-3 w-full justify-start">Go to checkout</Link></div>
        </div>)}
    </Dialog>
  );
}
