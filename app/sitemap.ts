import type { MetadataRoute } from "next";
import { cats, problems } from "@/lib/cats";
import { slugOf } from "@/lib/format";
import { generics } from "@/lib/generics";
import { makers, products } from "@/lib/products";
import { site } from "@/lib/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap { return ["", "/shop", "/generic", "/brands", "/lab-tests", "/doctors", "/offers", "/prescription", "/plus", "/help", "/policies", "/credits", ...cats.map((c) => `/shop/${c.id}`), ...problems.map((p) => `/problem/${p.id}`), ...Object.keys(generics).map((g) => `/generic/${g}`), ...makers.map((m) => `/brand/${slugOf(m)}`), ...products.map((p) => `/p/${p.slug}`)].map((u) => ({ url: site.url + u })); }
