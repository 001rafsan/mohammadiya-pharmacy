import type { Metadata } from "next";
import Link from "next/link";
import { Banner } from "@/components/ui/bits";
import { generics } from "@/lib/generics";
import { products } from "@/lib/products";
export const metadata: Metadata = { title: "Medicines A to Z", description: "Every medicine by its real name, with all the brands that hold it." };
export default function Page() {
  const all = Object.entries(generics).map(([id, g]) => ({ id, g, brands: products.filter((p) => p.gen === id).map((p) => p.name) })).sort((a, b) => a.g.name.localeCompare(b.g.name)), letters = [...new Set(all.map((x) => x.g.name[0].toUpperCase()))];
  return <><Banner organ="gut" title={<>Medicines <i className="say">A to Z</i></>} text="Look a medicine up by its real name. Behind each one are the brands that hold it." /><div className="wrap pb-24 pt-8"><nav aria-label="Letters" className="flex flex-wrap gap-2">{letters.map((l) => <a key={l} href={`#${l}`} className="chip !min-w-11 justify-center px-0!">{l}</a>)}</nav>
    <div className="mt-8">{letters.map((l) => <section key={l} id={l} className="grid gap-x-10 border-t border-[#c2ccd9] py-7 sm:grid-cols-[110px_1fr]"><h2 className="text-[56px] leading-[.9]! text-blue sm:text-[72px]">{l}</h2><ul className="grid gap-x-12 md:grid-cols-2">{all.filter((x) => x.g.name[0].toUpperCase() === l).map((x) => <li key={x.id}><Link href={`/generic/${x.id}`} className="group block py-3"><span className="text-[19px] font-medium underline-offset-4 group-hover:underline">{x.g.name}</span>{x.g.rx && <span className="tag ml-2 !bg-mist align-middle">Prescription</span>}<span className="mt-0.5 block text-muted">{x.g.plain}</span><span className="mt-0.5 block text-[15.5px]">{x.brands.join(", ")}</span></Link></li>)}</ul></section>)}</div></div></>;
}
