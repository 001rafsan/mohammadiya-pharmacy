"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { FreeBar, Lines } from "@/components/site/Drawer";
import { Empty, PageHead } from "@/components/ui/bits";
import { cx, plural, r2, taka } from "@/lib/format";
import { areas, site, speeds, type SpeedId } from "@/lib/site";
import { balance, bill, codeProblem, get, isPlus, keepAddress, place, set, useStore, type Paper } from "@/lib/store";
import { packOf } from "@/lib/products";
import { Upload } from "./Upload";
import { toBad, useWhere, Where } from "./Where";

export const pays = [["Cash on delivery", "Pay the rider"], ["bKash", "Mobile payment"], ["Nagad", "Mobile payment"], ["Rocket", "Mobile payment"], ["Card", "Visa, Mastercard, Amex"]] as const;
export const Part = ({ title, text, children, id }: { title: string; text?: ReactNode; children: ReactNode; id?: string }) => <section id={id} className="border-t border-[#c2ccd9] pb-10 pt-6"><h2 className="title-md">{title}</h2>{text && <p className="mt-1.5 max-w-[60ch] text-muted">{text}</p>}<div className="mt-5">{children}</div></section>;
export const Pay = ({ value, onChange, cash = true }: { value: string; onChange: (v: string) => void; cash?: boolean }) => <div className="grid gap-2.5 sm:grid-cols-2">{pays.filter(([n]) => cash || !n.startsWith("Cash")).map(([n, t]) => <label key={n} className="pick !items-center !py-3"><span className="check !min-h-0"><input type="radio" name="pay" checked={value === n} onChange={() => onChange(n)} /></span><span><span className="block font-medium leading-tight">{n}</span><span className="text-[15px] text-muted">{t}</span></span></label>)}</div>;

