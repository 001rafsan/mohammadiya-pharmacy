"use client";
import { useEffect, useState } from "react";
import { UntilMidnight } from "@/components/ui/bits";
import { Grid } from "@/components/ui/Card";
import { today } from "@/lib/format";
import { off, products, todays } from "@/lib/products";
import { Listing } from "./Listing";
const all = products.filter((p) => off(p) >= 11).map((p) => p.slug);
export function Deals() { const [d, set] = useState("2026-01-01"); useEffect(() => set(today()), []); return <><section><h2 className="title-lg mb-8">Today <i className="say">only,</i> <span className="text-blue"><UntilMidnight /></span> left</h2><Grid key={d} list={todays(d).slice(0, 8)} /></section><section><h2 className="title-lg mb-8">More than 10% off</h2><Listing slugs={all} by={["cat", "maker"]} /></section></>; }
