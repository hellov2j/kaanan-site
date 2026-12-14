import * as THREE from 'three';
import { coverUV } from './frames.js';

const VERT = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
const FRAG = `
  uniform sampler2D uTex; uniform vec2 uScale; uniform vec2 uOffset; varying vec2 vUv;
  void main(){ gl_FragColor = texture2D(uTex, vUv * uScale + uOffset); }`;

// Fullscreen-quad renderer for one image sequence. Draws only when asked.
export function createFrameRenderer(canvas, imgW, imgH, onLost) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const uniforms = {
    uTex: { value: null },
    uScale: { value: new THREE.Vector2(1, 1) },
    uOffset: { value: new THREE.Vector2(0, 0) },
  };
  const geo = new THREE.PlaneGeometry(2, 2);
  const mat = new THREE.ShaderMaterial({ uniforms, vertexShader: VERT, fragmentShader: FRAG, depthTest: false });
  scene.add(new THREE.Mesh(geo, mat));

  const textures = new Map();
  const lost = (e) => { e.preventDefault(); onLost?.(); };
  canvas.addEventListener('webglcontextlost', lost);

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    const c = coverUV(w, h, imgW, imgH);
    uniforms.uScale.value.set(c.sx, c.sy);
    uniforms.uOffset.value.set(c.ox, c.oy);
  }

  function textureFor(i, bitmap) {
    let t = textures.get(i);
    if (!t) {
      t = new THREE.Texture(bitmap);
      t.flipY = !(bitmap instanceof ImageBitmap); // bitmaps are pre-flipped at decode
      t.minFilter = THREE.LinearFilter;
      t.generateMipmaps = false;
      t.needsUpdate = true;
      textures.set(i, t);
    }
    return t;
  }

  function draw(i, bitmap) {
    uniforms.uTex.value = textureFor(i, bitmap);
    renderer.render(scene, camera);
  }

  function dispose() {
    canvas.removeEventListener('webglcontextlost', lost);
    textures.forEach((t) => t.dispose());
    geo.dispose(); mat.dispose(); renderer.dispose();
  }

  resize();
  return { draw, resize, dispose };
}