type How = "paper" | "rider" | "doctor";
export function Checkout() {
  const go = useRouter(), ready = useStore((s) => s.ready), cart = useStore((s) => s.cart), area = useStore((s) => s.area), plus = useStore(isPlus), orders = useStore((s) => s.orders), papers = useStore((s) => s.papers), w = useWhere();
  const zone = areas.find((a) => a.name === area)?.zone ?? "dhaka", [speed, setSpeed] = useState<SpeedId>("next"), [pay, setPay] = useState<string>(pays[0][0]), [how, setHow] = useState<How>("paper"), [mine, setMine] = useState<string[]>([]), [typed, setTyped] = useState(""), [code, setCode] = useState(""), [codeBad, setCodeBad] = useState(""), [usePoints, setUsePoints] = useState(false), [rxBad, setRxBad] = useState(""), [busy, setBusy] = useState(false), [late, setLate] = useState(false);
  const wish = useStore((s) => s.speed);
  useEffect(() => { setSpeed(speeds.find((s) => s.id === wish && s.zone === zone)?.id ?? (zone === "dhaka" ? "next" : "courier")); }, [zone, wish]);
  useEffect(() => { const h = new Date().getHours(); setLate(h >= 21 || h < 8); }, []);
  const have = balance(orders), b = bill(cart, { code, speed, plus, points: usePoints ? have : 0 }), mineP = mine.map((i) => papers.find((p) => p.id === i)).filter(Boolean) as Paper[], old = papers.filter((p) => p.kind === "prescription" && !mine.includes(p.id)).slice(0, 4);
  // A code that stops fitting the cart is taken off, and the visitor is told.
  useEffect(() => { if (code) { const p = codeProblem(code, cart, get().orders); if (p) { setCode(""); setCodeBad(p); } } }, [cart, code]);
  if (!ready || busy) return <div className="wrap min-h-[70svh] pt-12"><p className="title-md" role="status">{busy ? "Sending your order…" : "Opening your cart…"}</p></div>;
  if (!cart.length) return <div className="wrap py-16"><h1 className="sr-only">Checkout</h1><Empty title="Your cart is empty" text="Add something first, or send your prescription and we will fill the cart."><Link href="/shop" className="btn capsule">See all shelves</Link><Link href="/prescription" className="btn btn-line">Send prescription</Link></Empty></div>;
  const apply = (e: React.FormEvent) => { e.preventDefault(); const k = typed.trim().toUpperCase(), p = codeProblem(k, cart, orders); setCodeBad(p); if (!p) { setCode(k); setTyped(""); } };
  const send = () => {
    const ok = w.check(), rx = b.rx.length > 0 && how === "paper" && !mine.length ? "Add a photo, or choose another way below" : ""; setRxBad(rx); if (!ok || rx) return toBad(); setBusy(true); keepAddress({ ...w.a, name: w.a.name.trim(), street: w.a.street.trim(), area });
    const id = place({ kind: "shop", title: b.lines[0].p.name + (b.lines.length > 1 ? ` and ${b.lines.length - 1} more` : ""), lines: b.lines.map(({ l, p, price }) => ({ label: p.name, sub: l.box ? `Box of ${p.box} strips` : packOf(p), amount: price, slug: p.slug, box: l.box, qty: l.qty })), off: r2(b.codeOff + b.plusOff + b.pointsOff), fee: b.fee, total: b.total, pay, to: { ...w.a, area }, speed, code: code || undefined, used: b.pointsOff || undefined, points: b.points, paper: b.rx.length ? (how === "paper" ? mine[0] : how === "rider" ? "You will show it to the rider" : "A doctor will call you first") : undefined });
    set({ cart: [], paper: null }); go.push(`/orders?id=${id}&new=1`);
  };
  return (
    <><PageHead title="Checkout" /><div className="wrap grid items-start gap-x-16 gap-y-4 pb-24 pt-8 lg:grid-cols-[1.35fr_1fr]">
      <div>
        <Part title="Where do we bring it?"><Where w={w} /></Part>
        {b.rx.length > 0 && <Part title="Prescription" text={`${b.rx.length > 2 ? plural(b.rx.length, "medicine") : b.rx.map((p) => p.name).join(" and ")} ${b.rx.length === 1 ? "needs" : "need"} a doctor’s prescription.`}>
          <div className="grid gap-2.5">
            <Way on={how === "paper"} go={() => setHow("paper")} t="I have it with me" x="Add a photo now. It is the fastest way." />
            {how === "paper" && <div className="mb-2 sm:pl-1">{old.length > 0 && <div className="mb-4"><p className="mb-2 font-medium">Use one you sent before</p><div className="flex flex-wrap gap-2">{old.map((p) => <button key={p.id} type="button" className="chip" onClick={() => { setMine([...mine, p.id]); setRxBad(""); }}>{p.name.slice(0, 26)}</button>)}</div></div>}<Upload small papers={mineP} bad={rxBad} onAdd={(p) => { setMine((m) => [...m, p.id]); setRxBad(""); }} onRemove={(id) => setMine(mine.filter((x) => x !== id))} /></div>}
            <Way on={how === "rider"} go={() => { setHow("rider"); setRxBad(""); }} t="I will show it to the rider" x="Keep the paper ready. Without it the rider has to take these medicines back." />
            <Way on={how === "doctor"} go={() => { setHow("doctor"); setRxBad(""); }} t="I do not have one" x="A doctor calls you for ৳49 and decides if you need this medicine." />
          </div></Part>}
        <Part title="How fast?"><div className="grid gap-2.5 sm:grid-cols-2">{speeds.filter((s) => s.zone === zone).map((s) => { const fee = bill(cart, { code, speed: s.id, plus }).fee; return <label key={s.id} className="pick"><span className="check !min-h-0 pt-0.5"><input type="radio" name="speed" checked={speed === s.id} onChange={() => setSpeed(s.id)} /></span><span className="flex-1"><span className="flex justify-between gap-3 font-medium"><span>{s.name}</span><span className="num">{fee ? taka(fee) : "Free"}</span></span><span className="text-[15.5px] text-muted">{s.id === "urgent" && late ? "Riders start at 8 am, so by noon" : "Comes " + s.time}</span></span></label>; })}</div></Part>
        <Part title="How do you pay?" text={pay.startsWith("Cash") ? (site.demo ? "This is a demo, so nothing is delivered and nobody comes to collect money." : undefined) : `This is a demo, so no money moves. On the real site you would now go to ${pay === "Card" ? "the card page" : pay}.`}><Pay value={pay} onChange={setPay} /></Part>
      </div>
      <aside className="rounded-[24px] bg-mist p-5 sm:p-6 lg:sticky lg:top-[96px]" aria-label="Your order"><h2 className="title-md mb-1">Your order</h2><Lines />
        <div className="mt-2"><FreeBar /></div>
        {code ? <p className="mt-4 flex items-center justify-between rounded-2xl bg-white py-1.5 pl-4 pr-2"><span><b className="tracking-[.04em]">{code}</b> is on</span><button type="button" className="link min-h-11 px-2 font-medium" onClick={() => setCode("")}>Take off</button></p> : <form onSubmit={apply} className="mt-4 flex gap-2"><input aria-label="Offer code" placeholder="Offer code" className="field min-w-0 flex-1 uppercase placeholder:normal-case" value={typed} aria-invalid={!!codeBad} onChange={(e) => { setTyped(e.target.value); setCodeBad(""); }} /><button className="btn btn-ink min-h-[52px]! rounded-[12px]!">Use</button></form>}
        {codeBad ? <p role="alert" className="mt-2 text-[15.5px] font-medium text-sale">{codeBad}</p> : !code && <p className="mt-2 text-[15.5px] text-muted">{orders.some((o) => o.kind === "shop" && !o.cancelled) ? "" : "First order? Try PROTHOM. "}<Link href="/offers" className="link">All codes</Link></p>}
        {have > 0 && <label className="check mt-3 font-medium"><input type="checkbox" checked={usePoints} onChange={(e) => setUsePoints(e.target.checked)} />Use {plural(Math.min(have, Math.floor(b.total + b.pointsOff)), "point")}</label>}
        <dl className="num mt-4 grid gap-1.5 border-t border-ink/15 pt-4 text-[16px]">{([["Products", taka(b.sub)], b.codeOff && [`Code ${code}`, "−" + taka(b.codeOff), 1], b.plusOff && ["Plus, 5% off medicine", "−" + taka(b.plusOff), 1], ["Delivery", b.fee ? taka(b.fee) : "Free"], b.pointsOff && ["Points", "−" + taka(b.pointsOff), 1]].filter(Boolean) as [string, string, number?][]).map(([k, v, g]) => <div key={k} className={cx("flex justify-between gap-4", !!g && "text-ok")}><dt>{k}</dt><dd>{v}</dd></div>)}<div className="mt-1 flex items-baseline justify-between"><dt className="text-[18px] font-medium">Total</dt><dd className="text-[32px] font-medium tracking-[-.04em]" aria-live="polite">{taka(b.total)}</dd></div></dl>
        <button type="button" onClick={send} className="btn capsule mt-4 !min-h-[58px] w-full !justify-start text-[17.5px]">Place order</button><p className="mt-3 text-[15px] text-muted">{b.points > 0 && `You get ${plural(b.points, "point")} when it arrives. `}By ordering you accept our <Link href="/policies" className="link">policies</Link>.</p></aside>
    </div></>
  );
}
const Way = ({ on, go, t, x }: { on: boolean; go: () => void; t: string; x: string }) => <label className="pick"><span className="check !min-h-0 pt-0.5"><input type="radio" name="rx" checked={on} onChange={go} /></span><span><span className="block font-medium">{t}</span><span className="text-[15.5px] text-muted">{x}</span></span></label>;
