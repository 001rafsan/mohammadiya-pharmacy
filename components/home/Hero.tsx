"use client";
import Link from "next/link";
import { useState } from "react";
import { Bike, Stethoscope } from "lucide-react";
import { Finder, type Tab } from "@/components/search/Finder";
import { Organ } from "@/components/three/Organ";
import type { OrganId } from "@/components/three/glass";
import { speeds } from "@/lib/site";
import { doctors } from "@/lib/labs";
import { taka } from "@/lib/format";

/** Each tab of the form has its own two words and its own organ. */
const scenes: Record<Tab, { a: string; b: string; organ: OrganId; gap: string }> = { medicine: { a: "Breathe", b: "easy", organ: "lung", gap: "7.6vw" }, prescription: { a: "Rest", b: "assured", organ: "brain", gap: "23vw" }, lab: { a: "Know", b: "early", organ: "kidney", gap: "13vw" }, doctor: { a: "Take", b: "heart", organ: "heart", gap: "11vw" } };
const Word = ({ text, say }: { text: string; say?: boolean }) => { const L = [...text].map((c, i) => <span key={i} className="roll" style={{ "--i": i } as React.CSSProperties}>{c}</span>); return <span key={text} className="roller">{say ? <i className="say">{L}</i> : L}</span>; };

export function Hero() {
  const [tab, setTab] = useState<Tab>("medicine"), s = scenes[tab], urgent = speeds[0], gp = doctors[0];
  return (
    <section className="relative z-10 isolate -mt-[64px] flex flex-col text-white lg:-mt-[76px] lg:min-h-[clamp(680px,100svh,1000px)]">
      <div aria-hidden className="sky absolute inset-x-0 -z-20 h-full" />
      <div className="wrap relative flex flex-1 flex-col pt-[84px] lg:pt-[76px]">
        <h1 aria-label={`${s.a} ${s.b}`} style={{ "--gap": s.gap } as React.CSSProperties} className="hero-words pointer-events-none max-lg:relative -z-10 max-lg:text-center"><span className="lg:text-right"><Word text={s.a} /></span> <span className="lg:text-left"><Word text={s.b} say /></span></h1>
        <p className="relative z-10 max-lg:mx-auto max-lg:mt-3 max-lg:max-w-[30ch] max-lg:text-center max-lg:text-[17px] lg:absolute lg:left-[clamp(16px,3.4vw,48px)] lg:top-[calc(76px+25svh)] lg:max-w-[25ch] lg:text-[19px] lg:leading-snug">Medicine, lab tests and a doctor, brought home anywhere in Bangladesh.</p>
        <Organ id={s.organ} breathe first className="hero-organ" />
        <ul className="absolute right-[clamp(16px,3.4vw,48px)] top-[calc(76px+29svh)] z-10 grid gap-3 max-lg:hidden">
          <li><Link href="/shop/medicine" className="frost flex w-[236px] items-center gap-3.5 rounded-[18px] p-2.5 text-ink transition-transform duration-500 ease-out-soft hover:-translate-y-1"><span className="grid size-11 place-items-center rounded-full bg-white"><Bike size={20} aria-hidden /></span><span className="leading-tight"><span className="num block text-[19px] font-medium tracking-tight">2 to 4 hours</span><span className="text-[14px] text-ink/80">Urgent in Dhaka, {taka(urgent.price)}</span></span></Link></li>
          <li className="ml-10"><Link href="/doctors" className="frost flex w-[236px] items-center gap-3.5 rounded-[18px] p-2.5 text-ink transition-transform duration-500 ease-out-soft hover:-translate-y-1"><span className="grid size-11 place-items-center rounded-full bg-leaf"><Stethoscope size={20} aria-hidden /></span><span className="leading-tight"><span className="num block text-[19px] font-medium tracking-tight">From {taka(gp.fee)}</span><span className="text-[14px] text-ink/80">Talk to a doctor by phone</span></span></Link></li>
        </ul>
        <div className="relative z-20 mt-auto pb-5 lg:pb-8"><Finder onTab={setTab} /></div>
      </div>
    </section>
  );
}
