import { site } from "@/lib/site";
/** A two-part capsule and the name. */
export const Mark = ({ className = "h-[1.02em]" }: { className?: string }) => <svg viewBox="0 0 40 40" aria-hidden className={`aspect-square ${className}`}><g transform="rotate(-45 20 20)"><path d="M20 8.5h8.5a11.5 11.5 0 0 1 0 23H20z" fill="currentColor" /><path d="M20 8.5h-8.5a11.5 11.5 0 0 0 0 23H20z" fill="var(--color-leaf)" /><path d="M10.5 13.6h7" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" opacity=".85" /></g></svg>;
export const Logo = ({ className = "text-[25px]" }: { className?: string }) => <span role="img" aria-label={site.name} className={`inline-flex items-center gap-[.3em] font-semibold leading-none tracking-[-.045em] ${className}`}><Mark /><span aria-hidden>{site.name}</span></span>;
