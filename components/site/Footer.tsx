import Link from "next/link";
import { Logo } from "./Logo";
import { cats } from "@/lib/cats";
import { site } from "@/lib/site";
const cols: [string, [string, string][]][] = [
  ["Shop", cats.slice(0, 8).map((c) => [`/shop/${c.id}`, c.name])], ["More", [...cats.slice(8).map((c) => [`/shop/${c.id}`, c.name] as [string, string])]],
  ["Services", [["/prescription", "Send a prescription"], ["/lab-tests", "Lab tests at home"], ["/doctors", "Talk to a doctor"], ["/plus", "Mohammadiya Plus"], ["/offers", "Offers and codes"], ["/brands", "Brands and makers"], ["/generic", "Medicines A to Z"]]],
  ["Help", [["/orders", "Track an order"], ["/help", "Questions and contact"], ["/help#delivery", "Delivery areas and prices"], ["/policies", "Returns and policies"], ["/account", "My account"], ["/credits", "Credits"]]],
];
export const Footer = () => (
  <footer className="sky-deep relative overflow-hidden pt-16 text-white lg:pt-20">
    <div className="wrap grid gap-x-10 gap-y-12 lg:grid-cols-[1.25fr_2.6fr]">
      <div><Logo className="text-[30px]" /><p className="mt-5 max-w-[30ch] text-white/85">{site.tagline}.</p><p className="mt-8 text-[28px] font-medium tracking-tight"><a href={`tel:${site.phone.replace(/\D/g, "")}`} className="num hover:underline">{site.phone}</a></p><p className="mt-1 text-white/85">{site.hours}</p></div>
      <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">{cols.map(([t, l]) => <nav key={t} aria-label={t}><h2 className="text-[15px] font-medium tracking-normal text-white/85">{t}</h2><ul className="mt-2.5">{l.map(([h, n]) => <li key={h}><Link href={h} className="inline-flex min-h-9 items-center text-white hover:underline hover:underline-offset-4">{n}</Link></li>)}</ul></nav>)}</div>
    </div>
    <div className="wrap mt-14"><div className="grid gap-3 border-t border-white/20 pt-6 text-[14.5px] text-white/85 md:grid-cols-[1fr_auto]"><p className="max-w-[86ch]">{site.demo && <strong className="font-semibold text-white">This is a design demo, not a working pharmacy. Orders, prescriptions and payments stay in your browser and nothing is delivered. </strong>}{site.licence}. Product pictures are our own drawings or photos from other people, so the real pack may look different. Always read the name and strength on the pack, and ask a doctor or pharmacist before you take a medicine.</p><p>Cash on delivery, bKash, Nagad, Rocket and cards</p></div></div>
    <p aria-hidden className="pointer-events-none mt-6 select-none bg-gradient-to-b from-white/30 to-white/0 bg-clip-text text-center text-[15.6vw] font-semibold leading-[.8] tracking-[-.065em] text-transparent max-lg:pb-16 lg:-mb-[2.2vw]">{site.name}</p>
  </footer>
);
