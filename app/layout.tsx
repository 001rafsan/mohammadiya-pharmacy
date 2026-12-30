import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/lib/site";
import { Shell } from "@/components/site/Shell";
import { Footer } from "@/components/site/Footer";

export const metadata: Metadata = {
  metadataBase: new URL(site.url), title: { default: `${site.name}: ${site.tagline}`, template: `%s | ${site.name}` },
  description: "Order medicine and health products, send a prescription, book a lab test at home or talk to a doctor. Delivery in Dhaka in 2 to 4 hours and all over Bangladesh.",
  robots: site.demo ? { index: false, follow: false } : undefined, openGraph: { type: "website", siteName: site.name },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#ffffff" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><Shell>{children}</Shell><Footer /></body></html>;
}
