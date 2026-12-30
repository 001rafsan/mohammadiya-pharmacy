import type { Metadata } from "next";
import Link from "next/link";
import { Banner, Pic } from "@/components/ui/bits";
import { slugOf } from "@/lib/format";
import { makers, products } from "@/lib/products";
export const metadata: Metadata = { title: "Brands and makers", description: "All medicine makers and brands on our shelves." };
export default function Page() {
  const m = makers.map((n) => ({ n, l: products.filter((p) => p.maker === n) })), big = [...m].sort((a, b) => b.l.length - a.l.length).slice(0, 6);
  return <><Banner organ="pancreas" title={<>Brands and <i className="say">makers</i></>} text={`${makers.length} makers, from Bangladeshi medicine companies to skin care brands.`} /><div className="wrap pb-24 pt-10"><ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{big.map(({ n, l }, i) => <li key={n}><Link href={`/brand/${slugOf(n)}`} className={`group flex h-full items-end justify-between gap-2 overflow-hidden rounded-[24px] p-5 ${i === 0 ? "sky-deep text-white [&_.text-muted]:text-white/90" : "tile"}`}><span className="pb-1"><span className="block text-[24px] font-medium leading-tight tracking-[-.03em]">{n}</span><span className="num text-muted">{l.length} products</span></span><span className="flex -mb-3 -mr-3 -space-x-12">{l.slice(0, 2).map((p) => <Pic key={p.slug} slug={p.slug} className="w-32 transition-transform duration-500 ease-out-soft group-hover:-translate-y-1.5" />)}</span></Link></li>)}</ul>
    <h2 className="title-lg mb-5 mt-16">Everyone</h2><ul className="columns-2 gap-x-10 md:columns-3 lg:columns-4">{m.map(({ n, l }) => <li key={n} className="break-inside-avoid border-b border-line"><Link href={`/brand/${slugOf(n)}`} className="group flex min-h-12 items-center justify-between gap-3 py-1.5"><span className="font-medium leading-tight underline-offset-4 group-hover:underline">{n}</span><span className="num text-[15px] text-muted">{l.length}</span></Link></li>)}</ul></div></>;
}
