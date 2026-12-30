import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Buy } from "@/components/shop/Buy";
import { Brands, Leaflet, Safety } from "@/components/shop/Medicine";
import { Reviews, Seen } from "@/components/shop/Reviews";
import { Rail } from "@/components/ui/Card";
import { Crumbs } from "@/components/ui/bits";
import { cat, problem } from "@/lib/cats";
import { generic, inCat, off, packOf, pic, product, products } from "@/lib/products";
import { site } from "@/lib/site";
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));
export const generateMetadata = async ({ params }: P): Promise<Metadata> => { const p = product((await params).slug)!; return { title: `${p.name}, ${p.sub}`, description: `${p.plain} ৳${p.price} at ${site.name}. ${packOf(p)}, by ${p.maker}.`, openGraph: { images: [`/packs/${p.slug}.webp`] } }; };
export default async function Page({ params }: P) {
  const p = product((await params).slug); if (!p) notFound(); const c = cat(p.cat)!, g = generic(p);
  // Goes well together: same problem first, then same shelf. Never another brand of the same medicine, and never baby milk.
  const near = products.filter((x) => x.slug !== p.slug && !x.milk && !x.rx && (!p.gen || x.gen !== p.gen)).map((x) => ({ x, s: x.probs.filter((k) => p.probs.includes(k)).length * 3 + (x.cat === p.cat ? 2 : 0) + (x.sec === p.sec ? 2 : 0) })).filter((x) => x.s > 1).sort((a, b) => b.s - a.s).map((x) => x.x).filter((x, i, l) => !x.gen || l.findIndex((y) => y.gen === x.gen) === i).slice(0, 10);
  const ld = { "@context": "https://schema.org", "@type": "Product", name: p.name, description: p.plain, image: new URL(pic(p.slug), site.url).href, brand: { "@type": "Brand", name: p.maker }, offers: { "@type": "Offer", priceCurrency: "BDT", price: p.price, availability: "https://schema.org/InStock", url: `${site.url}/p/${p.slug}` } };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} /><div className="wrap pb-16 pt-5"><Crumbs list={[[c.name, `/shop/${c.id}`], [p.name]]} /><Buy slug={p.slug} /></div>
    <div className="wrap grid gap-16 overflow-x-clip pb-24 pt-4 lg:gap-24 [&>*]:min-w-0">
      {p.gen && <Brands gen={p.gen} now={p.slug} />}{p.gen && <Leaflet gen={p.gen} />}{p.gen && <Safety gen={p.gen} />}
      {!g && <section className="grid gap-x-14 gap-y-8 md:grid-cols-2"><div><h2 className="title-lg">Details</h2><dl className="mt-5 text-[17px]">{[["Pack", p.sub], ["Brand", p.maker], ["Shelf", `${c.name}, ${p.sec}`], ...(off(p) ? [["Printed price", `৳${p.mrp.toLocaleString("en-IN")}`]] : [])].map(([k, v]) => <div key={k} className="grid grid-cols-[130px_1fr] border-t border-line py-3"><dt className="text-muted">{k}</dt><dd className="font-medium">{v}</dd></div>)}</dl></div><div className="self-start rounded-[26px] bg-mist p-6 sm:p-7"><h2 className="title-md">When it arrives</h2><ul className="mt-3 grid gap-2.5 text-[16.5px]"><li>Check the seal and the date before the rider leaves.</li><li>Wrong, broken or out of date? Give it back at the door, or within 3 days if it is not opened.</li>{(c.id === "women" || c.id === "wellness") && <li>It comes in a plain packet. The bill says only “health products”.</li>}</ul>{p.probs.length > 0 && <p className="mt-5 flex flex-wrap gap-2">{p.probs.map((x) => <Link key={x} href={`/problem/${x}`} className="chip">{problem(x)!.name}</Link>)}</p>}</div></section>}
      {near.length > 2 && !p.milk && <section><h2 className="title-lg mb-8">{p.probs.length ? `Also for ${problem(p.probs[0])!.name.toLowerCase()}` : `More from ${c.name.toLowerCase()}`}</h2><Rail list={near} label="Related products" /></section>}
      <Reviews slug={p.slug} name={p.name} /><Seen now={p.slug} />
    </div></>;
}
