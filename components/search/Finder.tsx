"use client";
import { useRouter } from "next/navigation";
import { useDeferredValue, useEffect, useMemo, useState, type ReactNode } from "react";
import { FlaskConical, Phone, Pill, ScanLine, Search as Glass, Stethoscope, Video, type LucideIcon } from "lucide-react";
import { Upload } from "@/components/order/Upload";
import { When } from "@/components/order/When";
import { DoseInput, Pic, Step } from "@/components/ui/bits";
import { Popover } from "@/components/ui/Popover";
import { problems } from "@/lib/cats";
import { need, saying, write } from "@/lib/dose";
import { cx, dayLong, plural, taka } from "@/lib/format";
import { callSlots, doctors, lab, labGroups, labs, slots, visitFee } from "@/lib/labs";
import { packOf, product } from "@/lib/products";
import { suggest } from "@/lib/search";
import { areas, speeds } from "@/lib/site";
import { set, useStore, type Paper } from "@/lib/store";

export type Tab = "medicine" | "prescription" | "lab" | "doctor";
const tabs: [Tab, string, LucideIcon][] = [["medicine", "Medicine", Pill], ["prescription", "Prescription", ScanLine], ["lab", "Lab test", FlaskConical], ["doctor", "Doctor", Stethoscope]];
const wants = [["all", "Everything on it", "For the full number of days"], ["month", "One month of it", "For medicine you take daily"], ["call", "Call me first", "I will tell you what I need"]] as const;

function Cell({ label, value, sub, open, onOpen, children, className, empty }: { label: string; value: ReactNode; sub?: ReactNode; open: boolean; onOpen: () => void; children: ReactNode; className?: string; empty?: boolean }) {
  return (
    <div className={cx("relative min-w-0", className)}>
      <button type="button" aria-expanded={open} aria-haspopup="dialog" onClick={onOpen} className={cx("flex h-full min-h-[84px] w-full flex-col justify-center rounded-[14px] px-3.5 py-2.5 lg:px-4 text-left transition-colors", open ? "bg-wash" : "max-lg:bg-mist hover:bg-mist")}>
        <span className="block w-full truncate text-[14px] text-muted">{label}</span>
        <span className={cx("num block w-full truncate text-[19px] font-medium leading-snug tracking-[-.02em]", empty && "text-muted")}>{value}</span>
        <span className="block w-full truncate text-[14px] text-muted">{sub || "\u00a0"}</span>
      </button>
      {children}
    </div>
  );
}
const Rows = ({ items, on, pick }: { items: { id: string; name: ReactNode; sub?: ReactNode; end?: ReactNode }[]; on: string; pick: (id: string) => void }) => <ul className="overflow-y-auto md:max-h-[330px]">{items.map((x) => <li key={x.id}><button type="button" onClick={() => pick(x.id)} className={cx("flex w-full items-center justify-between gap-4 rounded-xl px-3 py-2.5 text-left", x.id === on ? "bg-wash" : "hover:bg-mist")}><span className="min-w-0"><span className="block font-medium">{x.name}</span>{x.sub && <span className="block text-[14.5px] leading-snug text-muted">{x.sub}</span>}</span>{x.end && <span className="num shrink-0 font-medium">{x.end}</span>}</button></li>)}</ul>;

