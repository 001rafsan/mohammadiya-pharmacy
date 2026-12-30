import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Brands, Leaflet, Safety } from "@/components/shop/Medicine";
import { Banner, Crumbs } from "@/components/ui/bits";
import { organOf } from "@/lib/body";
import { problem } from "@/lib/cats";
import { generics } from "@/lib/generics";
type P = { params: Promise<{ id: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(generics).map((id) => ({ id }));
export const generateMetadata = async ({ params }: P): Promise<Metadata> => { const g = generics[(await params).id]; return { title: g?.name, description: `${g?.plain} Brands, prices and how to take it, in English and Bangla.` }; };
export default async function Page({ params }: P) {
  const { id } = await params, g = generics[id]; if (!g) notFound();
  return <><Banner organ={g.probs.map(organOf).find(Boolean)} crumbs={<Crumbs list={[["Medicines A to Z", "/generic"], [g.name]]} />} title={g.name} text={g.plain}><p className="mt-6 flex flex-wrap items-center gap-2"><span className="tag min-h-11! bg-ink! px-4! text-[15px]! text-white">{g.rx ? "Needs a prescription" : "No prescription needed"}</span>{g.probs.map((p) => <Link key={p} href={`/problem/${p}`} className="chip border-transparent! bg-white/70! hover:bg-white!">{problem(p)!.name}</Link>)}</p></Banner>
    <div className="wrap grid gap-16 py-14 lg:gap-20 lg:py-20"><Brands gen={id} /><Leaflet gen={id} /><Safety gen={id} /></div></>;
}
