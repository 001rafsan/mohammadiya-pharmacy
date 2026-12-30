import type { Metadata } from "next";
import { Banner } from "@/components/ui/bits";
import { credits } from "@/lib/credits";
import { photos, source } from "@/lib/photos";
import { product } from "@/lib/products";
export const metadata: Metadata = { title: "Credits", description: "Work by other people that helps this site, and its licences." };
const shots = Object.keys(photos).map((slug) => ({ slug, ...source(slug)! })).filter((x) => x.href);
export default function Page() {
  return <><Banner title={<>With <i className="say">thanks</i></>} text="Work by other people that is used on this site. The page design, the texts and the product drawings are our own." organ="brain" />
    <ul className="wrap grid pb-24 pt-10">{credits.map((c) => <li key={c.what} className="grid gap-x-10 gap-y-1.5 border-b border-line py-6 md:grid-cols-[1fr_1.4fr_auto]"><h2 className="text-[21px] tracking-[-.02em]">{c.what}</h2><div><a href={c.href} className="link inline-flex min-h-11 items-center font-medium md:-mt-2">{c.who}</a><p className="text-muted">{c.note}</p></div><a href={c.law} className="link inline-flex min-h-11 items-center md:-mt-2">{c.licence}</a></li>)}</ul>
    <section className="wrap pb-24"><h2 className="title-md">The real product photos</h2><p className="mt-3 max-w-[70ch] text-muted">These photos were taken by people who share them on open sites. We removed the background, straightened them and made them a little brighter. The changed photos have the same licence, <a href="https://creativecommons.org/licenses/by-sa/3.0/" className="link">CC BY-SA 3.0</a>. The brands belong to their owners, who have no part in this shop.</p>
      <ul className="mt-6 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">{shots.map(({ slug, who, href }) => <li key={slug} className="border-b border-line py-3"><span className="font-medium">{product(slug)?.name}</span><br /><a href={href} className="link inline-flex min-h-11 items-center">{who} contributors</a></li>)}</ul></section></>;
}
