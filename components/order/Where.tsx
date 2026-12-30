"use client";
import { useEffect, useState } from "react";
import { Field } from "@/components/ui/bits";
import { phoneOk } from "@/lib/format";
import { areas } from "@/lib/site";
import { set, useStore, type Address } from "@/lib/store";

/** Name, number and address, used by checkout, lab tests and prescriptions. Fills itself from the last time. */
export function useWhere() {
  const ready = useStore((s) => s.ready), user = useStore((s) => s.user), saved = useStore((s) => s.addresses), area = useStore((s) => s.area), [a, setA] = useState<Address>({ name: "", phone: "", area: "Dhanmondi", street: "" }), [bad, setBad] = useState<Partial<Address>>({});
  useEffect(() => { if (ready) setA((x) => { const l = saved.find((s) => s.area === area); return { name: x.name || user?.name || saved[0]?.name || "", phone: x.phone || user?.phone || saved[0]?.phone || "", area, street: x.street || l?.street || "" }; }); }, [ready, user, area]); // eslint-disable-line react-hooks/exhaustive-deps
  const check = () => { const b: Partial<Address> = {}; if (a.name.trim().length < 2) b.name = "Add a name"; if (!phoneOk(a.phone)) b.phone = "Add an 11-digit mobile number"; if (a.street.trim().length < 5) b.street = "Add house, road and flat"; setBad(b); return !Object.keys(b).length; };
  return { a, setA, bad, setBad, check };
}
export function Where({ w }: { w: ReturnType<typeof useWhere> }) {
  const { a, setA, bad, setBad } = w, saved = useStore((s) => s.addresses), f = (k: keyof Address) => ({ value: a[k], "aria-invalid": !!bad[k], onChange: (e: { target: { value: string } }) => { setA({ ...a, [k]: e.target.value }); if (bad[k]) setBad({ ...bad, [k]: undefined }); } });
  return <div className="grid gap-4 sm:grid-cols-2">
    {saved.length > 1 && <div className="noscroll flex gap-2 overflow-x-auto sm:col-span-2">{saved.map((s) => <button key={s.area + s.street} type="button" className="chip" aria-pressed={s.street === a.street && s.area === a.area} onClick={() => { setA(s); setBad({}); set({ area: s.area }); }}>{s.area}, {s.street.slice(0, 22)}</button>)}</div>}
    <Field label="Name" bad={bad.name}><input className="field" autoComplete="name" {...f("name")} /></Field>
    <Field label="Mobile number" bad={bad.phone}><input className="field num" type="tel" inputMode="tel" autoComplete="tel" placeholder="01XXXXXXXXX" {...f("phone")} /></Field>
    <Field label="Area"><select className="field" value={a.area} onChange={(e) => set({ area: e.target.value })}>{(["dhaka", "outside"] as const).map((z) => <optgroup key={z} label={z === "dhaka" ? "Dhaka city" : "Outside Dhaka"}>{areas.filter((x) => x.zone === z).map((x) => <option key={x.name}>{x.name}</option>)}</optgroup>)}</select></Field>
    <Field label="House, road, flat" bad={bad.street}><input className="field" autoComplete="street-address" placeholder="House 12, Road 5, Flat 3B" {...f("street")} /></Field>
  </div>;
}
/** Take the visitor to the first field that needs attention. */
export const toBad = () => setTimeout(() => { const e = document.querySelector<HTMLElement>('main [aria-invalid="true"], main [role="alert"]'); if (!e) return; e.scrollIntoView({ block: "center" }); if (e.matches("input,select,textarea")) e.focus({ preventScroll: true }); }, 40);
