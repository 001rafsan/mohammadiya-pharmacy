import { notFound } from "next/navigation";
import { Studio } from "@/components/three/Studio";
import { product, products } from "@/lib/products";
/** Only while developing: scripts/pictures.mjs photographs the packs here. */
export default function Pictures() {
  if (process.env.NODE_ENV === "production") notFound();
  return <Studio all={products.map((p) => p.slug)} first={product("napa-500")!.slug} />;
}