type Pick = { name: string; sub: string; href: string } | null;
/** The form over the first screen: the same four things people come for, each with its own few questions. */
export function Finder({ onTab }: { onTab?: (t: Tab) => void }) {
  const go = useRouter(), [tab, setTab] = useState<Tab>("medicine"), [open, setOpen] = useState<string | null>(null), shut = () => setOpen(null), flip = (k: string) => () => setOpen(open === k ? null : k);
  const area = useStore((s) => s.area), dose = useStore((s) => s.dose), days = useStore((s) => s.days), papers = useStore((s) => s.papers), speed = useStore((s) => s.speed), seen = useStore((s) => s.seen);
  const [by, setBy] = useState<"name" | "problem">("name"), [q, setQ] = useState(""), [pick, setPick] = useState<Pick>(null), [prob, setProb] = useState("gastric"), [mine, setMine] = useState<string[]>([]), [want, setWant] = useState("all"), [tests, setTests] = useState<string[]>(["cbc"]), [day, setDay] = useState(""), [slot, setSlot] = useState(""), [doc, setDoc] = useState("gp"), [now, setNow] = useState(true), [way, setWay] = useState("Phone call"), [awake, setAwake] = useState(false);
  useEffect(() => { const h = new Date().getHours(), on = h >= 8 && h < 23; setAwake(on); if (!on) setNow(false); }, []);
  const zone = areas.find((a) => a.name === area)?.zone ?? "dhaka", fast = speeds.filter((s) => s.zone === zone), sp = fast.find((s) => s.id === speed) ?? fast.find((s) => s.id === "next") ?? fast[0], dq = useDeferredValue(q), hits = useMemo(() => suggest(dq), [dq]), pr = problems.find((p) => p.id === prob)!, list = mine.map((i) => papers.find((p) => p.id === i)).filter(Boolean) as Paper[], picked = tests.map((t) => lab(t)!), sum = picked.reduce((s, l) => s + l.price, 0), d = doctors.find((x) => x.id === doc)!, when = d.now && now;
  const start = (q ? hits.items : (seen.length ? seen.slice(0, 5) : ["napa-500", "seclo-20", "orsaline-n", "ceevit", "monas-10"]).map((s) => product(s)!).filter(Boolean));
  const turn = (t: Tab) => { setTab(t); shut(); onTab?.(t); };
  const submit = (e: React.FormEvent) => {
    e.preventDefault(); shut();
    if (tab === "medicine") return go.push(by === "problem" ? `/problem/${prob}` : pick ? pick.href : q.trim() ? `/shop?q=${encodeURIComponent(q.trim())}` : "/shop/medicine");
    if (tab === "prescription") return go.push("/prescription?" + new URLSearchParams({ want, ...(mine.length ? { p: mine.join(",") } : {}) }));
    if (tab === "lab") return go.push("/lab-tests?" + new URLSearchParams({ add: tests.join(","), ...(day ? { day } : {}), ...(slot ? { slot } : {}) }));
    go.push("/doctors?" + new URLSearchParams({ d: doc, way: way === "Video call" ? "video" : "phone", ...(when ? { now: "1" } : { ...(day ? { day } : {}), ...(slot ? { slot } : {}) }) }));
  };
  const send = (text: string) => <button className="btn btn-ink min-h-[84px]! w-full rounded-[14px]! px-7! text-[17px] max-lg:min-h-14!"><Glass size={19} aria-hidden />{text}</button>;
  const where = (id: string, label = "Deliver to") => (
    <Cell label={label} value={area} sub={zone === "dhaka" ? "Dhaka city" : "Outside Dhaka"} open={open === id} onOpen={flip(id)}>
      <Popover open={open === id} onClose={shut} label={label} width={440} align="right">{(["dhaka", "outside"] as const).map((z) => <fieldset key={z} className="mb-4 last:mb-0"><legend className="mb-2 font-medium">{z === "dhaka" ? "Dhaka city" : "Outside Dhaka"}</legend><div className="flex flex-wrap gap-2">{areas.filter((a) => a.zone === z).map((a) => <button key={a.name} type="button" aria-pressed={a.name === area} data-focus={a.name === area || undefined} className="chip min-h-10! px-3.5!" onClick={() => { set({ area: a.name }); shut(); }}>{a.name}</button>)}</div></fieldset>)}</Popover>
    </Cell>);
  const radio = (on: boolean, text: string, f: () => void, name: string) => <label key={text} className="check text-[15px]"><input type="radio" name={name} checked={on} onChange={f} />{text}</label>;

  return (
    <form onSubmit={submit} className="rounded-[22px] bg-white p-2.5 text-ink shadow-[0_28px_70px_-24px_rgba(7,42,94,.55)]">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 px-1.5 pb-2 pt-1">
        <div role="tablist" aria-label="What do you need?" className="noscroll flex gap-1 overflow-x-auto max-sm:w-full">{tabs.map(([k, t, Icon]) => <button key={k} type="button" role="tab" aria-selected={tab === k} onClick={() => turn(k)} className={cx("flex h-11 items-center gap-2 whitespace-nowrap rounded-full px-4 font-medium transition-colors max-sm:flex-1 max-sm:justify-center max-sm:px-2.5 max-sm:text-[15px]", tab === k ? "bg-ink text-white" : "hover:bg-mist")}><Icon size={18} aria-hidden className="max-sm:hidden" />{t}</button>)}</div>
        <div className="flex flex-wrap items-center gap-x-5 px-1.5 text-[15px] text-muted">
          {tab === "medicine" && <span role="radiogroup" aria-label="Find by" className="flex gap-x-5 text-ink">{radio(by === "name", "By name", () => { setBy("name"); shut(); }, "by")}{radio(by === "problem", "By health problem", () => { setBy("problem"); shut(); }, "by")}</span>}
          {tab === "prescription" && <span className="flex min-h-11 items-center">A pharmacist calls you with the price first</span>}
          {tab === "lab" && <span className="num flex min-h-11 items-center">Home visit {taka(visitFee)}, once for all tests</span>}
          {tab === "doctor" && <span className="flex min-h-11 items-center">{awake ? "General doctors are taking calls now" : "Calls start again at 8 am"}</span>}
        </div>
      </div>
      {tab === "medicine" && <div className="grid grid-cols-2 gap-1.5 lg:gap-1 lg:grid-cols-[1.75fr_1.15fr_1.05fr_1.2fr_auto]">
        {by === "name" ? <Cell className="max-lg:col-span-2" label="Medicine or product" empty={!pick && !q} value={pick?.name ?? (q || "What do you need?")} sub={pick?.sub ?? "English, বাংলা or Banglish"} open={open === "what"} onOpen={flip("what")}>
          <Popover open={open === "what"} onClose={shut} label="What do you need?" width={460}>
            <input data-focus type="text" className="field" aria-label="Medicine, brand or product" placeholder="Napa, gastric, ডায়াবেটিস…" value={q} onChange={(e) => { setQ(e.target.value); setPick(null); }} autoComplete="off" />
            <p className="px-3 pb-1 pt-3 text-[14.5px] text-muted">{q ? (start.length ? "Products" : "") : seen.length ? "You looked at" : "Often bought"}</p>
            <ul className="overflow-y-auto md:max-h-[300px]">{start.map((p) => <li key={p.slug}><button type="button" className="flex w-full items-center gap-3 rounded-xl px-2 py-1.5 text-left hover:bg-mist" onClick={() => { setPick({ name: p.name, sub: `${p.gen ? packOf(p) : p.sub}, ${taka(p.price)}`, href: `/p/${p.slug}` }); setQ(""); shut(); }}><Pic slug={p.slug} className="tile size-13 rounded-xl" /><span className="min-w-0 flex-1"><span className="block truncate font-medium">{p.name}</span><span className="block truncate text-[14.5px] text-muted">{p.gen ? packOf(p) : p.sub}, {p.maker}</span></span><span className="num font-medium">{taka(p.price)}</span></button></li>)}
              {q && hits.probs.map((p) => <li key={p.id}><button type="button" className="w-full rounded-xl px-3 py-2.5 text-left hover:bg-mist" onClick={() => { setPick({ name: p.name, sub: p.bn, href: `/problem/${p.id}` }); setQ(""); shut(); }}>Everything for <b className="font-medium">{p.name.toLowerCase()}</b> <span lang="bn" className="text-muted">{p.bn}</span></button></li>)}</ul>
            {q && !start.length && !hits.probs.length && <p className="px-3 pb-2">Nothing found for “{q}”. Check the spelling, or send a prescription photo.</p>}
          </Popover></Cell>
          : <Cell className="max-lg:col-span-2" label="Health problem" value={pr.name} sub={<span lang="bn">{pr.bn}</span>} open={open === "what"} onOpen={flip("what")}><Popover open={open === "what"} onClose={shut} label="What is wrong?" width={460}><div className="flex flex-wrap gap-2 overflow-y-auto md:max-h-[360px]">{problems.map((p) => <button key={p.id} type="button" data-focus={p.id === prob || undefined} aria-pressed={p.id === prob} className="chip min-h-10! px-3.5!" onClick={() => { setProb(p.id); shut(); }}>{p.name}</button>)}</div></Popover></Cell>}
        <Cell label="Your dose" value={write(dose)} sub={`${plural(days, "day")}, ${plural(need(dose, days), "tablet")}`} open={open === "dose"} onOpen={flip("dose")}><Popover open={open === "dose"} onClose={shut} label="How do you take it?" width={400}><DoseInput dose={dose} onChange={(x) => set({ dose: x, mine: true })} /><div className="mt-4 flex items-center justify-between gap-4"><span className="font-medium">For how many days?</span><Step value={days} min={1} max={90} label="Days" onChange={(n) => set({ days: n, mine: true })} /></div><p className="num mt-3 text-[15px] text-muted">{saying(dose)}. You need {plural(need(dose, days), "tablet")}, and we count the strips for you.</p><button type="button" onClick={shut} className="btn btn-ink mt-4 w-full">Done</button></Popover></Cell>
        {where("area")}
        <Cell className="max-lg:col-span-2" label="How fast" value={sp.name} sub={`${sp.time[0].toUpperCase() + sp.time.slice(1)}, ${taka(sp.price)}`} open={open === "fast"} onOpen={flip("fast")}><Popover open={open === "fast"} onClose={shut} label="How fast?" width={340} align="right"><Rows on={sp.id} pick={(id) => { set({ speed: id as typeof sp.id }); shut(); }} items={fast.map((s) => ({ id: s.id, name: s.name, sub: s.time[0].toUpperCase() + s.time.slice(1), end: taka(s.price) }))} /></Popover></Cell>
        <div className="max-lg:col-span-2">{send("Find")}</div>
      </div>}
      {tab === "prescription" && <div className="grid grid-cols-2 gap-1.5 lg:gap-1 lg:grid-cols-[1.8fr_1.4fr_1.2fr_auto]">
        <Cell className="max-lg:col-span-2" label="Your prescription" empty={!list.length} value={list.length ? `${plural(list.length, "page")} added` : "Add a photo"} sub={list[0]?.name ?? "Photo or PDF, up to 5 pages"} open={open === "rx"} onOpen={flip("rx")}><Popover open={open === "rx"} onClose={shut} label="Your prescription" width={460}><Upload small papers={list} onAdd={(p) => setMine((m) => [...m, p.id])} onRemove={(id) => setMine((m) => m.filter((x) => x !== id))} />{list.length > 0 && <button type="button" onClick={shut} className="btn btn-ink mt-4 w-full">Done</button>}</Popover></Cell>
        <Cell label="What do you need?" value={wants.find((w) => w[0] === want)![1]} sub={wants.find((w) => w[0] === want)![2]} open={open === "want"} onOpen={flip("want")}><Popover open={open === "want"} onClose={shut} label="What do you need?" width={340}><Rows on={want} pick={(id) => { setWant(id); shut(); }} items={wants.map(([id, name, sub]) => ({ id, name, sub }))} /></Popover></Cell>
        {where("area2")}<div className="max-lg:col-span-2">{send("Continue")}</div>
      </div>}
      {tab === "lab" && <div className="grid grid-cols-2 gap-1.5 lg:gap-1 lg:grid-cols-[1.8fr_1.4fr_1.2fr_auto]">
        <Cell className="max-lg:col-span-2" label="Which test?" empty={!picked.length} value={picked.length ? picked[0].name + (picked.length > 1 ? ` and ${picked.length - 1} more` : "") : "Choose a test"} sub={picked.length ? `${taka(sum)}, ${picked[0].prep.toLowerCase()}` : "One visit for all of them"} open={open === "test"} onOpen={flip("test")}><Popover open={open === "test"} onClose={shut} label="Which test?" width={480}><div className="overflow-y-auto md:max-h-[380px]">{[...labGroups].reverse().map((g) => <fieldset key={g} className="mb-3"><legend className="px-2 pb-1 text-[14.5px] text-muted">{g}</legend>{labs.filter((l) => l.group === g).map((l) => <label key={l.id} className="check rounded-xl px-2 hover:bg-mist"><input type="checkbox" checked={tests.includes(l.id)} onChange={() => setTests((t) => (t.includes(l.id) ? t.filter((x) => x !== l.id) : [...t, l.id]))} /><span className="flex-1 font-medium">{l.name}</span><span className="num">{taka(l.price)}</span></label>)}</fieldset>)}</div><button type="button" onClick={shut} className="btn btn-ink mt-3 w-full">Done</button></Popover></Cell>
        <Cell label="When?" empty={!slot} value={day && slot ? dayLong(day) : "Choose a time"} sub={slot || "We come to your home"} open={open === "labday"} onOpen={flip("labday")}><Popover open={open === "labday"} onClose={shut} label="When do we come?" width={440}><When day={day} setDay={setDay} slot={slot} setSlot={(s) => { setSlot(s); if (s) shut(); }} slots={slots} ends={[9, 11, 13, 18]} /></Popover></Cell>
        {where("area3", "Where?")}<div className="max-lg:col-span-2">{send("Book")}</div>
      </div>}
      {tab === "doctor" && <div className="grid grid-cols-2 gap-1.5 lg:gap-1 lg:grid-cols-[1.8fr_1.4fr_1.2fr_auto]">
        <Cell className="max-lg:col-span-2" label="Which doctor?" value={d.name} sub={`${taka(d.fee)}, ${d.talk.charAt(0).toLowerCase()}${d.talk.slice(1)}`} open={open === "doc"} onOpen={flip("doc")}><Popover open={open === "doc"} onClose={shut} label="Which doctor?" width={480}><Rows on={doc} pick={(id) => { setDoc(id); setSlot(""); shut(); }} items={doctors.map((x) => ({ id: x.id, name: x.name, sub: x.talk, end: taka(x.fee) }))} /></Popover></Cell>
        <Cell label="When?" empty={!when && !slot} value={when ? "Now" : slot && day ? dayLong(day) : "Choose a time"} sub={when ? "Within 10 minutes" : slot || "Any day this week"} open={open === "docday"} onOpen={flip("docday")}><Popover open={open === "docday"} onClose={shut} label="When?" width={440}>{d.now && awake && <button type="button" aria-pressed={now} className="chip mb-4 w-full justify-center" onClick={() => { setNow(true); shut(); }}>Now, within 10 minutes</button>}<When day={day} setDay={(x) => { setDay(x); }} slot={slot} setSlot={(s) => { setSlot(s); if (s) { setNow(false); shut(); } }} slots={callSlots} ends={[10, 11.5, 13, 17, 18.5, 20, 21.5, 23]} /></Popover></Cell>
        <Cell label="How?" value={way} sub="From your home" open={open === "way"} onOpen={flip("way")}><Popover open={open === "way"} onClose={shut} label="Phone or video?" width={280} align="right"><div className="grid gap-2">{([["Phone call", Phone], ["Video call", Video]] as const).map(([t, I]) => <button key={t} type="button" aria-pressed={way === t} className="chip min-h-12! justify-center" onClick={() => { setWay(t); shut(); }}><I size={18} aria-hidden />{t}</button>)}</div></Popover></Cell>
        <div className="max-lg:col-span-2">{send("Book")}</div>
      </div>}
    </form>
  );
}
