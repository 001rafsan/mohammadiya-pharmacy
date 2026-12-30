"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { Check } from "lucide-react";
import { DoseMark, Pic } from "@/components/ui/bits";
import { Mark } from "@/components/site/Logo";
import { cx, taka } from "@/lib/format";
import { doctors, lab, visitFee } from "@/lib/labs";
import { plusPlans } from "@/lib/site";
import { base } from "@/lib/base";

/* eslint-disable @next/next/no-img-element */
const tests = ["cbc", "dengue-ns1", "hba1c", "p-body"];
const Shell = ({ look, title, text, href, label, children, art, dark }: { look: string; title: React.ReactNode; text: string; href: string; label: string; children: React.ReactNode; art: React.ReactNode; dark?: boolean }) => (
  <li data-card className={cx("relative isolate grid w-full shrink-0 overflow-hidden rounded-[32px] lg:h-full lg:w-[min(1080px,80vw)] lg:grid-cols-[1fr_1fr] lg:rounded-[40px]", look, dark && "text-white")}>
    <div className="relative z-[2] flex flex-col p-6 pt-8 sm:p-9 lg:p-11"><h3 className="text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.02] tracking-[-.04em]">{title}</h3><p className={cx("mt-4 max-w-[40ch] text-[17px]", dark ? "text-white/85" : "text-ink/75")}>{text}</p><div className="mt-6">{children}</div><Link href={href} className={cx("btn mt-8 self-start lg:mt-auto", dark ? "btn-white" : "capsule")}>{label}</Link></div>
    <div aria-hidden className="relative min-h-[270px] sm:min-h-[340px]">{art}</div>
  </li>);
const Ticks = ({ list }: { list: string[] }) => <ul className="flex flex-wrap gap-2">{list.map((x) => <li key={x} className="inline-flex min-h-10 items-center gap-2 rounded-full bg-white/80 px-4 text-[15px] font-medium text-ink"><Check size={16} aria-hidden />{x}</li>)}</ul>;

