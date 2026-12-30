import type { Metadata } from "next";
import { Suspense } from "react";
import { Found } from "@/components/shop/Found";
export const metadata: Metadata = { title: "Shop", description: "Medicine, devices, baby care, skin care and more, on sixteen shelves." };
export default function Page() { return <Suspense fallback={<div className="min-h-screen" />}><Found /></Suspense>; }
