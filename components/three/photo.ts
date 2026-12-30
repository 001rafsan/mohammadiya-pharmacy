import * as THREE from "three";

/** A product photo studio for reflections: a pale room, a tall soft light on each side, one overhead, and a dark edge so glass and metal have an outline. */
export function studioLight(renderer: THREE.WebGLRenderer) {
  const s = new THREE.Scene(), wall = new THREE.Mesh(new THREE.SphereGeometry(20, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, vertexShader: "varying vec3 d; void main() { d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }", fragmentShader: "varying vec3 d; void main() { vec3 n = normalize(d); vec3 c = mix(vec3(0.42, 0.45, 0.5), vec3(0.86, 0.9, 0.96), smoothstep(-0.5, 0.7, n.y)); c *= 0.62 + 0.38 * smoothstep(-0.2, 0.9, n.z + 0.35); gl_FragColor = vec4(c, 1.0); }" })); s.add(wall);
  const lamp = (w: number, h: number, x: number, y: number, z: number, power: number, tint = "#ffffff") => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(tint).multiplyScalar(power), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  lamp(5, 13, -11, 4, 5, 7); lamp(2.4, 13, 11, 3, 3, 6, "#eef5ff"); lamp(12, 6, 0, 12, 1, 5); lamp(1, 12, -9, 2, -8, 5); lamp(1, 12, 9, 2, -8, 5);
  for (const [x, z] of [[-7, 9], [8, 8]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 12), new THREE.MeshBasicMaterial({ color: "#1d2430", side: THREE.DoubleSide })); m.position.set(x, 1, z); m.lookAt(0, 0, 0); s.add(m); }
  const pm = new THREE.PMREMGenerator(renderer), t = pm.fromScene(s, 0.012).texture; pm.dispose(); s.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) { m.geometry.dispose(); (m.material as THREE.Material).dispose(); } }); return t;
}

/**
 * A still picture the slow way: the same view many times, each with the lights a little elsewhere, then the average.
 * That is what makes shadows soft and lets corners and folds go darker, as in a photograph. Only for scripts/pictures.mjs.
 */
export function longShot(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.PerspectiveCamera, floorSize: number, shots = 84) {
  const w = renderer.domElement.width, h = renderer.domElement.height, one = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: 4 }), sum = new THREE.WebGLRenderTarget(w, h, { type: THREE.FloatType });
  const lights = scene.children.filter((o) => (o as THREE.Light).isLight), key = new THREE.DirectionalLight("#fffaf2", 1.5), dome = new THREE.DirectionalLight("#eaf2ff", 1.5), floor = new THREE.Mesh(new THREE.PlaneGeometry(floorSize, floorSize), new THREE.ShadowMaterial({ color: "#0d2244", opacity: 0.55, transparent: true })); lights.forEach((l) => (l.visible = false));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -0.004; floor.receiveShadow = true; (floor.material as THREE.Material).onBeforeCompile = (m) => { m.vertexShader = m.vertexShader.replace('void main() {', 'varying vec2 vSpot; void main() { vSpot = position.xy;'); m.fragmentShader = m.fragmentShader.replace('void main() {', 'varying vec2 vSpot; void main() {').replace('#include <tonemapping_fragment>', 'gl_FragColor.a *= smoothstep(2.15, 0.7, length(vSpot * vec2(1.0, 1.15)));\n#include <tonemapping_fragment>'); }; for (const l of [key, dome]) { l.castShadow = true; l.shadow.mapSize.set(1024, 1024); l.shadow.bias = -0.0004; l.shadow.normalBias = 0.012; const c = l.shadow.camera; c.left = c.bottom = -3; c.right = c.top = 3; c.near = 1; c.far = 24; c.updateProjectionMatrix(); l.shadow.radius = 2; } scene.add(key, dome, floor);
  scene.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh && m !== floor) { const mat = m.material as THREE.MeshPhysicalMaterial; m.castShadow = !(mat.transparent && mat.opacity < 0.5) && !(mat as unknown as THREE.MeshBasicMaterial).isMeshBasicMaterial; m.receiveShadow = true; if ((mat as unknown as THREE.MeshBasicMaterial).isMeshBasicMaterial) m.visible = false; } });
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; scene.traverse((o) => { const m = (o as THREE.Mesh).material as THREE.Material | undefined; if (m) m.needsUpdate = true; });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), vs = "varying vec2 q; void main() { q = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";
  const add = new THREE.ShaderMaterial({ uniforms: { t: { value: one.texture }, k: { value: 1 / shots } }, vertexShader: vs, fragmentShader: "varying vec2 q; uniform sampler2D t; uniform float k; void main() { gl_FragColor = texture2D(t, q) * k; }", blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor, depthTest: false, depthWrite: false, transparent: true, toneMapped: false });
  const show = new THREE.ShaderMaterial({ uniforms: { t: { value: sum.texture } }, vertexShader: vs, fragmentShader: "varying vec2 q; uniform sampler2D t; void main() { vec4 s = texture2D(t, q); gl_FragColor = vec4(s.a > 0.001 ? s.rgb / s.a : vec3(0.0), 1.0);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n gl_FragColor = vec4(gl_FragColor.rgb * s.a, s.a); }", blending: THREE.NoBlending, depthTest: false, depthWrite: false });
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647; const auto = renderer.autoClear; renderer.setRenderTarget(sum); renderer.clear();
  for (let i = 0; i < shots; i++) {
    const a = rnd() * 6.283, r = Math.sqrt(rnd()); key.position.set(-3.4 + Math.cos(a) * r * 2.2, 7 + Math.sin(a) * r * 1.6, 5 + Math.sin(a) * r * 1.5);
    // The second light walks over the whole sky: more often high than low.
    const u = (i + rnd()) / shots, t = rnd() * 6.283, y = Math.sqrt(1 - u * 0.82), k = Math.sqrt(1 - y * y); dome.position.set(Math.cos(t) * k, y, Math.sin(t) * k).multiplyScalar(9);
    camera.setViewOffset(w, h, rnd() - 0.5, rnd() - 0.5, w, h); renderer.setRenderTarget(one); renderer.autoClear = true; renderer.render(scene, camera); renderer.setRenderTarget(sum); renderer.autoClear = false; quad.material = add; renderer.render(quad, flat);
  }
  camera.clearViewOffset(); renderer.setRenderTarget(null); renderer.autoClear = true; quad.material = show; renderer.render(quad, flat); const url = renderer.domElement.toDataURL("image/png"); renderer.autoClear = auto; one.dispose(); sum.dispose(); return url;
}
