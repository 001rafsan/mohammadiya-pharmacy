import { notFound } from "next/navigation";
import { GlassStudio } from "@/components/three/GlassStudio";
/** Only while developing: scripts/glass.mjs photographs the organs here. */
export default function Page() { if (process.env.NODE_ENV === "production") notFound(); return <GlassStudio />; }
