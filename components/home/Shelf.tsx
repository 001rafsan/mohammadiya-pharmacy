"use client";
import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { Add } from "@/components/ui/Card";
import { Off, Pic, Price } from "@/components/ui/bits";
import { cx } from "@/lib/format";
import { product, type Product } from "@/lib/products";
import { qtyOf, useStore } from "@/lib/store";

const meds = "napa-extra seclo-20 monas-10 napa-syrup orsaline-n fexo-120 sergel-20 viodin-solution".split(" ").map((s) => product(s)!);
const Title = ({ children }: { children: ReactNode }) => <h2 className="title-md text-center text-[28px]! lg:text-[36px]!">{children}</h2>;

/** The picture stands on plain white; the name and the price are on a plate below it. */
function Plain({ p }: { p: Product }) {
  const ref = useRef<HTMLElement>(null), n = useStore((s) => qtyOf(s, p.slug));
  return (
    <article ref={ref} className="group relative mx-auto flex h-full max-w-[204px] flex-col md:max-w-none">
      <div className="relative">
        {p.rx && <span className="absolute left-0 top-0 z-[1] rounded-full bg-mist px-2.5 py-1.5 text-[13px] font-medium leading-none"><span aria-hidden>Rx</span><span className="sr-only">Prescription needed</span></span>}
        <Pic slug={p.slug} className="mx-auto aspect-[16/15] w-full max-w-[164px] object-cover lg:max-w-[250px] object-bottom transition-transform duration-700 ease-out-soft group-hover:-translate-y-1.5" />
        {/* With a mouse the plus waits until the product is pointed at; on a touch screen it is always there. */}
        <div className={cx("absolute bottom-0 right-0 z-[2] lg:right-2 transition-opacity duration-300", !n && "[@media(hover:hover)]:opacity-0 group-hover:opacity-100! group-focus-within:opacity-100!")}><Add p={p} round host={() => ref.current} /></div>
      </div>
      <div className="mt-2 flex flex-1 flex-col rounded-[16px] bg-mist px-3 pb-2.5 pt-2.5 lg:mt-3 lg:rounded-[22px] lg:px-5 lg:pb-4 lg:pt-4 transition-colors duration-300 group-hover:bg-wash">
        <h3 className="text-[16px] leading-[1.2] tracking-[-.02em] lg:text-[20px]"><Link href={`/p/${p.slug}`} className="after:absolute after:inset-0 after:z-[1] after:rounded-[16px]">{p.name}</Link></h3>
        <p className="mt-0.5 text-[13.5px] leading-snug lg:mt-1 lg:text-[15px] text-muted">{p.sub}</p>
        <p className="mt-auto flex flex-wrap items-baseline justify-between gap-x-1.5 pt-2 lg:pt-3.5 [&_s]:text-[13.5px] lg:[&_s]:text-[15px] [&_.num]:gap-x-1.5 [&_.num>span]:text-[16px] lg:[&_.num>span]:text-[20px]"><Price now={p.price} was={p.milk ? undefined : p.mrp} /><Off p={p} className="text-[13px]! lg:text-[14.5px]!" /></p></div>
    </article>
  );
}

/** Everyday medicines, right under the offer codes. */
export function Shelf() {
  return (
    <div className="wrap overflow-x-clip pt-12 lg:pt-16">
      <section aria-label="Medicines"><Title>Everyday <i className="say">medicines</i></Title>
        <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-7 md:grid-cols-4 lg:mt-6 lg:gap-x-5 lg:gap-y-10">{meds.map((p) => <li key={p.slug} className="min-w-0"><Plain p={p} /></li>)}</ul>
        <p className="mt-8 text-center lg:mt-10"><Link href="/shop/medicine" className="btn btn-line btn-sm px-7!">View all medicines</Link></p>
      </section>
    </div>
  );
}
