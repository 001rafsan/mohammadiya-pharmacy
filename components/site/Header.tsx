"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, FlaskConical, Home, LayoutGrid, MapPin, ScanLine, ShoppingBag, UserRound } from "lucide-react";
import { Pic } from "@/components/ui/bits";
import { Popover } from "@/components/ui/Popover";
import { cats } from "@/lib/cats";
import { cx, taka } from "@/lib/format";
import { areas, site, speeds } from "@/lib/site";
import { bill, set, useStore } from "@/lib/store";
import { Logo } from "./Logo";
import { Search } from "./Search";
import { base } from "@/lib/base";

const links = [["/shop/medicine", "Medicines"], ["/lab-tests", "Lab tests"], ["/doctors", "Doctors"], ["/prescription", "Prescription"], ["/offers", "Offers"]] as const;
/** Clear over the first screen of the home page, white everywhere else. The search joins it once the form has scrolled away. */
export function Header() {
  const path = usePathname(), home = path === "/", area = useStore((s) => s.area), cart = useStore((s) => s.cart), user = useStore((s) => s.user), [where, setWhere] = useState(false), [all, setAll] = useState(false), [top, setTop] = useState(true), [past, setPast] = useState(false), menu = useRef<HTMLButtonElement>(null);
  const zone = areas.find((a) => a.name === area)?.zone ?? "dhaka", n = cart.reduce((s, l) => s + l.qty, 0), sub = bill(cart).sub, fast = speeds.find((s) => s.zone === zone)!, light = home && top && !all && !where, find = !home || past;
  useEffect(() => { const f = () => { setTop(scrollY < 24); setPast(scrollY > innerHeight * 0.86); }; f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, [path]);
  useEffect(() => { setAll(false); setWhere(false); }, [path]);
  useEffect(() => { if (!all) return; const y = scrollY, key = (e: KeyboardEvent) => { if (e.key === "Escape") { setAll(false); menu.current?.focus(); } }, far = () => { if (Math.abs(scrollY - y) > 160) setAll(false); }; addEventListener("keydown", key); addEventListener("scroll", far, { passive: true }); return () => { removeEventListener("keydown", key); removeEventListener("scroll", far); }; }, [all]);
  const nav = "relative inline-flex min-h-11 items-center gap-1 whitespace-nowrap font-medium after:absolute after:inset-x-0 after:bottom-1.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100 aria-[current=page]:after:scale-x-100";
  return (
    <>
      {/* The outer box keeps its height, so the page never moves when the header changes. */}
      <header className={cx("pointer-events-none sticky top-0 z-40 lg:h-[76px]", home ? "h-[64px]" : "h-[124px]")}><div className={cx("pointer-events-auto relative transition-[background-color,color,box-shadow] duration-300", light ? "text-white" : "bg-white text-ink shadow-[0_1px_0_var(--color-line)]")}>
        <div className="wrap flex h-[64px] items-center gap-x-1.5 lg:h-[76px] lg:gap-x-4 2xl:gap-x-5">
          <Link href="/" aria-label={`${site.name}, home`} className="mr-auto flex min-h-11 items-center lg:mr-0"><Logo className="text-[21.5px] max-[359px]:text-[20px] sm:text-[23px] xl:text-[24px]" /></Link>
          <nav aria-label="Shop" className={cx("hidden items-center gap-x-[18px] lg:flex", find ? "" : "mx-auto")}>
            <button type="button" aria-expanded={all} ref={menu} onClick={() => { setAll(!all); setWhere(false); }} className={nav}>Shop<ChevronDown size={16} aria-hidden className={cx("transition-transform", all && "rotate-180")} /></button>
            {links.map(([h, t], i) => <Link key={h} href={h} aria-current={path === h || path === `${h}/` ? "page" : undefined} className={cx(nav, find && i > 2 && "max-xl:hidden")}>{t}</Link>)}
          </nav>
          {find && <Search className="hidden min-w-[150px] flex-1 lg:block" />}
          <div className="relative min-w-0"><button type="button" aria-expanded={where} onClick={() => { setWhere(!where); setAll(false); }} className={cx("flex min-h-11 min-w-11 max-w-full items-center justify-center gap-1.5 rounded-full px-2 font-medium max-lg:gap-1 max-lg:px-1 transition-colors", light ? "hover:bg-white/15" : "hover:bg-mist")}><MapPin size={18} aria-hidden className="shrink-0" /><span className="sr-only">Deliver to </span><span className="truncate max-[479px]:sr-only">{area}</span></button>
            <Popover open={where} onClose={() => setWhere(false)} label="Where do we bring it?" width={440} align="right">
              {(["dhaka", "outside"] as const).map((z) => <fieldset key={z} className="mb-4"><legend className="mb-2 font-medium">{z === "dhaka" ? "Dhaka city" : "Outside Dhaka"}</legend><div className="flex flex-wrap gap-2">{areas.filter((a) => a.zone === z).map((a) => <button key={a.name} type="button" aria-pressed={a.name === area} data-focus={a.name === area || undefined} className="chip min-h-10! px-3.5!" onClick={() => { set({ area: a.name }); setWhere(false); }}>{a.name}</button>)}</div></fieldset>)}
              <p className="text-[15px] text-muted">Dhaka: urgent in 2 to 4 hours, ৳130, or next day, ৳60. Outside Dhaka: courier in 2 to 5 working days, ৳110.</p>
            </Popover></div>
          <Link href="/account" aria-label={user ? `Account of ${user.name}` : "Account"} className={cx("grid size-11 place-items-center rounded-full transition-colors max-lg:hidden", light ? "hover:bg-white/15" : "hover:bg-mist")}><UserRound size={21} /></Link>
          <button type="button" data-cart onClick={() => set({ drawer: true })} aria-label={`Cart, ${n} items`} className={cx("btn shrink-0 min-h-11! gap-2! pl-3.5! pr-1.5! max-[359px]:pl-1.5! lg:gap-2.5! lg:pl-[18px]!", light ? "btn-white" : "btn-ink")}><span className="num text-[15px] max-[359px]:hidden">{n ? <><span className="lg:hidden">{taka(Math.round(sub))}</span><span className="max-lg:hidden">{taka(sub)}</span></> : "Cart"}</span><span className="grid size-8 place-items-center rounded-full bg-leaf text-ink">{n > 0 ? <span className="num text-[14px] font-medium">{n}</span> : <ShoppingBag size={16} aria-hidden />}</span></button>
        </div>
        <div className="fold lg:hidden!" data-open={find}><div className="overflow-visible! data-[off]:hidden" data-off={find ? undefined : ""}><div className="wrap pb-3"><Search /></div></div></div>
        {all && <div className="pop absolute inset-x-0 top-full border-t border-line bg-white text-ink shadow-[0_40px_60px_-30px_rgba(7,42,94,.45)] max-lg:hidden"><div className="wrap grid grid-cols-[1fr_290px] gap-8 py-7"><ul className="grid grid-cols-4 gap-x-3 gap-y-1">{cats.map((c) => <li key={c.id}><Link href={`/shop/${c.id}`} className="flex items-center gap-3 rounded-2xl p-1.5 hover:bg-mist"><Pic slug={c.show[0]} className="tile size-15 rounded-xl" /><span className="leading-tight"><span className="block font-medium">{c.name}</span><span lang="bn" className="text-[14px] text-muted">{c.bn}</span></span></Link></li>)}</ul>
          <Link href="/#body" onClick={() => setAll(false)} className="sky group relative flex min-h-[230px] flex-col justify-between overflow-hidden rounded-[22px] p-5 text-white">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={`${base}/organs/lung.webp`} alt="" className="absolute -bottom-8 right-0 w-[210px] transition-transform duration-700 ease-out-soft group-hover:-translate-y-2" /><span className="relative text-[21px] font-medium leading-tight tracking-tight">Where does<br />it hurt?</span><span className="go relative self-start"><ArrowUpRight size={19} aria-hidden /></span></Link></div></div>}
        <span className="sr-only">Fastest delivery to {area}: {fast.time}</span>
      </div></header>
      {all && <button type="button" aria-label="Close menu" tabIndex={-1} className="fixed inset-0 z-30 bg-ink/40 max-lg:hidden" onClick={() => setAll(false)} />}
      <nav aria-label="Main" className="fixed inset-x-3 bottom-[max(12px,env(safe-area-inset-bottom))] z-40 mx-auto grid max-w-[460px] grid-cols-5 rounded-[26px] bg-ink p-1.5 text-[11.5px] font-medium text-white shadow-[0_18px_40px_-12px_rgba(12,18,34,.6)] lg:hidden">
        {([["/", "Home", Home], ["/shop", "Shop", LayoutGrid], ["/prescription", "Prescription", ScanLine], ["/lab-tests", "Lab tests", FlaskConical], ["/account", "Account", UserRound]] as const).map(([h, t, I]) => { const on = h === "/" ? home : path.startsWith(h); return <Link key={h} href={h} aria-current={on ? "page" : undefined} className={cx("flex min-h-[54px] flex-col items-center justify-center gap-1 rounded-[21px] transition-colors", on ? "bg-white text-ink" : "text-white/85")}><I size={20} aria-hidden />{t}</Link>; })}
      </nav>
    </>
  );
}
