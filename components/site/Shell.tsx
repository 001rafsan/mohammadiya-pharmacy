"use client";
import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { load, useStore } from "@/lib/store";
import { Drawer } from "./Drawer";
import { Header } from "./Header";
import { Login } from "./Login";

gsap.registerPlugin(ScrollTrigger);
type W = { lenis?: Lenis };
const win = () => window as unknown as W;

/** Smooth scrolling, one clock for every scroll effect, and the small message at the bottom. */
export function Shell({ children }: { children: ReactNode }) {
  const path = usePathname(), note = useStore((s) => s.note);
  useEffect(() => { load(); }, []);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.12, anchors: { offset: -100 } }), tick = (t: number) => lenis.raf(t * 1000), stop = () => lenis.stop(), go = () => lenis.start();
    lenis.on("scroll", ScrollTrigger.update); gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0); addEventListener("scroll-lock", stop); addEventListener("scroll-free", go); win().lenis = lenis;
    return () => { removeEventListener("scroll-lock", stop); removeEventListener("scroll-free", go); gsap.ticker.remove(tick); lenis.destroy(); delete win().lenis; };
  }, []);
  useEffect(() => { if (!location.hash) win().lenis?.scrollTo(0, { immediate: true, force: true }); const t = setTimeout(() => ScrollTrigger.refresh(), 300); return () => clearTimeout(t); }, [path]);
  return (
    <>
      <a href="#main" className="btn btn-ink fixed left-4 top-3 z-[80] -translate-y-24 focus:translate-y-0">Skip to content</a>
      <Header />
      <main id="main" className="min-h-[70svh]">{children}</main>
      <Drawer /><Login />
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-[98px] z-[70] flex justify-center px-4 lg:bottom-7">{note && <p key={note.id} className="pop rounded-full bg-ink px-6 py-3.5 font-medium text-white shadow-xl">{note.text}</p>}</div>
    </>
  );
}
