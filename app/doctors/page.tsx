import type { Metadata } from "next";
import { Suspense } from "react";
import { Doctors } from "@/components/order/Doctors";
export const metadata: Metadata = { title: "Talk to a doctor", description: "A general doctor by phone from ৳49, or a specialist at a time you choose." };
export default function Page() { return <Suspense fallback={<div className="min-h-[70svh]" />}><Doctors /></Suspense>; }
