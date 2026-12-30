"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { ArrowUpRight } from "lucide-react";
import { Banner, Empty, PageHead, Pic } from "@/components/ui/bits";
import { cats, problems } from "@/lib/cats";
import { products, inCat } from "@/lib/products";
import { search, suggest } from "@/lib/search";
import { Listing } from "./Listing";

export function Found() {
  const q = (useSearchParams().get("q") ?? "").slice(0, 80), slugs = useMemo(() => (q ? search(q) : products).map((p) => p.slug), [q]), s = useMemo(() => suggest(q), [q]);
  if (!q) return <><Banner title={<>All sixteen <i className="say">shelves</i></>} text="Pick a shelf, or look through everything below." side={<div aria-hidden className="relative -mx-4 -mb-8 h-[180px] sm:h-[280px] lg:-mb-12 lg:h-auto"><Pic slug="omron-hem-7120" first className="absolute bottom-0 left-[-2%] w-[50%]" /><Pic slug="garlic-oil-softgels" first className="absolute bottom-1 right-[-2%] w-[48%]" /><Pic slug="hyperoxi" first className="absolute -bottom-4 left-[20%] w-[62%]" /></div>} /><ul className="wrap mt-6 grid grid-cols-2 gap-2.5 md:grid-cols-3 lg:grid-cols-4 lg:gap-4">{cats.map((c) => <li key={c.id}><Link href={`/shop/${c.id}`} className="tile group relative flex h-full flex-col justify-between overflow-hidden rounded-[24px] p-4 sm:p-5"><span className="go absolute right-3 top-3 max-sm:hidden"><ArrowUpRight size={18} aria-hidden /></span><span className="sm:pr-12"><span className="block text-[18px] font-medium leading-tight tracking-[-.02em] sm:text-[21px]">{c.name}</span><span className="text-[15.5px] text-muted"><span lang="bn">{c.bn}</span>, <span className="num">{inCat(c.id).length}</span></span></span><span className="-mb-3 -mr-1 mt-1 flex justify-end -space-x-9">{c.show.slice(0, 2).map((x) => <Pic key={x} slug={x} className="w-[66%] max-w-[190px] transition-transform duration-500 ease-out-soft group-hover:-translate-y-1" />)}</span></Link></li>)}</ul><section className="wrap py-20"><h2 className="title-lg mb-8">Everything</h2><Listing slugs={slugs} by={["cat", "maker"]} /></section></>;
  return <><PageHead title={<>“{q}”</>} crumbs={null} /><div className="wrap pb-24 pt-6">{(s.probs.length > 0 || s.gens.length > 0 || s.tests.length > 0) && <p className="mb-8 flex flex-wrap items-center gap-2"><span className="mr-1 text-muted">Go to</span>{s.probs.map((p) => <Link key={p.id} href={`/problem/${p.id}`} className="chip">{p.name}</Link>)}{s.gens.map((g) => <Link key={g.id} href={`/generic/${g.id}`} className="chip">{g.name}</Link>)}{s.tests.map((t) => <Link key={t.id} href={`/lab-tests?add=${t.id}`} className="chip">{t.name} test</Link>)}</p>}
    <Listing key={q} slugs={slugs} by={["cat", "maker"]} empty={<Empty title="We could not find that" text="Check the spelling, or send us the name or a photo. If it is sold in Bangladesh, we will look for it." slug="napa-500"><Link href="/prescription" className="btn capsule">Ask for this medicine</Link><Link href="/generic" className="btn btn-line">Medicines A to Z</Link></Empty>} />
    {!slugs.length && <><h2 className="title-md mb-4 mt-14">Or start with the problem</h2><p className="flex flex-wrap gap-2">{problems.slice(0, 12).map((p) => <Link key={p.id} href={`/problem/${p.id}`} className="chip">{p.name} <span lang="bn" className="text-muted">{p.bn}</span></Link>)}</p></>}</div></>;
}
