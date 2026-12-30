"use client";
import { useEffect, useRef } from "react";
import { glassOrgan, looks, type Glass, type OrganId } from "./glass";
import { stage } from "./stage";
/** One organ on a clear background. window.pose(id, yaw, pitch) returns a picture. */
export function GlassStudio() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let now: Glass | null = null; const st = stage(ref.current!, 24, () => {}, () => { st?.camera.position.set(0, 0, 5.55); st?.camera.lookAt(0, 0, 0); }); if (!st) return;
    Object.assign(window, { organs: Object.keys(looks) }); (window as unknown as { pose: unknown }).pose = async (id: OrganId, yaw = looks[id].pose[1], pitch = looks[id].pose[0], colors = {}) => { if (now) { st.scene.remove(now.group); now.dispose(); } now = await glassOrgan(id, colors); now.group.rotation.set(pitch, yaw, 0); st.scene.add(now.group); Object.assign(window, { organs: Object.keys(looks) }); st.renderer.compile(st.scene, st.camera); st.draw(); st.draw(); return st.renderer.domElement.toDataURL("image/png"); };
    return () => { st.stop(); };
  }, []);
  return <div className="fixed inset-0 z-[99] bg-white"><div ref={ref} className="relative size-[1000px]" /></div>;
}
