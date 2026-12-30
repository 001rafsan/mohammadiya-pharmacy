import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Listing } from "@/components/shop/Listing";
import { Banner, Crumbs, Pic } from "@/components/ui/bits";
import { cat, cats, problems } from "@/lib/cats";
import { inCat } from "@/lib/products";
type P = { params: Promise<{ cat: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => cats.map((c) => ({ cat: c.id }));
export const generateMetadata = async ({ params }: P): Promise<Metadata> => { const c = cat((await params).cat); return { title: c?.name, description: c?.text }; };
export default async function Page({ params }: P) {
  const c = cat((await params).cat); if (!c) notFound(); const list = inCat(c.id), probs = problems.filter((p) => list.filter((x) => x.probs.includes(p.id)).length > 2).slice(0, 9);
  return <><Banner crumbs={<Crumbs list={[["Shop", "/shop"], [c.name]]} />} title={c.name} text={<><span lang="bn">{c.bn}</span>. {c.text}</>}
    side={<div aria-hidden className="relative -mx-4 -mb-8 h-[170px] sm:h-[280px] lg:-mb-12 lg:h-auto">{[c.show[1] ?? c.show[0], c.show[2] ?? c.show[0], c.show[0]].map((s, i) => <Pic key={i} slug={s} first className={["absolute -bottom-1 left-[6%] w-[37%] sm:left-0 sm:w-[45%] lg:bottom-3", "absolute -bottom-1 right-[6%] w-[37%] sm:right-0 sm:w-[45%] lg:bottom-3", "absolute -bottom-4 left-[24%] w-[52%] sm:left-[19%] sm:w-[62%] lg:-bottom-6 lg:left-[16%] lg:w-[68%]"][i]} />)}</div>}>
    {probs.length > 1 && <p className="noscroll -mx-[18px] mt-6 flex items-center gap-2 px-[18px] max-sm:overflow-x-auto sm:flex-wrap">{probs.map((p) => <Link key={p.id} href={`/problem/${p.id}`} className="chip border-transparent! bg-white/70! hover:bg-white!">{p.name}</Link>)}</p>}</Banner>
    <div className="wrap pb-24 pt-8 lg:pt-10"><Listing slugs={list.map((p) => p.slug)} /></div></>;
}
