import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Listing } from "@/components/shop/Listing";
import { Banner, Crumbs } from "@/components/ui/bits";
import { problem, problems } from "@/lib/cats";
import { help } from "@/lib/advice";
import { organOf } from "@/lib/body";
import { generics } from "@/lib/generics";
import { lab } from "@/lib/labs";
import { products } from "@/lib/products";
type P = { params: Promise<{ id: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => problems.map((p) => ({ id: p.id }));
export const generateMetadata = async ({ params }: P): Promise<Metadata> => { const p = problem((await params).id); return { title: `${p?.name}, ${p?.bn}`, description: `What helps with ${p?.name.toLowerCase()}, and when to see a doctor.` }; };
export default async function Page({ params }: P) {
  const p = problem((await params).id); if (!p) notFound(); const list = products.filter((x) => x.probs.includes(p.id)).sort((a, b) => +a.rx - +b.rx), h = help[p.id], gens = Object.entries(generics).filter(([, g]) => g.probs.includes(p.id));
  const organ = organOf(p.id);
  return <><Banner organ={organ} crumbs={<Crumbs list={[["Home", "/"], [p.name]]} />} title={<>{p.name} <span lang="bn" className="block pt-1 text-[.42em] font-normal leading-normal! tracking-normal text-ink/75">{p.bn}</span></>} text={h.do}>{h.test && <p className="mt-6 flex flex-wrap gap-2">{h.test.map((t) => <Link key={t} href={`/lab-tests?add=${t}`} className="btn btn-white btn-sm">{lab(t)!.name} test at home</Link>)}</p>}</Banner>
    <div className="wrap pb-24 pt-8 lg:pt-10"><section aria-labelledby="go" className="mb-10 grid gap-x-12 gap-y-5 rounded-[24px] border border-line p-5 sm:p-7 lg:grid-cols-[auto_1fr_auto] lg:items-center"><h2 id="go" className="title-md lg:max-w-[9ch]">See a doctor if</h2><ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2">{h.go.map((x) => <li key={x} className="flex gap-3"><span aria-hidden className="mt-[.55em] size-2 shrink-0 rounded-full bg-sale" />{x}</li>)}</ul><Link href="/doctors" className="btn capsule self-center justify-self-start">Talk to a doctor</Link></section>
      {gens.length > 1 && <p className="mb-8 flex flex-wrap items-center gap-2"><span className="mr-1 text-muted">Medicine</span>{gens.slice(0, 8).map(([id, g]) => <Link key={id} href={`/generic/${id}`} className="chip">{g.name}</Link>)}</p>}<Listing slugs={list.map((x) => x.slug)} by={["cat", "maker"]} /></div></>;
}
