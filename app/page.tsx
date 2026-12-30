import { Body } from "@/components/home/Body";
import { Brands } from "@/components/home/Brands";
import { Compare } from "@/components/home/Compare";
import { CouponRow } from "@/components/home/Coupons";
import { Fan } from "@/components/home/Fan";
import { Hero } from "@/components/home/Hero";
import { Offers } from "@/components/home/Offers";
import { Paper } from "@/components/home/Paper";
import { Picks } from "@/components/home/Picks";
import { Running } from "@/components/home/Running";
import { Services } from "@/components/home/Services";
import { Shelf } from "@/components/home/Shelf";
export default function Home() { return <><Hero /><CouponRow /><Shelf /><Body /><Running /><Picks /><Fan /><Paper /><Offers /><Compare /><Services /><Brands /></>; }
