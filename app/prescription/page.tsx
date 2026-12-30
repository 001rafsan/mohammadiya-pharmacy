import type { Metadata } from "next";
import { Suspense } from "react";
import { Prescription } from "@/components/order/Prescription";
export const metadata: Metadata = { title: "Send your prescription", description: "Send a photo of your prescription, or type it. A pharmacist reads it and calls you with the price." };
export default function Page() { return <Suspense fallback={<div className="min-h-[70svh]" />}><Prescription /></Suspense>; }
