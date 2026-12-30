"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type RefObject } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { cat, type CatId } from "@/lib/cats";
import { plural } from "@/lib/format";
import { inCat, type Product } from "@/lib/products";

// Milk and feeders are left out: they are for sale, but are not put on show.
const list = (id: CatId) => inCat(id).filter((p) => p.cat === id && !p.milk && p.sec !== "Feeding");
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** One line of cards that keeps walking to the right. Each card exists once: when it leaves on the right it comes back on the left. The arrows, a sideways wheel and a finger move it too; after that it rests a moment before it walks on. */
function Track({ items, run, label, go }: { items: Product[]; run: boolean; label: string; go: RefObject<(way: 1 | -1) => void> }) {
  const box = useRef<HTMLUListElement>(null), pos = useRef(0), hold = useRef(false), on = useRef(run), moved = useRef(false), draw = useRef(() => {}), goal = useRef<number | null>(null), rest = useRef(0);
  on.current = run;
  useEffect(() => {
    const ul = box.current!, kids = [...ul.children] as HTMLElement[]; let raf = 0, last = 0, seen = false, step = 0, all = 0;
    const size = () => { step = kids[0].offsetWidth + parseFloat(getComputedStyle(ul).columnGap); all = step * kids.length; draw.current(); };
    draw.current = () => kids.forEach((k, i) => { const x = i * step, to = ((((x + pos.current + step) % all) + all) % all) - step; k.style.transform = `translate3d(${to - x}px,0,0)`; });
    const tick = (t: number) => { raf = seen ? requestAnimationFrame(tick) : 0; const dt = Math.min(0.05, (t - last) / 1000); last = t; if (goal.current !== null) { const d = goal.current - pos.current; pos.current = Math.abs(d) < 0.4 ? goal.current : pos.current + d * (1 - Math.exp(-dt * 7)); if (pos.current === goal.current) { goal.current = null; rest.current = t + 2500; } draw.current(); } else if (on.current && !hold.current && t > rest.current) { pos.current += dt * 30; draw.current(); } };
    // One press shows the next full set of cards and always stops with a whole card at the left.
    go.current = (way) => { const n = Math.max(1, Math.floor(ul.clientWidth / step) - 1); goal.current = (Math.round((goal.current ?? pos.current) / step) - way * n) * step; if (calm()) { pos.current = goal.current; goal.current = null; draw.current(); } };
    const wheel = (e: WheelEvent) => { if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); goal.current = null; pos.current -= e.deltaX; rest.current = performance.now() + 2500; draw.current(); }; ul.addEventListener("wheel", wheel, { passive: false });
    const ro = new ResizeObserver(size); ro.observe(ul); size();
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }); io.observe(ul);
    return () => { cancelAnimationFrame(raf); seen = false; ul.removeEventListener("wheel", wheel); ro.disconnect(); io.disconnect(); };
  }, [go]);
  const drag = (e: React.PointerEvent) => {
    if (e.button) return; const x0 = e.clientX, p0 = pos.current; moved.current = false; hold.current = true; goal.current = null;
    const mv = (m: PointerEvent) => { if (Math.abs(m.clientX - x0) > 6) moved.current = true; pos.current = p0 + m.clientX - x0; draw.current(); };
    const up = (u: PointerEvent) => { removeEventListener("pointermove", mv); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); if (moved.current) rest.current = performance.now() + 2500; hold.current = u.pointerType === "mouse" && !!box.current?.matches(":hover"); };
    addEventListener("pointermove", mv, { passive: true }); addEventListener("pointerup", up); addEventListener("pointercancel", up);
  };
  return (
    <ul ref={box} aria-label={label} className="flex cursor-grab touch-pan-y select-none gap-3 overflow-clip [mask-image:linear-gradient(to_right,transparent,#000_28px,#000_calc(100%-28px),transparent)] active:cursor-grabbing" onDragStart={(e) => e.preventDefault()} onPointerDown={drag}
      onPointerEnter={(e) => { if (e.pointerType === "mouse") hold.current = true; }} onPointerLeave={(e) => { if (e.pointerType === "mouse" && !e.buttons) hold.current = false; }}
      onClickCapture={(e) => { if (moved.current) { e.preventDefault(); e.stopPropagation(); moved.current = false; } }}
      onFocus={(e) => { if (!e.target.matches(":focus-visible")) return; hold.current = true; goal.current = null; const li = e.target.closest("li")!, i = [...box.current!.children].indexOf(li); pos.current = -i * (li.offsetWidth + 12); draw.current(); }} onBlur={() => { hold.current = !!box.current?.matches(":hover"); }}>
      {items.map((p) => <li key={p.slug} className="w-[166px] shrink-0 sm:w-[184px] lg:w-[212px]"><Card p={p} low /></li>)}
    </ul>
  );
}

const round = "grid size-11 shrink-0 place-items-center rounded-full bg-mist transition hover:bg-wash active:scale-95";
function Panel({ id, title }: { id: CatId; title: React.ReactNode }) {
  const [run, setRun] = useState(true), go = useRef<(way: 1 | -1) => void>(() => {}), items = list(id), name = cat(id)!.name; useEffect(() => { if (calm()) setRun(false); }, []);
  return (
    <section aria-label={name} className="min-w-0">
      <div className="mb-4 flex items-center gap-1 sm:gap-2"><div className="mr-auto min-w-0"><h2 className="text-[28px] leading-[1.05] lg:text-[34px]">{title}</h2><p className="mt-1 text-[15px] text-muted"><span lang="bn">{cat(id)!.bn}</span>, <span className="num">{plural(inCat(id).length, "product")}</span></p></div>
        {([[-1, "Back", ArrowLeft], [1, "Next", ArrowRight]] as const).map(([way, word, Icon]) => <button key={word} type="button" onClick={() => go.current(way)} aria-label={`${word}: ${name}`} className={round}><Icon size={19} aria-hidden /></button>)}
        <button type="button" onClick={() => setRun(!run)} aria-label={`${run ? "Stop" : "Start"} the moving cards: ${name}`} className={round}>{run ? <Pause size={17} /> : <Play size={17} />}</button>
        <Link href={`/shop/${id}`} aria-label={`See all: ${name}`} className="group"><span className="go"><ArrowUpRight size={19} aria-hidden /></span></Link></div>
      <Track items={items} run={run} label={name} go={go} />
    </section>
  );
}

/** Skin care in one full line, baby care in the next. */
export const Running = () => <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-10 pt-10 lg:gap-14 lg:pt-12"><Panel id="skin" title={<>Skin <i className="say">care</i></>} /><Panel id="baby" title={<>Baby <i className="say">care</i></>} /></div>;
