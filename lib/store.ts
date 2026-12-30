"use client";
import { useSyncExternalStore } from "react";
import { codes, site, speeds, type SpeedId } from "./site";
import { product, type Product } from "./products";
import { r2 } from "./format";
import type { Dose } from "./dose";

/** Everything the visitor does is kept in this browser. Swap save() for API calls when the backend exists. */
export type Line = { slug: string; box?: boolean; qty: number };
export type Paper = { id: string; name: string; at: number; kind: "prescription" | "report"; thumb?: string; note?: string };
export type Address = { name: string; phone: string; area: string; street: string };
export type OrderLine = { label: string; sub?: string; amount: number; slug?: string; box?: boolean; qty?: number };
export type Order = { id: string; at: number; kind: "shop" | "prescription" | "lab" | "doctor" | "plus"; title: string; lines: OrderLine[]; off: number; fee: number; total: number; pay: string; to?: Address; speed?: SpeedId; when?: string; paper?: string; points: number; /** Points spent on this order */ used?: number; code?: string; cancelled?: boolean };
export type Course = { id: string; slug?: string; name: string; dose: Dose; have: number; from: string };
type State = {
  user: { name: string; phone: string } | null; area: string; cart: Line[]; papers: Paper[]; paper: string | null; orders: Order[]; saved: string[]; seen: string[]; plus: number; courses: Course[]; addresses: Address[]; /** "2026-12-28|course|0" for every dose ticked off */ taken: string[]; dose: Dose; /** The visitor set the dose on the home page, so keep it on the next medicine. */ mine: boolean; days: number; /** How fast, chosen on the home page. Checkout starts from it. */ speed: SpeedId | null; reviews: Record<string, { name: string; stars: number; text: string; at: number }[]>;
  drawer: boolean; login: boolean; note: { id: number; text: string } | null; ready: boolean;
};
const KEY = "uposhom-1", start: State = { user: null, area: "Dhanmondi", cart: [], papers: [], paper: null, orders: [], saved: [], seen: [], plus: 0, courses: [], addresses: [], taken: [], dose: [1, 0, 1], mine: false, days: 7, speed: null, reviews: {}, drawer: false, login: false, note: null, ready: false };
let state = start;
const subs = new Set<() => void>();
const save = () => { const { drawer: _d, login: _l, note: _n, ready: _r, ...keep } = state; try { localStorage.setItem(KEY, JSON.stringify(keep)); } catch { /* storage is full or blocked: go on in memory */ } };
export const set = (p: Partial<State> | ((s: State) => Partial<State>)) => { state = { ...state, ...(typeof p === "function" ? p(state) : p) }; if (state.ready) save(); subs.forEach((f) => f()); };
export const get = () => state;
export const load = () => { if (state.ready) return; let s: Partial<State> = {}; try { s = JSON.parse(localStorage.getItem(KEY) ?? "{}"); } catch { /* damaged: start fresh */ } state = { ...start, ...s, ready: true }; state.cart = state.cart.filter((l) => product(l.slug)); subs.forEach((f) => f()); };
export const useStore = <T,>(f: (s: State) => T): T => useSyncExternalStore((cb) => { subs.add(cb); return () => subs.delete(cb); }, () => f(state), () => f(start));

let n = 0;
export const say = (text: string) => { const id = ++n; set({ note: { id, text } }); setTimeout(() => { if (state.note?.id === id) set({ note: null }); }, 3000); };
export const toggleSaved = (k: string) => { const on = state.saved.includes(k); set({ saved: on ? state.saved.filter((x) => x !== k) : [k, ...state.saved] }); say(on ? "Removed from saved" : "Saved to your account"); };
export const makeId = () => "U" + Array.from(crypto.getRandomValues(new Uint8Array(6)), (b) => "23456789ABCDEFGHJKLMNPQRSTUVWXYZ"[b % 32]).join("");

/* ---- cart ---- */
export const same = (l: Line, slug: string, box?: boolean) => l.slug === slug && !!l.box === !!box;
export const MAX = 20;
export const put = (slug: string, qty: number, box?: boolean) => set((s) => { const has = s.cart.some((l) => same(l, slug, box)), q = Math.min(MAX, qty); return { cart: q <= 0 ? s.cart.filter((l) => !same(l, slug, box)) : has ? s.cart.map((l) => (same(l, slug, box) ? { ...l, qty: q } : l)) : [...s.cart, { slug, box, qty: q }] }; });
export const qtyOf = (s: { cart: Line[] }, slug: string, box?: boolean) => s.cart.find((l) => same(l, slug, box))?.qty ?? 0;
/** A whole box is 3% cheaper than the same number of strips. */
export const unitPrice = (p: Product, box?: boolean) => (box && p.box ? r2(p.price * p.box * 0.97) : p.price);
export const unitMrp = (p: Product, box?: boolean) => (box && p.box ? r2(p.mrp * p.box) : p.mrp);