/** Four services on a line. On a large screen the line moves sideways as you scroll down; on a phone the cards simply follow each other. */
export function Services() {
  const sec = useRef<HTMLElement>(null), line = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const el = sec.current!, l = line.current!, wide = matchMedia("(min-width: 1024px)"); let raf = 0, x = 0;
    const size = () => { el.style.height = wide.matches ? `${innerHeight + Math.max(0, l.scrollWidth - innerWidth)}px` : ""; if (!wide.matches) l.style.transform = ""; f(); };
    const f = () => { raf = 0; if (!wide.matches) return; const r = el.getBoundingClientRect(), room = r.height - innerHeight; x = room > 0 ? Math.max(0, Math.min(1, -r.top / room)) * (l.scrollWidth - innerWidth) : 0; l.style.transform = `translate3d(${-x}px,0,0)`; }, on = () => { if (!raf) raf = requestAnimationFrame(f); };
    // Keyboard: bring the card with the focused link into view.
    const seen = (e: FocusEvent) => { const c = (e.target as HTMLElement).closest("li[data-card]") as HTMLElement | null; if (!c || !wide.matches || !(e.target as HTMLElement).matches(":focus-visible")) return; el.querySelector("[data-pin]")!.scrollLeft = 0; const top = scrollY + el.getBoundingClientRect().top; scrollTo({ top: top + Math.min(l.scrollWidth - innerWidth, Math.max(0, c.offsetLeft - 48)) }); };
    size(); const ro = new ResizeObserver(size); ro.observe(l); addEventListener("scroll", on, { passive: true }); addEventListener("resize", size); l.addEventListener("focusin", seen); return () => { ro.disconnect(); removeEventListener("scroll", on); removeEventListener("resize", size); l.removeEventListener("focusin", seen); cancelAnimationFrame(raf); };
  }, []);
  return (
    <section ref={sec} aria-labelledby="services" className="relative">
      <div data-pin className="flex flex-col gap-7 py-16 lg:sticky lg:top-0 lg:h-[100svh] lg:justify-center lg:gap-[4svh] lg:overflow-clip lg:pb-[4svh] lg:pt-[calc(76px+3svh)]">
        <h2 id="services" className="title-lg wrap">More than <i className="say">medicine</i></h2>
        <ul ref={line} className="flex gap-4 max-lg:flex-col max-lg:px-3 lg:h-[min(560px,64svh)] lg:w-max lg:px-[max(48px,calc((100vw-1360px)/2+48px))]">
          <Shell look="sky-soft" title={<>Lab tests, without <i className="say">the queue</i></>} text={`A trained person collects the sample at your home. One visit fee of ${taka(visitFee)} for as many tests as you like.`} href="/lab-tests" label="Book a test" art={<img src={`${base}/organs/kidney.webp`} alt="" loading="lazy" className="absolute left-1/2 top-1/2 w-[min(118%,520px)] max-w-none -translate-x-1/2 -translate-y-1/2" />}>
            <ul>{tests.map((id) => { const t = lab(id)!; return <li key={id} className="border-b border-ink/15 lg:last:[@media(max-height:830px)]:hidden"><Link href={`/lab-tests?add=${id}`} className="flex min-h-11 items-center justify-between gap-4 hover:text-blue"><span className="font-medium">{t.name}</span><span className="num">{taka(t.price)}</span></Link></li>; })}</ul></Shell>
          <Shell dark look="sky-deep" title={<>A doctor calls you, <i className="say">in ten minutes</i></>} text={`General doctors answer every day from 8 am to 11 pm, for ${taka(doctors[0].fee)}. Specialists at a time you choose.`} href="/doctors" label="Talk to a doctor" art={<img src={`${base}/organs/heart.webp`} alt="" loading="lazy" className="absolute left-1/2 top-1/2 w-[min(118%,520px)] max-w-none -translate-x-1/2 -translate-y-1/2" />}>
            <ul className="flex flex-wrap gap-2">{doctors.slice(1).map((d) => <li key={d.id}><Link href={`/doctors?d=${d.id}`} className="inline-flex min-h-10 items-center rounded-full border border-white/35 px-4 text-[15px] font-medium transition-colors hover:bg-white hover:text-ink">{d.name}</Link></li>)}</ul></Shell>
          <Shell look="bg-[radial-gradient(90%_80%_at_85%_10%,#a8f2c2,transparent_70%),linear-gradient(165deg,#e4faec,#c4efd6)]" title={<>1+0+1, <i className="say">remembered</i></>} text="Write down what you take and when. We tick off each dose with you, and remind you before a strip runs out." href="/account" label="Start my list" art={<div className="absolute inset-0 grid place-items-center"><div className="w-[min(84%,360px)] rounded-[26px] bg-white p-3 shadow-[0_40px_60px_-34px_rgba(8,70,40,.6)] lg:-rotate-3">{([["monas-10", "Monas 10", [0, 0, 1], "12 days left"], ["sergel-20", "Sergel 20", [1, 0, 0], "6 days left"], ["napa-extra", "Napa Extra", [1, 0, 1], "3 days left"]] as const).map(([s, n, d, t]) => <div key={s} className="flex items-center gap-3 rounded-[18px] p-2"><Pic slug={s} className="tile size-16 rounded-[14px]" /><span className="flex-1 leading-tight"><span className="block font-medium">{n}</span><span className="num text-[14px] text-muted">{t}</span></span><DoseMark dose={[...d]} /></div>)}</div></div>}>
            <Ticks list={["Calendar reminders", "Refill in one tap", "Kept on your phone"]} /></Shell>
          <Shell look="tile" title={<>Mohammadiya <i className="say">Plus</i></>} text={`5% more off every medicine, and next-day delivery is always free. From ${taka(plusPlans[0].price)} a month.`} href="/plus" label="See the plans" art={<div className="absolute inset-0 grid place-items-center [perspective:900px]"><div className="sky-deep flex aspect-[1.58] w-[min(82%,400px)] flex-col justify-between rounded-[24px] p-6 text-white shadow-[0_50px_60px_-34px_rgba(7,42,94,.8)] [transform:rotateY(-20deg)_rotateX(10deg)_rotateZ(3deg)]"><span className="flex items-center justify-between"><span className="text-[22px] font-medium tracking-tight">Mohammadiya Plus</span><Mark className="h-9" /></span><span className="num text-[15px] text-white/90">Member card</span></div></div>}>
            <Ticks list={["5% more off medicine", "Free next-day delivery", "Stop any time"]} /></Shell>
        </ul>
      </div>
    </section>
  );
}
