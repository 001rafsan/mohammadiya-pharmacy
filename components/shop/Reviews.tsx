"use client";
import { useState } from "react";
import { Star } from "lucide-react";
import { Dialog } from "@/components/ui/Dialog";
import { Field } from "@/components/ui/bits";
import { cx, dayLong, iso, plural } from "@/lib/format";
import { say, set, useStore } from "@/lib/store";

const Stars = ({ n }: { n: number }) => <span className="inline-flex" role="img" aria-label={`${n} of 5 stars`}>{[1, 2, 3, 4, 5].map((i) => <Star key={i} size={20} fill={i <= n ? "currentColor" : "none"} stroke={i <= n ? "currentColor" : "#7f8da0"} strokeWidth={1.6} />)}</span>;
/** Starts empty on purpose: no made-up reviews. */
export function Reviews({ slug, name }: { slug: string; name: string }) {
  const all = useStore((s) => s.reviews), user = useStore((s) => s.user), list = all[slug] ?? [], [open, setOpen] = useState(false), [stars, setStars] = useState(0), [text, setText] = useState(""), [bad, setBad] = useState<{ stars?: string; text?: string }>({}), avg = list.reduce((s, r) => s + r.stars, 0) / (list.length || 1);
  const send = (e: React.FormEvent) => { e.preventDefault(); const b = { stars: stars ? undefined : "Choose the stars", text: text.trim().length > 9 ? undefined : "Write a few words, at least 10 letters" }; setBad(b); if (b.stars || b.text) return; set({ reviews: { ...all, [slug]: [{ name: user!.name, stars, text: text.trim(), at: Date.now() }, ...list] } }); setOpen(false); setStars(0); setText(""); say("Thank you for your review"); };
  return <section aria-labelledby="rev"><div className="flex flex-wrap items-center justify-between gap-4"><h2 id="rev" className="title-lg">Reviews</h2><button type="button" className="btn btn-line btn-sm" onClick={() => (user ? setOpen(true) : set({ login: true }))}>{user ? "Write a review" : "Sign in to write a review"}</button></div>
    {list.length ? <><p className="num mt-4 flex items-center gap-3 text-[17px]"><Stars n={Math.round(avg)} />{avg.toFixed(1)} from {plural(list.length, "review")}</p><ul className="mt-5 grid gap-3 md:grid-cols-2">{list.map((r) => <li key={r.at} className="panel p-5"><p className="flex items-center justify-between gap-3"><b>{r.name}</b><Stars n={r.stars} /></p><p className="mt-2">{r.text}</p><p className="mt-2 text-[15px] text-muted">{dayLong(iso(new Date(r.at)))}</p></li>)}</ul></> : <p className="mt-3 text-[17px] text-muted">No one has written about {name} yet.</p>}
    <Dialog open={open} onClose={() => setOpen(false)} title={name}><form onSubmit={send} noValidate className="grid gap-5"><fieldset><legend className="font-medium">How was it?</legend><div className="mt-1 flex">{[1, 2, 3, 4, 5].map((i) => <button key={i} type="button" aria-pressed={stars === i} aria-label={plural(i, "star")} onClick={() => { setStars(i); setBad({ ...bad, stars: undefined }); }} className="grid size-12 place-items-center"><Star size={32} fill={i <= stars ? "currentColor" : "none"} strokeWidth={1.6} className={cx("transition-transform", i === stars && "scale-110")} /></button>)}</div>{bad.stars && <p role="alert" className="text-[15px] font-medium text-sale">{bad.stars}</p>}</fieldset><Field label="Your review" bad={bad.text} hint="Do not write about your illness here. Others can read it."><textarea className="field min-h-32 py-3" value={text} aria-invalid={!!bad.text} onChange={(e) => { setText(e.target.value); if (bad.text) setBad({ ...bad, text: undefined }); }} /></Field><button className="btn capsule w-full justify-start">Post review</button></form></Dialog></section>;
}
export function Seen({ now }: { now: string }) { const seen = useStore((s) => s.seen).filter((s) => s !== now); return seen.length > 2 ? <SeenRail slugs={seen} /> : null; }
import { Rail } from "@/components/ui/Card";
import { product } from "@/lib/products";
const SeenRail = ({ slugs }: { slugs: string[] }) => <section><h2 className="title-lg mb-8">You looked at these</h2><Rail list={slugs.map((s) => product(s)!).filter(Boolean)} label="Products you looked at" /></section>;
