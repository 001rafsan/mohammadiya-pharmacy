"use client";
import { useEffect, useRef, useState } from "react";
import type { Glass, OrganId } from "./glass";
import type { Stage } from "./stage";
import { base } from "@/lib/base";

/**
 * A glass organ that turns a little towards the pointer and can be turned by hand.
 * A still picture is there from the start; the live one takes its place when it is ready. Change `id` and one melts into the next.
 */
export function Organ({ id, breathe, hold, className, first }: { id: OrganId; breathe?: boolean; hold?: boolean; className?: string; first?: boolean }) {
  const host = useRef<HTMLDivElement>(null), want = useRef(id), go = useRef<((id: OrganId) => void) | null>(null), [live, setLive] = useState(false), [poster] = useState(id);
  useEffect(() => { want.current = id; go.current?.(id); }, [id]);
  useEffect(() => {
    const el = host.current!; let gone = false, st: Stage | null = null, undo = () => {};
    const begin = async () => {
      const [{ glassOrgan, looks }, { stage }] = await Promise.all([import("./glass"), import("./stage")]); if (gone) return;
      type One = { id: OrganId; g: Glass; v: number }; const on: One[] = []; let at: OrganId | null = null, px = 0, py = 0, tx = 0, ty = 0, yaw = 0, vy = 0, held = false, lx = 0, age = 0, told = false;
      st = stage(el, 24, (dt, t) => {
        if (!told) { told = true; setLive(true); } age += dt; px += (tx - px) * Math.min(1, dt * 4); py += (ty - py) * Math.min(1, dt * 4); if (!held) { yaw += vy * dt; vy *= Math.max(0, 1 - dt * 2.4); yaw += (Math.round(yaw / (Math.PI * 2)) * Math.PI * 2 - yaw) * Math.min(1, dt * 0.7) * (Math.abs(vy) < 0.4 ? 1 : 0); }
        const calm = st?.calm, still = calm ? 0 : 1, air = breathe && !calm ? 0.5 - 0.5 * Math.cos(t * 1.25) : 0;
        for (let i = on.length - 1; i >= 0; i--) { const o = on[i], mine = o.id === at; o.v = Math.max(0, Math.min(1, o.v + (mine ? dt / 0.7 : -dt / 0.38) * (calm ? 99 : 1))); if (!mine && !o.v) { st!.scene.remove(o.g.group); o.g.dispose(); on.splice(i, 1); continue; }
          const e = o.v * o.v * (3 - 2 * o.v), [bp, by] = looks[o.id].pose; o.g.show(e); const s = (looks[o.id].zoom ?? 1) * (0.86 + 0.14 * e); o.g.group.scale.set(s * (1 + air * 0.045), s * (1 + air * 0.014), s * (1 + air * 0.06)); o.g.group.rotation.set(bp + py * 0.16 * still, by + yaw + px * 0.34 * still + Math.sin(t * 0.42) * 0.1 * still + (1 - e) * (mine ? -0.5 : 0.35) * still, 0); }
      }, (w, h) => { if (!st) return; const d = 5.55 / Math.min(1, (w / h) * 1.02); st.camera.position.set(0, 0, d); st.camera.lookAt(0, 0, 0); });
      if (!st) return; const s = st; let turn = 0;
      const show = async (k: OrganId) => { const my = ++turn; at = k; if (on.some((o) => o.id === k)) return; try { const g = await glassOrgan(k); if (gone || my !== turn) return g.dispose(); g.show(0); s.scene.add(g.group); on.push({ id: k, g, v: age ? 0 : 1 }); } catch { /* the still picture stays */ } };
      go.current = (k) => void show(k); s.wait(show(want.current));
      const move = (e: PointerEvent) => { const r = el.getBoundingClientRect(); if (e.pointerType === "mouse" && !held) { tx = Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / (innerWidth / 2))); ty = Math.max(-1, Math.min(1, (e.clientY - r.top - r.height / 2) / (innerHeight / 2))); } if (held) { const d = (e.clientX - lx) * 0.01; yaw += d; vy = d * 45; lx = e.clientX; } }, down = (e: PointerEvent) => { held = true; vy = 0; lx = e.clientX; el.setPointerCapture(e.pointerId); }, up = () => { held = false; };
      addEventListener("pointermove", move, { passive: true }); if (hold) { el.addEventListener("pointerdown", down); addEventListener("pointerup", up); addEventListener("pointercancel", up); }
      undo = () => { removeEventListener("pointermove", move); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); el.removeEventListener("pointerdown", down); on.forEach((o) => o.g.dispose()); };
    };
    // The page comes first: words and pictures are up before the 3D is fetched.
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); const idle = (window as unknown as { requestIdleCallback?: (f: () => void, o: object) => void }).requestIdleCallback; if (idle) idle(() => void begin(), { timeout: 900 }); else setTimeout(() => void begin(), 200); }, { rootMargin: "500px 0px" }); io.observe(el);
    return () => { gone = true; io.disconnect(); undo(); go.current = null; st?.stop(); };
  }, [breathe, hold]);
  return (
    <div ref={host} className={className} aria-hidden style={hold ? { touchAction: "pan-y", cursor: "grab" } : undefined}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${base}/organs/${poster}.webp`} alt="" width={1000} height={1000} fetchPriority={first ? "high" : undefined} loading={first ? "eager" : "lazy"} draggable={false} className="absolute inset-0 size-full object-contain transition-opacity duration-500" style={{ opacity: live ? 0 : 1 }} />
    </div>
  );
}
