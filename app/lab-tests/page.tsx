import type { Metadata } from "next";
import { Suspense } from "react";
import { Lab } from "@/components/order/Lab";
export const metadata: Metadata = { title: "Lab tests at home", description: "CBC, dengue, sugar, thyroid and full body check-ups. We collect the sample at home." };
export default function Page() { return <Suspense fallback={<div className="min-h-[70svh]" />}><Lab /></Suspense>; }
