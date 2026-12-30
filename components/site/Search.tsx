"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, FlaskConical, Search as Icon, X } from "lucide-react";
import { Pic } from "@/components/ui/bits";
import { problems } from "@/lib/cats";
import { cx, taka } from "@/lib/format";
import { packOf, product } from "@/lib/products";
import { suggest } from "@/lib/search";
import { useStore } from "@/lib/store";

const hints = ["Napa Extra", "gastric", "ডায়াবেটিস", "jor", "baby diaper", "Seclo 20"], popular = ["napa-500", "seclo-20", "orsaline-n", "ceevit"];
export function Search({ className }: { className?: string }) {
  const [q, setQ] = useState(""), [open, setOpen] = useState(false), [at, setAt] = useState(-1), [h, setH] = useState(0), box = useRef<HTMLFormElement>(null), input = useRef<HTMLInputElement>(null), router = useRouter(), seen = useStore((s) => s.seen), dq = useDeferredValue(q), r = useMemo(() => suggest(dq), [dq]);
  useEffect(() => { const t = setInterval(() => setH((x) => (x + 1) % hints.length), 3200); return () => clearInterval(t); }, []);
  useEffect(() => { if (!open) return; const out = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); }; document.addEventListener("pointerdown", out); return () => document.removeEventListener("pointerdown", out); }, [open]);
  const items = q ? r.items : (seen.length ? seen.slice(0, 4) : popular).map((s) => product(s)!).filter(Boolean), list = [...items.map((p) => `/p/${p.slug}`), ...(q ? [...r.probs.map((p) => `/problem/${p.id}`), ...r.gens.map((g) => `/generic/${g.id}`), ...r.tests.map((t) => `/lab-tests?add=${t.id}`)] : [])];
  const go = (to: string) => { setOpen(false); setAt(-1); input.current?.blur(); router.push(to); };
  const key = (e: React.KeyboardEvent) => { if (e.key === "Escape") setOpen(false); if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); setOpen(true); setAt((a) => (e.key === "ArrowDown" ? Math.min(list.length - 1, a + 1) : Math.max(-1, a - 1))); } };
  const row = (i: number) => cx("flex items-center gap-3 rounded-2xl px-3 py-1.5 outline-none", i === at ? "bg-wash" : "hover:bg-mist"); let i = 0;
  const props = (href: string) => { const n = i++; return { id: `hit-${n}`, role: "option" as const, "aria-selected": n === at, href, className: row(n), onClick: () => setOpen(false), tabIndex: -1 }; };
  return (
    <form ref={box} role="search" className={cx("relative", className)} onSubmit={(e) => { e.preventDefault(); if (at >= 0 && list[at]) go(list[at]); else if (q.trim()) go(`/shop?q=${encodeURIComponent(q.trim())}`); }}>
      <Icon size={19} className="pointer-events-none absolute left-4 top-[23px] z-[1] -translate-y-1/2" aria-hidden />
      <input ref={input} type="text" enterKeyHint="search" role="combobox" aria-expanded={open} aria-controls="hits" aria-activedescendant={at >= 0 ? `hit-${at}` : undefined} aria-label="Search medicine, health problem or product, in English or Bangla" autoComplete="off" value={q} onChange={(e) => { setQ(e.target.value); setOpen(true); setAt(-1); }} onFocus={() => setOpen(true)} onKeyDown={key} onBlur={(e) => { if (e.relatedTarget && !box.current?.contains(e.relatedTarget as Node)) setOpen(false); }}
        placeholder={`Search “${hints[h]}”`} className="h-[46px] w-full text-ellipsis rounded-full border border-transparent bg-mist pl-11 pr-12 text-[16px] outline-none transition-[background-color,border-color,box-shadow] placeholder:text-muted focus:border-blue focus:bg-white focus:shadow-[0_0_0_3px_var(--color-morning)]" />
      {q && <button type="button" aria-label="Clear" className="absolute right-1 top-[23px] grid size-10 -translate-y-1/2 place-items-center rounded-full" onClick={() => { setQ(""); input.current?.focus(); }}><X size={19} /></button>}
      {open && (
        <div data-lenis-prevent className="pop absolute inset-x-0 top-[calc(100%+8px)] z-50 max-h-[min(620px,70dvh)] overflow-y-auto rounded-[22px] bg-white p-3 text-ink lg:min-w-[440px] shadow-[0_24px_60px_-12px_rgba(7,42,94,.4),0_0_0_1px_rgba(12,18,34,.08)]">
          <div id="hits" role="listbox" aria-label="Suggestions">
            {items.length > 0 && <p className="px-3 pb-1 pt-1 text-[15px] font-medium text-muted">{q ? "Products" : seen.length ? "You looked at" : "Often bought"}</p>}
            {items.map((p) => <Link key={p.slug} {...props(`/p/${p.slug}`)}><Pic slug={p.slug} className="tile size-14 rounded-xl" /><span className="min-w-0 flex-1"><span className="block truncate font-medium">{p.name}</span><span className="block truncate text-[15px] text-muted">{p.gen ? packOf(p) : p.sub}, {p.maker}</span></span><span className="num font-medium">{taka(p.price)}</span></Link>)}
            {q && r.probs.length + r.gens.length + r.tests.length > 0 && <p className="px-3 pb-1 pt-3 text-[15px] font-medium text-muted">Go to</p>}
            {q && r.probs.map((p) => <Link key={p.id} {...props(`/problem/${p.id}`)}><ArrowRight size={18} className="mx-1" /><span className="min-h-10 content-center">Everything for <b className="font-medium">{p.name.toLowerCase()}</b> <span lang="bn">{p.bn}</span></span></Link>)}
            {q && r.gens.map((g) => <Link key={g.id} {...props(`/generic/${g.id}`)}><ArrowRight size={18} className="mx-1" /><span className="min-h-10 content-center">All brands of <b className="font-medium">{g.name}</b></span></Link>)}
            {q && r.tests.map((t) => <Link key={t.id} {...props(`/lab-tests?add=${t.id}`)}><FlaskConical size={18} className="mx-1" /><span className="min-h-10 content-center">Lab test: <b className="font-medium">{t.name}</b></span></Link>)}
          </div>
          {q && !list.length && <div className="px-3 py-4"><p className="font-medium">Nothing found for “{q}”</p><p className="mt-1 text-muted">Check the spelling, or <Link href="/prescription" className="link" onClick={() => setOpen(false)}>send us a photo</Link> and a pharmacist will find it.</p></div>}
          {!q && <div className="px-3 pb-2 pt-3"><p className="mb-2 text-[15px] font-medium text-muted">Or start with the problem</p><div className="flex flex-wrap gap-2">{["fever", "gastric", "allergy", "diabetes", "pressure", "loose"].map((id) => { const p = problems.find((x) => x.id === id)!; return <Link key={id} href={`/problem/${id}`} className="chip" onClick={() => setOpen(false)}>{p.name}</Link>; })}</div></div>}
        </div>
      )}
    </form>
  );
}
