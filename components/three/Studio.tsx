"use client";
import { useEffect, useState } from "react";
import Turntable from "./Turntable";
export function Studio({ all, first }: { all: string[]; first: string }) {
  const [{ slug, n }, set] = useState({ slug: first, n: 0 });
  useEffect(() => { Object.assign(window, { show: (s: string) => { (window as unknown as { shot?: unknown }).shot = undefined; set((o) => ({ slug: s, n: o.n + 1 })); }, all }); }, [all]);
  return <div className="fixed inset-0 z-[99] bg-white"><div className="relative size-[900px]"><Turntable key={n} slug={slug} still /></div></div>;
}
