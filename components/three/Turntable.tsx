"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { product } from "@/lib/products";
import { makePack } from "./packs";
import { stage } from "./stage";
import { longShot, studioLight } from "./photo";

/** One product you can turn with a finger. `still` holds the pose used for the shop pictures. */
export default function Turntable({ slug, still, onReady }: { slug: string; still?: boolean; onReady?: () => void }) {
  const ref = useRef<HTMLDivElement>(null), done = useRef(onReady); done.current = onReady;
  useEffect(() => {
    const p = product(slug); if (!p) return;
    let yaw = -0.36, age = 0, pitch = 0.1, vy = 0, held = false, px = 0, py = 0, told = false, settle = !still;
    const aim = (w: number, h: number) => { if (!st) return; const d = still ? 7.7 : 8.3 / Math.min(1, w / h); st.camera.position.set(0, still ? 1.72 : 1.57, d); st.camera.lookAt(0, still ? 1.27 : 1.12, 0); };
    const st = stage(ref.current!, 26, (dt) => { if (!told) { told = true; done.current?.(); if (still) (window as unknown as { shot: () => string }).shot = () => longShot(st!.renderer, st!.scene, st!.camera, 9); } if (settle) { /* It starts in the same pose as the picture, so the change cannot be seen, then turns once. */ age += dt; const k = Math.max(0, Math.min(1, (age - 0.8) / 1.7)); yaw = -0.36 + (st?.calm ? 0 : Math.PI * 2 * (k * k * k * (k * (6 * k - 15) + 10))); if (k === 1) settle = false; } if (!held) { yaw += vy * dt; vy *= Math.max(0, 1 - dt * 2.6); pitch += (0.1 - pitch) * dt * 1.4; } hold.rotation.set(pitch, yaw, 0); }, aim);
    if (!st) { done.current?.(); return; }
    const { scene, renderer } = st; scene.environment = studioLight(renderer); scene.environmentIntensity = 0.7; renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1;
    const key = new THREE.DirectionalLight("#fffaf2", 1.9); key.position.set(-3.4, 7, 5); scene.add(key); const hold = new THREE.Group(); scene.add(hold);
    const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d")!, q = x.createRadialGradient(64, 64, 4, 64, 64, 62); q.addColorStop(0, "rgba(13,34,68,.42)"); q.addColorStop(0.6, "rgba(13,34,68,.16)"); q.addColorStop(1, "rgba(13,34,68,0)"); x.fillStyle = q; x.fillRect(0, 0, 128, 128);
    // The labels are drawn with the site's own font, so wait for it.
    st.wait(Promise.all([document.fonts.load("600 40px 'Host Grotesk Variable'"), document.fonts.load("500 20px 'Host Grotesk Variable'"), document.fonts.load("800 20px 'Bangla'", "অ")]).then(() => {
      const m = makePack(p); hold.add(m.group); /* On a clear canvas glass must bring its own see-through colour, or it turns white. */ if (!still) m.group.traverse((o) => { const t = (o as THREE.Mesh).material as THREE.MeshPhysicalMaterial | undefined; if (t?.transmission) t.premultipliedAlpha = true; }); const s = new THREE.Mesh(new THREE.PlaneGeometry(m.w * 1.35, Math.max(1.5, m.d * 1.7)), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, toneMapped: false })); s.rotation.x = -Math.PI / 2; s.position.y = -0.01; scene.add(s); hold.rotation.set(pitch, yaw, 0);
    }));
    const el = ref.current!, down = (e: PointerEvent) => { held = true; settle = false; vy = 0; px = e.clientX; py = e.clientY; el.setPointerCapture(e.pointerId); }, move = (e: PointerEvent) => { if (!held) return; const d = (e.clientX - px) * 0.011; yaw += d; vy = d * 40; pitch = Math.max(-0.1, Math.min(0.9, pitch + (e.clientY - py) * 0.007)); px = e.clientX; py = e.clientY; }, up = () => { held = false; };
    const key2 = (e: KeyboardEvent) => { if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); settle = false; vy = e.key === "ArrowLeft" ? -2.2 : 2.2; } };
    if (!still) { el.addEventListener("pointerdown", down); el.addEventListener("pointermove", move); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up); el.addEventListener("keydown", key2); }
    return () => { el.removeEventListener("pointerdown", down); el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up); el.removeEventListener("keydown", key2); scene.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) { m.geometry.dispose(); for (const t of [m.material].flat() as THREE.MeshStandardMaterial[]) { t.map?.dispose(); t.dispose(); } } }); st.stop(); };
  }, [slug, still]);
  return <div ref={ref} tabIndex={still ? undefined : 0} role={still ? undefined : "img"} aria-label={still ? undefined : "3D view. Drag, or use the left and right arrow keys, to turn it."} className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing" />;
}
