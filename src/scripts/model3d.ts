// Draggable 3D products. Each model mounts when it nears the screen and renders only while it moves.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const VIEWS: Record<string, { dir: [number, number, number]; fit: number }> = {
  cell: { dir: [-0.55, 0.18, 1], fit: 1.25 },
  hub: { dir: [-0.55, 0.2, 1], fit: 1.35 },
  node: { dir: [-0.8, 0.35, 1], fit: 1.15 },
};

function mount(fig: HTMLElement) {
  const canvas = fig.querySelector<HTMLCanvasElement>('canvas');
  const url = fig.dataset.model;
  if (!canvas || !url) return;
  let renderer: THREE.WebGLRenderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' }); }
  catch { return; } // no WebGL: the still render stays
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.AgXToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;
  const key = new THREE.DirectionalLight(0xdfe8ff, 2.2); key.position.set(-3, 3, 3); scene.add(key);
  const rim = new THREE.DirectionalLight(0xffb066, 2.4); rim.position.set(3, 1.5, -2.5); scene.add(rim);

  const camera = new THREE.PerspectiveCamera(30, 1, 0.01, 200);
  const controls = new OrbitControls(camera, canvas);
  // OrbitControls sets touch-action none inline, which traps page scroll on phones.
  // Hand vertical swipes back to the page; sideways drags still turn the model.
  canvas.style.touchAction = 'pan-y';
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.rotateSpeed = 0.8;
  controls.enableZoom = false;
  controls.enablePan = false;
  controls.minPolarAngle = 0;
  controls.maxPolarAngle = Math.PI; // any direction, over the top and underneath

  const size = () => {
    const w = fig.clientWidth, h = fig.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  };
  let frame = 0;
  const render = () => renderer.render(scene, camera);
  const tick = () => { frame = 0; if (controls.update()) { render(); frame = requestAnimationFrame(tick); } else render(); };
  const wake = () => { if (!frame) frame = requestAnimationFrame(tick); };
  controls.addEventListener('change', wake);
  new ResizeObserver(() => { size(); render(); }).observe(fig);

  new GLTFLoader().load(url, (gltf) => {
    const root = gltf.scene;
    const box = new THREE.Box3().setFromObject(root);
    const center = box.getCenter(new THREE.Vector3());
    const radius = box.getBoundingSphere(new THREE.Sphere()).radius;
    root.position.sub(center);
    scene.add(root);
    const v = VIEWS[fig.dataset.modelView || ''] || VIEWS.cell;
    const dir = new THREE.Vector3(...v.dir).normalize();
    const dist = (radius * v.fit) / Math.sin(THREE.MathUtils.degToRad(camera.fov / 2));
    camera.position.copy(dir.multiplyScalar(dist));
    controls.target.set(0, 0, 0);
    size(); controls.update(); render();
    fig.classList.add('is-live');
  }, undefined, () => { /* keep the still on a failed load */ });

  // a drag inside a link should not follow the link
  let downX = 0, downY = 0, dragged = false;
  canvas.addEventListener('pointerdown', (e) => { downX = e.clientX; downY = e.clientY; dragged = false; });
  canvas.addEventListener('pointermove', (e) => { if (Math.hypot(e.clientX - downX, e.clientY - downY) > 4) dragged = true; });
  canvas.addEventListener('click', (e) => { if (dragged) { e.preventDefault(); e.stopPropagation(); } }, true);

  // keyboard: arrow keys turn the model
  const spin = new THREE.Spherical();
  canvas.addEventListener('keydown', (e) => {
    const step = Math.PI / 18;
    const d: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
    const m = d[e.key]; if (!m) return;
    e.preventDefault();
    spin.setFromVector3(camera.position.clone().sub(controls.target));
    spin.theta += m[0]; spin.phi = THREE.MathUtils.clamp(spin.phi + m[1], 0.01, Math.PI - 0.01);
    camera.position.setFromSpherical(spin).add(controls.target);
    controls.update(); render();
  });
}

export function initModels() {
  const figs = document.querySelectorAll<HTMLElement>('[data-model]');
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { io.unobserve(e.target); mount(e.target as HTMLElement); }
  }, { rootMargin: '300px' });
  figs.forEach((f) => io.observe(f));
}
