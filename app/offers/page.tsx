import type { Metadata } from "next";
import Link from "next/link";
import { Coupons } from "@/components/home/Coupons";
import { Deals } from "@/components/shop/Deals";
import { Banner, Pic } from "@/components/ui/bits";
export const metadata: Metadata = { title: "Offers and codes", description: "Codes for medicine and skin care, and a new set of offers every day." };
export default function Page() { return <><Banner title={<>Offers and <i className="say">codes</i></>} text="One code for each order. You type it at checkout." side={<div aria-hidden className="relative -mx-4 -mb-8 h-[180px] sm:h-[280px] lg:-mb-12 lg:h-auto"><Pic slug="cerave-cream" first className="absolute bottom-0 left-0 w-[46%]" /><Pic slug="revital-h-women" first className="absolute bottom-0 right-0 w-[46%]" /><Pic slug="napa-extra" first className="absolute -bottom-5 left-[17%] w-[66%]" /></div>} /><div className="wrap grid gap-16 pb-24 pt-10 lg:gap-20 [&>*]:min-w-0"><div><Coupons wide /><p className="mt-5 text-[16px] text-muted">There are no offers on infant formula and feeders, by law. Buying medicine every month? <Link href="/plus" className="link">Mohammadiya Plus</Link> may save you more.</p></div><Deals /></div></>; }