export type Bill = { lines: { l: Line; p: Product; price: number; mrp: number }[]; mrp: number; sub: number; codeOff: number; plusOff: number; pointsOff: number; fee: number; total: number; rx: Product[]; points: number; saved: number };
/** The one place where a cart becomes a price. */
export function bill(cart: Line[], o: { code?: string; speed?: SpeedId; plus?: boolean; points?: number } = {}): Bill {
  const lines = cart.map((l) => { const p = product(l.slug)!; return { l, p, price: r2(unitPrice(p, l.box) * l.qty), mrp: r2(unitMrp(p, l.box) * l.qty) }; }), sum = (f: (x: (typeof lines)[number]) => number) => r2(lines.reduce((s, x) => s + f(x), 0));
  const sub = sum((x) => x.price), mrp = sum((x) => x.mrp), c = codes.find((x) => x.code === o.code), offer = (x: (typeof lines)[number]) => !x.p.milk, base = c ? sum((x) => (offer(x) && c.only.split(",").includes(x.p.cat) ? x.price : 0)) : 0, codeOff = c && base >= c.min ? Math.min(c.cap, r2((base * c.off) / 100)) : 0;
  const plusOff = o.plus ? r2(sum((x) => (offer(x) && x.p.cat === "medicine" ? x.price : 0)) * 0.05) : 0, speed = speeds.find((x) => x.id === o.speed), fee = !lines.length || !speed ? 0 : o.plus && speed.id !== "urgent" ? 0 : speed.id === "next" && sub - codeOff >= site.freeFrom ? 0 : speed.price, before = r2(sub - codeOff - plusOff + fee), pointsOff = Math.min(o.points ?? 0, Math.floor(before)), total = r2(before - pointsOff);
  return { lines, mrp, sub, codeOff, plusOff, pointsOff, fee, total, rx: lines.filter((x) => x.p.rx).map((x) => x.p), points: Math.max(0, Math.floor((total - fee - sum((x) => (x.p.milk ? x.price : 0))) / site.pointPer)), saved: r2(mrp - sub + codeOff + plusOff) };
}
export function codeProblem(code: string, cart: Line[], orders: Order[]): string { const c = codes.find((x) => x.code === code.trim().toUpperCase()); if (!c) return "We do not know this code. Check the spelling."; if (c.first && orders.some((o) => o.kind === "shop" && !o.cancelled)) return "This code is for a first order."; const b = bill(cart), base = b.lines.reduce((s, x) => s + (!x.p.milk && c.only.split(",").includes(x.p.cat) ? x.price : 0), 0); return base < c.min ? `This code needs ৳${c.min} of ${c.only === "medicine" ? "medicine" : "skin or hair care"} in the cart.` : ""; }

/** Demo only: steps move by themselves, a few minutes apart. The real ones come from your order system. */
export const stepsOf = (o: Order) => (o.kind === "shop" || o.kind === "prescription" ? [["Order received", 0], [o.kind === "prescription" ? "Pharmacist reads the prescription" : "Checked by a pharmacist", 1], ["Packed", 3], ["On the way", 6], ["Delivered", 12]] : o.kind === "lab" ? [["Booked", 0], ["Sample collected at home", 6], ["In the lab", 9], ["Report ready", 15]] : [["Booked", 0], ["Doctor calls you", 6], ["Prescription sent", 12]]) as [string, number][];
export const stepNow = (o: Order) => { const m = (Date.now() - o.at) / 60000; return stepsOf(o).filter(([, t]) => m >= t).length - 1; };

export const isPlus = (s: { plus: number }) => s.plus > Date.now();
/** Points arrive with the delivery, and points used on a cancelled order come back. */
export const balance = (orders: Order[]) => orders.reduce((s, o) => (o.cancelled ? s : s + (stepNow(o) === stepsOf(o).length - 1 ? o.points : 0) - (o.used ?? 0)), 0);
export const place = (o: Omit<Order, "id" | "at">): string => { const id = makeId(); set((s) => ({ orders: [{ ...o, id, at: Date.now() }, ...s.orders] })); return id; };
export const keepAddress = (a: Address) => set((s) => ({ addresses: [a, ...s.addresses.filter((x) => x.street !== a.street || x.area !== a.area)].slice(0, 5), area: a.area }));
