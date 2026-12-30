import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Listing } from "@/components/shop/Listing";
import { Banner, Crumbs, Pic } from "@/components/ui/bits";
import { cat } from "@/lib/cats";
import { plural, slugOf } from "@/lib/format";
import { makers, products } from "@/lib/products";
type P = { params: Promise<{ id: string }> };
const of = (id: string) => makers.find((m) => slugOf(m) === id);
export const dynamicParams = false;
export const generateStaticParams = () => makers.map((m) => ({ id: slugOf(m) }));
export const generateMetadata = async ({ params }: P): Promise<Metadata> => ({ title: of((await params).id), description: `All products by ${of((await params).id)}.` });
export default async function Page({ params }: P) {
  const m = of((await params).id); if (!m) notFound(); const l = products.filter((p) => p.maker === m), on = [...new Set(l.map((p) => cat(p.cat)!.name.toLowerCase()))];
  return <><Banner title={m} side={<div aria-hidden className="relative -mx-4 -mb-8 h-[180px] sm:h-[260px] lg:-mb-12 lg:h-auto">{l.slice(0, 3).map((p, i) => <Pic key={p.slug} slug={p.slug} first className={["absolute -bottom-3 left-[18%] z-[1] w-[60%]", "absolute bottom-0 left-0 w-[42%]", "absolute bottom-0 right-0 w-[42%]"][i]} />)}</div>} crumbs={<Crumbs list={[["Brands", "/brands"], [m]]} />} text={`${plural(l.length, "product")} in ${on.length > 1 ? on.slice(0, -1).join(", ") + " and " + on.at(-1) : on[0]}.`} /><div className="wrap pb-24 pt-10"><Listing slugs={l.map((p) => p.slug)} by={["cat", "sec"]} /></div></>;
}
