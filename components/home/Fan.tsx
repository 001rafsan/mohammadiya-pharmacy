"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Pic } from "@/components/ui/bits";
import { cats } from "@/lib/cats";
import { cx, plural } from "@/lib/format";
import { inCat } from "@/lib/products";

const looks = ["sky-deep text-white", "tile", "sky text-white", "bg-[linear-gradient(170deg,#ddf9e6,#b7ecd0)]"], start = 2;
/** The tallest product stands in the middle, so no card has a hole under its name. */
const tall: Record<string, string> = { medicine: "napa-syrup", devices: "jumper-oximeter", skin: "ordinary-niacinamide" };
const stand = (id: string, show: readonly string[]) => (tall[id] ? [tall[id], ...show.filter((s) => s !== tall[id])] : [...show]).slice(0, 3);
/** Every category as a hand of cards. Drag, use the arrows, or tab through the links. */
export function Fan() {
  const box = useRef<HTMLUListElement>(null), pos = useRef(start), aim = useRef(start), raf = useRef(0), [at, setAt] = useState(start), moved = useRef(false);
  const draw = () => {
    const el = box.current; if (!el) return; const w = el.clientWidth, step = w < 640 ? 17 : 15.5;
    [...el.children].forEach((c, i) => { const d = i - pos.current, e = c as HTMLElement, far = Math.abs(d) > 4; e.style.visibility = far ? "hidden" : ""; if (!far) { e.style.transform = `rotate(${d * step}deg) scale(${1 - Math.min(1, Math.abs(d)) * 0.05})`; e.style.zIndex = String(50 - Math.round(Math.abs(d) * 4)); } });
  };
  const run = () => { const d = aim.current - pos.current; pos.current += d * 0.12; if (Math.abs(d) < 0.001) { pos.current = aim.current; raf.current = 0; draw(); return; } draw(); raf.current = requestAnimationFrame(run); };
  const to = (i: number) => { const k = Math.max(0, Math.min(cats.length - 1, i)); aim.current = k; setAt(Math.round(k)); if (matchMedia("(prefers-reduced-motion: reduce)").matches) { pos.current = k; draw(); } else if (!raf.current) raf.current = requestAnimationFrame(run); };
  useEffect(() => {
    draw(); const ro = new ResizeObserver(draw); ro.observe(box.current!);
    // The cards open like a hand when they come into view.
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) { pos.current = -1.5; draw(); const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); to(start); } }, { threshold: 0.25 }); io.observe(box.current!); return () => { io.disconnect(); ro.disconnect(); cancelAnimationFrame(raf.current); }; }
    return () => ro.disconnect();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const drag = (e: React.PointerEvent) => {
    if (e.button) return; const x0 = e.clientX, p0 = aim.current, w = box.current!.clientWidth < 640 ? 230 : 330; moved.current = false; let last = x0, v = 0;
    const mv = (m: PointerEvent) => { if (Math.abs(m.clientX - x0) > 6) moved.current = true; v = m.clientX - last; last = m.clientX; aim.current = Math.max(-0.4, Math.min(cats.length - 0.6, p0 - (m.clientX - x0) / w)); if (!raf.current) raf.current = requestAnimationFrame(run); }, up = () => { removeEventListener("pointermove", mv); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); if (moved.current) to(Math.round(aim.current - v * 0.03)); };
    addEventListener("pointermove", mv, { passive: true }); addEventListener("pointerup", up); addEventListener("pointercancel", up);
  };
  return (
    <section className="px-2 lg:px-3"><div className="sky-soft overflow-clip rounded-[36px] pt-16 lg:rounded-[48px] lg:pt-20">
      <div className="px-5 text-center"><h2 className="title-lg">Sixteen shelves, <i className="say">one counter</i></h2><p className="mx-auto mt-4 max-w-[46ch] text-[17px] text-muted">From fever medicine to cat food. Drag the cards to look around.</p>
        <div className="mt-6 inline-flex">{([[-1, ArrowLeft, "Earlier shelf"], [1, ArrowRight, "Next shelf"]] as const).map(([d, I, t]) => <button key={t} type="button" aria-label={t} disabled={d < 0 ? at === 0 : at === cats.length - 1} onClick={() => to(at + d)} className="grid h-11 w-16 place-items-center rounded-full bg-leaf transition-colors hover:bg-ink hover:text-white disabled:opacity-40"><I size={19} aria-hidden /></button>)}</div></div>
      <ul ref={box} onPointerDown={drag} onDragStart={(e) => e.preventDefault()} className="relative isolate mt-8 h-[304px] touch-pan-y cursor-grab select-none active:cursor-grabbing sm:h-[390px] lg:mt-10">
        {cats.map((c, i) => <li key={c.id} className="absolute left-1/2 top-3 -ml-[126px] h-[256px] w-[252px] origin-[50%_860px] sm:-ml-[168px] sm:h-[318px] sm:w-[336px] sm:origin-[50%_1240px]" style={{ transform: `rotate(${(i - start) * 15.5}deg)` }}>
          <Link href={`/shop/${c.id}`} draggable={false} onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) to(i); }} onClick={(e) => { if (moved.current) e.preventDefault(); }} className={cx("group relative flex h-full flex-col overflow-hidden rounded-[30px] p-4 shadow-[0_30px_60px_-30px_rgba(7,42,94,.55)] sm:rounded-[36px] sm:p-5", looks[i % 4])}>
            <span className="flex items-start justify-between gap-3"><span className="pl-1.5 pt-1"><span className="block text-[22px] font-medium leading-[1.05] tracking-[-.03em] sm:text-[27px]">{c.name}</span><span className="mt-1.5 block text-[15px] opacity-90"><span lang="bn">{c.bn}</span>, <span className="num">{plural(inCat(c.id).length, "item")}</span></span></span><span className="go"><ArrowUpRight size={19} aria-hidden /></span></span>
            <span aria-hidden className="absolute inset-x-0 bottom-0 flex items-end justify-center">{stand(c.id, c.show).map((s, k) => <Pic key={s} slug={s} className={cx("max-w-none transition-transform duration-700 ease-out-soft", k === 0 ? "z-[2] w-[62%] group-hover:-translate-y-2" : "absolute bottom-[7%] w-[46%]", k === 1 && "-left-[7%] group-hover:-translate-x-1 group-hover:-rotate-3", k === 2 && "-right-[7%] group-hover:translate-x-1 group-hover:rotate-3")} />)}</span>
          </Link></li>)}
      </ul>
    </div></section>
  );
}
