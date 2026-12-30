import type { Metadata } from "next";
import { Suspense } from "react";
import { Orders } from "@/components/order/Orders";
export const metadata: Metadata = { title: "Your orders" };
export default function Page() { return <Suspense fallback={<div className="min-h-[70svh]" />}><Orders /></Suspense>; }
