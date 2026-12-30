"use client";
import { useRef, useState } from "react";
import { Field } from "@/components/ui/bits";
import { Dialog } from "@/components/ui/Dialog";
import { phoneOk } from "@/lib/format";
import { say, set, useStore } from "@/lib/store";

export function Login() {
  const open = useStore((s) => s.login), [step, setStep] = useState(0), [name, setName] = useState(""), [phone, setPhone] = useState(""), [code, setCode] = useState(""), [bad, setBad] = useState<Record<string, string>>({}), ref = useRef<HTMLInputElement>(null);
  const close = () => { set({ login: false }); setStep(0); setCode(""); setBad({}); };
  const next = (e: React.FormEvent) => { e.preventDefault(); if (!step) { const b: Record<string, string> = {}; if (name.trim().length < 2) b.name = "Add your name"; if (!phoneOk(phone)) b.phone = "Add an 11-digit mobile number"; setBad(b); if (!Object.keys(b).length) { setStep(1); setTimeout(() => ref.current?.focus(), 60); } return; } if (!/^\d{4}$/.test(code)) return setBad({ code: "Type the 4 digits" }); set({ user: { name: name.trim(), phone: phone.trim() } }); say(`Hello, ${name.trim().split(" ")[0]}`); close(); };
  return (
    <Dialog open={open} onClose={close} title={step ? "Type the code" : "Sign in"}>
      <form onSubmit={next} noValidate className="grid gap-4">
        {!step ? <><p className="text-muted">Use your mobile number. There is no password to remember.</p><Field key="n" label="Your name" bad={bad.name}><input className="field" autoComplete="name" value={name} aria-invalid={!!bad.name} onChange={(e) => setName(e.target.value)} /></Field><Field key="p" label="Mobile number" bad={bad.phone}><input className="field num" type="tel" inputMode="tel" autoComplete="tel" placeholder="01XXXXXXXXX" value={phone} aria-invalid={!!bad.phone} onChange={(e) => setPhone(e.target.value)} /></Field></>
          : <><p className="text-muted">This is a demo, so no SMS is sent. Any 4 digits will work.</p><Field key="c" label={`Code for ${phone}`} bad={bad.code}><input ref={ref} className="field num text-center !text-[24px] tracking-[.4em]" inputMode="numeric" autoComplete="one-time-code" maxLength={4} value={code} aria-invalid={!!bad.code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} /></Field></>}
        <button className="btn capsule w-full justify-start">{step ? "Sign in" : "Send me a code"}</button>{step > 0 && <button type="button" className="link min-h-11 font-medium" onClick={() => setStep(0)}>Change the number</button>}
      </form>
    </Dialog>
  );
}
