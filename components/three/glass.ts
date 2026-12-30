import * as THREE from "three";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { base } from "@/lib/base";

/**
 * Organs made of glass. The shapes are the open models of the Human Reference Atlas (see /credits), made small by scripts/organs.mjs.
 * The glass is one short shader: clear in the middle, colour gathering at the edges, and the reflection of a photo studio.
 * It needs no second render of the scene, so it stays smooth on a small laptop.
 */
export type OrganId = "lung" | "heart" | "brain" | "kidney" | "liver" | "gut" | "pancreas" | "knee" | "eye" | "uterus";
type Look = { /** How it stands: nod, turn. */ pose: [number, number]; zoom?: number; /** Where the green sits, and how far it reaches. */ spot: [number, number, number]; reach: number; clear?: number; shift?: [number, number]; /** Fades out above and below this height, for long bones. */ cut?: number; top?: number };
export const looks: Record<OrganId, Look> = {
  lung: { pose: [0.02, -0.14], spot: [0, 0.35, 0], reach: 0.95, zoom: 1, top: 0.93 },
  heart: { pose: [0.08, -0.95], spot: [0.1, -0.1, 0.2], reach: 1.1, zoom: 0.96 },
  brain: { pose: [0.62, 0.38], spot: [0, 0.3, 0.1], reach: 1.15, zoom: 0.96, clear: 0.26 },
  kidney: { pose: [0.02, 2.4], spot: [0.1, 0, 0], reach: 0.95, zoom: 1 },
  liver: { pose: [0.05, 0], spot: [0.2, 0, 0.3], reach: 1.2, zoom: 1 },
  gut: { pose: [0, 0.12], spot: [0, -0.1, 0.1], reach: 0.9, zoom: 1 },
  pancreas: { pose: [0, 0], spot: [-0.4, 0, 0], reach: 1.1, zoom: 0.95 },
  knee: { pose: [0, 0.3], spot: [0, 0, 0], reach: 0.3, zoom: 3.1, cut: 0.32 },
  eye: { pose: [0.15, 0.5], spot: [0, 0, 0.7], reach: 0.8, zoom: 0.9 },
  uterus: { pose: [0.05, 0.2], spot: [0, 0.2, 0], reach: 1, zoom: 0.95 },
};
const shared = /* glsl */ `
  varying vec3 vP; varying vec3 vN; varying vec3 vV;
  uniform vec3 uDeep, uPale, uLeaf, uSpot; uniform float uReach, uShow, uClear, uCut, uTop;
  // One light panel of the studio, seen in the reflection r: facing d, with half size s.
  float panel(vec3 r, vec3 d, vec2 s, float soft) { float k = dot(r, d); if (k <= 0.0) return 0.0; vec3 u = normalize(cross(vec3(0.0, 1.0, 0.0), d) + vec3(1e-4, 0.0, 0.0)), w = cross(d, u); vec2 p = abs(vec2(dot(r, u), dot(r, w)) / k); vec2 e = smoothstep(s + soft, s - soft, p); return e.x * e.y; }
  float studio(vec3 r) { return panel(r, normalize(vec3(-0.85, 0.35, 0.55)), vec2(0.2, 1.0), 0.035) + 0.7 * panel(r, normalize(vec3(0.95, 0.25, 0.25)), vec2(0.1, 1.1), 0.03) + 0.8 * panel(r, normalize(vec3(0.1, 1.0, 0.35)), vec2(0.7, 0.22), 0.08); }
  vec3 tint() { float g = 1.0 - smoothstep(0.0, uReach, distance(vP, uSpot)); return mix(uDeep, uLeaf, g * g * (3.0 - 2.0 * g)); }
  float fade() { return uShow * (uCut > 0.0 ? smoothstep(uCut, uCut * 0.45, abs(vP.y)) : 1.0) * smoothstep(uTop, uTop - 0.12, vP.y); }
`;
const vertex = /* glsl */ `varying vec3 vP; varying vec3 vN; varying vec3 vV; uniform float uGrow; void main() { vec3 p = position * (32767.0 / 32000.0); vP = p; vN = normalize(mat3(modelMatrix) * normal); p += normal * uGrow; vec4 w = modelMatrix * vec4(p, 1.0); vV = cameraPosition - w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
const shell = shared + /* glsl */ `void main() {
  vec3 v = normalize(vV), n = normalize(vN); if (!gl_FrontFacing) n = -n; float nv = clamp(dot(n, v), 0.0, 1.0), edge = pow(1.0 - nv, 1.9), rim = pow(1.0 - nv, 4.5);
  vec3 t = tint(); float light = studio(reflect(-v, n)) * (0.42 + 0.6 * edge);
  vec3 m = mix(t, vec3(0.30, 0.78, 1.0), 0.45); vec3 c = mix(mix(vec3(0.72, 0.93, 1.0), m, 0.5), m, smoothstep(0.02, 0.4, edge)); c = mix(c, t * 0.86, smoothstep(0.35, 0.85, edge)); c = mix(c, uPale, smoothstep(0.5, 1.0, rim) * 0.75);
  // A little shade from below and light from above gives the glass its volume.
  c *= 0.9 + 0.16 * n.y; float a = mix(uClear, 0.9, smoothstep(0.0, 0.8, edge));
  #ifdef BACK
    a *= 0.62; light *= 0.5;
  #endif
  float f = fade(); vec3 o = c * a + vec3(1.0) * light * 0.85; gl_FragColor = vec4(o, min(1.0, a + light * 0.8)) * f; }`;
const core = shared + /* glsl */ `uniform float uDim; void main() {
  vec3 v = normalize(vV), n = normalize(vN); if (!gl_FrontFacing) n = -n; float nv = clamp(dot(n, v), 0.0, 1.0), day = 0.5 + 0.5 * dot(n, normalize(vec3(-0.35, 0.75, 0.6)));
  vec3 t = tint(); vec3 c = mix(t * 0.42, t * 1.08 + 0.05, day); c = mix(c, uPale, pow(1.0 - nv, 2.6) * 0.62); c += studio(reflect(-v, n)) * 0.5; c = mix(c, uPale, uDim); float f = fade(); gl_FragColor = vec4(c, 1.0) * f; }`;

type Part = { kind: string; count: number; idx: number; v: [number, number]; x: [number, number] };
const files = new Map<OrganId, Promise<{ size: [number, number, number]; parts: { kind: string; geo: THREE.BufferGeometry }[] }>>();
async function fetchOrgan(id: OrganId) {
  await MeshoptDecoder.ready; const r = await fetch(`${base}/organs/${id}.bin`); if (!r.ok) throw new Error("organ " + id); const b = await r.arrayBuffer(), n = new DataView(b).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))) as { size: [number, number, number]; parts: Part[] }, from = 4 + n;
  return { size: head.size, parts: head.parts.map((p) => { const v = new Uint8Array(p.count * 12), x = new Uint8Array(p.idx * 4); MeshoptDecoder.decodeVertexBuffer(v, p.count, 12, new Uint8Array(b, from + p.v[0], p.v[1])); MeshoptDecoder.decodeIndexBuffer(x, p.idx, 4, new Uint8Array(b, from + p.x[0], p.x[1]));
    const geo = new THREE.BufferGeometry(), all = new THREE.InterleavedBuffer(new Int16Array(v.buffer), 6); geo.setAttribute("position", new THREE.InterleavedBufferAttribute(all, 3, 0, true)); geo.setAttribute("normal", new THREE.InterleavedBufferAttribute(all, 3, 3, true)); geo.setIndex(new THREE.BufferAttribute(p.count < 65536 ? Uint16Array.from(new Uint32Array(x.buffer)) : new Uint32Array(x.buffer), 1)); geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1.75); return { kind: p.kind, geo }; }) };
}
export const organFile = (id: OrganId) => { let f = files.get(id); if (!f) { f = fetchOrgan(id); f.catch(() => files.delete(id)); files.set(id, f); } return f; };

export type Glass = { group: THREE.Group; show: (v: number) => void; dispose: () => void };
export async function glassOrgan(id: OrganId, colors: { deep?: string; pale?: string; leaf?: string } = {}): Promise<Glass> {
  const { parts } = await organFile(id), l = looks[id], raw = (c: string) => new THREE.Color().setStyle(c, THREE.LinearSRGBColorSpace);
  const u = { uDeep: { value: raw(colors.deep ?? "#0b57b8") }, uPale: { value: raw(colors.pale ?? "#e9f6ff") }, uLeaf: { value: raw(colors.leaf ?? "#27c768") }, uSpot: { value: new THREE.Vector3(...l.spot) }, uReach: { value: l.reach }, uShow: { value: 1 }, uClear: { value: l.clear ?? 0.2 }, uCut: { value: l.cut ?? 0 }, uTop: { value: l.top ?? 9 } };
  const mix = { uniforms: u, vertexShader: vertex, transparent: true, premultipliedAlpha: true } as const, grow = { value: 0 };
  const skinBack = new THREE.ShaderMaterial({ ...mix, uniforms: { ...u, uGrow: grow }, defines: { BACK: 1 }, fragmentShader: shell, side: THREE.BackSide, depthWrite: false }), skin = new THREE.ShaderMaterial({ ...mix, uniforms: { ...u, uGrow: grow }, fragmentShader: shell, side: THREE.FrontSide, depthFunc: THREE.LessEqualDepth, depthWrite: false }), first = new THREE.ShaderMaterial({ ...mix, uniforms: { ...u, uGrow: grow }, fragmentShader: "void main() { gl_FragColor = vec4(0.0); }", colorWrite: false });
  const inside = [0, 0.38].map((d) => new THREE.ShaderMaterial({ ...mix, uniforms: { ...u, uGrow: grow, uDim: { value: d } }, fragmentShader: core, side: THREE.DoubleSide }));
  const g = new THREE.Group(); let k = 0;
  for (const p of parts) { if (p.kind === "shell") { [skinBack, first, skin].forEach((m, i) => { const o = new THREE.Mesh(p.geo, m); o.renderOrder = 10 + i * 10 + k; g.add(o); }); k++; } else { const o = new THREE.Mesh(p.geo, inside[p.kind === "core1" ? 1 : 0]); o.renderOrder = 1; g.add(o); } }
  const hold = new THREE.Group(); hold.add(g); hold.scale.setScalar(l.zoom ?? 1);
  return { group: hold, show: (v) => { u.uShow.value = v; hold.visible = v > 0.002; }, dispose: () => { [skinBack, skin, first, ...inside].forEach((m) => m.dispose()); } };
}
