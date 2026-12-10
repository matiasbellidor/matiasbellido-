import {
  Color,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  PMREMGenerator,
  Scene,
  Shape,
  SRGBColorSpace,
  TextureLoader,
  WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { B_OUTLINE, ICON_SIZE } from "./bLogoShape";

/* Escena 3D de la "B" de Bellido Asesoramientos (la usa FooterBMark). Es el único archivo que importa three:
   FooterBMark lo trae con import() recién cuando el pie está por entrar en pantalla, así three (~150 KB gzip) no
   pesa en la carga inicial.
   La B sale del contorno real del ícono (bLogoShape.ts), extruida con bisel; la cara frontal lleva el PNG como
   textura (conserva el degradé y el pliegue del lomo). Reposo: mira al frente y se balancea despacio; se puede
   arrastrar con inercia y al soltarla vuelve sola a su pose por el camino más corto. El estado se integra por
   tiempo (dt) y no por cuadro: se siente igual a 60 y a 144 Hz.
   No escucha wheel ni touchmove, así que el scroll nunca se traba (en táctil el host usa touch-action: pan-y).
   Solo dibuja en pantalla, con la pestaña visible y algo que mover; si queda quieta, el bucle se apaga. */

export type BSceneOptions = {
  /** Zona que recibe puntero y teclado (arrastre, hover, flechas) */
  host: HTMLElement;
  canvas: HTMLCanvasElement;
  textureUrl: string;
  autoRotate: boolean;
  /** Se llama si el navegador pierde el contexto WebGL */
  onLost: () => void;
};

export type BScene = {
  setAutoRotate: (on: boolean) => void;
  dispose: () => void;
};

const UNIT = 100; // 1 unidad de escena = 100 px del ícono
const DEPTH = 34; // grosor de la B (px del ícono)
const BEVEL = 3.2;
/* Pose original: la B mirando al frente, apenas girada e inclinada para que se vea el grosor */
const HOME_YAW = -0.4;
const HOME_PITCH = 0.1;
const SWAY_AMP = 0.7; // rad: amplitud del balanceo en reposo
const SWAY_FREQ = 0.75; // rad/s (período ≈ 8,4 s)
const FRICTION = 2.2; // 1/s: frenado de la inercia
const RETURN_DELAY = 0.7; // s sin tocarla antes de que empiece a volver
const RETURN_RAMP = 0.9; // s hasta la fuerza completa del resorte de vuelta
const TWO_PI = Math.PI * 2;
const DRAG_YAW = 0.011; // rad por px arrastrado
const DRAG_PITCH = 0.008;
const MAX_PITCH = 1.1;
const MAX_SPIN = 14; // rad/s: tope de la inercia
const FOV = 30;
/* Radio de la esfera que contiene a la B girando (media diagonal de su caja ≈ 0,95) con aire */
const FIT_RADIUS = 1.0;

/* Cede el hilo principal entre las fases pesadas del arranque: cada una por separado cabe en un cuadro y el scroll
   de la página no se traba. */
const yieldToMain = () => new Promise<void>((resolve) => setTimeout(resolve, 0));

export async function createBScene(opts: BSceneOptions): Promise<BScene> {
  const { host, canvas } = opts;

  /* Si no hay WebGL, el constructor tira: lo atrapa FooterBMark y muestra la B plana */
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "default" });
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const camera = new PerspectiveCamera(FOV, 1, 0.1, 50);

  /* Luces: reflejos de estudio (RoomEnvironment), luz principal blanca y dos contraluces cyan y azul (los acentos
     del sitio). */
  /* En táctil se omite el mapa de reflejos (generarlo es lo más caro de arrancar): la luz directa alcanza */
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  await yieldToMain();
  const pmrem = new PMREMGenerator(renderer);
  const envTarget = coarse ? null : (() => {
    const room = new RoomEnvironment();
    const t = pmrem.fromScene(room, 0.04);
    room.dispose();
    return t;
  })();
  if (envTarget) {
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.4;
  }

  const key = new DirectionalLight(0xffffff, envTarget ? 0.9 : 1.6);
  key.position.set(2.2, 3, 4);
  const rimCyan = new DirectionalLight(0x00e5ff, 3.2);
  rimCyan.position.set(-3.5, 1.2, -2.5);
  const rimBlue = new DirectionalLight(0x3b82f6, 2.2);
  rimBlue.position.set(3.2, -2, -2);
  scene.add(key, rimCyan, rimBlue);

  /* La B */
  const texture = await new TextureLoader().loadAsync(opts.textureUrl);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  /* Las caras de ExtrudeGeometry llevan UV = (x, y) de la forma. Como la forma está en px del ícono con el origen
     en su centro, esta transformación deja la imagen justo debajo de la B. */
  texture.repeat.set(1 / ICON_SIZE, 1 / ICON_SIZE);
  texture.offset.set(0.5, 0.5);

  const shape = new Shape();
  B_OUTLINE.forEach(([x, y], i) => (i === 0 ? shape.moveTo(x, y) : shape.lineTo(x, y)));
  shape.closePath();
  const geometry = new ExtrudeGeometry(shape, {
    depth: DEPTH,
    steps: 1,
    curveSegments: 1,
    bevelEnabled: true,
    bevelThickness: BEVEL,
    bevelSize: BEVEL * 0.8,
    bevelSegments: 4,
  });
  geometry.translate(0, 0, -DEPTH / 2);

  const faceMaterial = new MeshStandardMaterial({
    map: texture,
    emissiveMap: texture,
    emissive: new Color(0xffffff),
    emissiveIntensity: 0.22,
    roughness: 0.42,
    metalness: 0.05,
  });
  const sideMaterial = new MeshStandardMaterial({ color: 0xdde6ee, roughness: 0.28, metalness: 0.8 });
  const mesh = new Mesh(geometry, [faceMaterial, sideMaterial]);
  mesh.scale.setScalar(1 / UNIT);
  const pivot = new Group();
  pivot.add(mesh);
  scene.add(pivot);

  /* Los shaders se compilan en paralelo antes del primer dibujo: compilarlos dentro de render() bloquea el hilo
     principal (en una GPU sin caché de shaders, más de medio segundo). */
  await yieldToMain();
  await renderer.compileAsync(scene, camera);

  /* Estado del movimiento */
  let yaw = HOME_YAW;
  let pitch = HOME_PITCH;
  let vYaw = 0;
  let vPitch = 0;
  let yawErr = 0;
  let pitchErr = 0;
  let hoverTilt = 0; // inclinación leve hacia el cursor (solo mouse, sin arrastrar)
  let autoOn = opts.autoRotate;
  let swayAmp = autoOn ? 1 : 0; // 0 = quieta en la pose original, 1 = balanceo completo
  let swayT = 0;
  let idle = 99; // segundos desde la última vez que se la tocó
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let lastT = 0;
  let visible = true;
  let raf = 0;
  let lastFrame = 0;
  let disposed = false;

  const isActive = () =>
    dragging ||
    autoOn ||
    idle < RETURN_DELAY + RETURN_RAMP + 0.8 ||
    Math.abs(vYaw) > 0.01 ||
    Math.abs(vPitch) > 0.01 ||
    Math.abs(yawErr) > 0.003 ||
    Math.abs(pitchErr) > 0.002;

  const draw = () => {
    pivot.rotation.set(pitch, yaw, 0);
    renderer.render(scene, camera);
  };

  const step = (dt: number) => {
    if (dragging) {
      idle = 0;
      return;
    }
    idle += dt;
    /* Tras un rato sin tocarla, el resorte hacia la pose original gana fuerza de a poco (w: 0 → 1); antes de eso
       solo corre la inercia, que se frena con fricción. */
    const x = Math.min(1, Math.max(0, (idle - RETURN_DELAY) / RETURN_RAMP));
    const w = x * x * (3 - 2 * x);
    swayAmp += ((autoOn ? 1 : 0) - swayAmp) * (1 - Math.exp(-dt * 1.5));
    if (swayAmp > 0.001) swayT += dt;
    const sway = swayAmp * w * SWAY_AMP * Math.sin(swayT * SWAY_FREQ);
    /* Si la hicieron dar vueltas enteras, vuelve por el camino corto (la vuelta equivalente más cercana) */
    const target = HOME_YAW + Math.round((yaw - HOME_YAW) / TWO_PI) * TWO_PI + sway;
    const k = 16 * w;
    const c = FRICTION + 2 * Math.sqrt(k) * 0.9;
    vYaw += ((target - yaw) * k - vYaw * c) * dt;
    yaw += vYaw * dt;
    yawErr = target - yaw;
    /* Inclinación: vuelve a su posición original enseguida (resorte casi crítico) */
    const pitchTarget = HOME_PITCH + hoverTilt;
    const stiffness = 26;
    const damping = 2 * Math.sqrt(stiffness) * 0.92;
    vPitch += ((pitchTarget - pitch) * stiffness - vPitch * damping) * dt;
    pitch += vPitch * dt;
    pitchErr = pitchTarget - pitch;
  };

  const tick = (now: number) => {
    raf = 0;
    if (disposed) return;
    const dt = Math.min(0.05, Math.max(0.001, (now - lastFrame) / 1000));
    lastFrame = now;
    step(dt);
    draw();
    if (isActive() && visible && !document.hidden) raf = requestAnimationFrame(tick);
  };

  const wake = () => {
    if (raf || disposed || !visible || document.hidden) return;
    lastFrame = performance.now();
    raf = requestAnimationFrame(tick);
  };

  /* Tamaño: la B entera entra siempre, gire como gire. */
  const resize = () => {
    const w = Math.max(1, host.clientWidth);
    const h = Math.max(1, host.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, coarse ? 1.75 : 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const vHalf = Math.tan((FOV * Math.PI) / 360);
    const half = Math.min(vHalf, vHalf * camera.aspect);
    camera.position.set(0, 0, FIT_RADIUS / Math.sin(Math.atan(half)));
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    draw();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(host);

  /* Puntero */
  const onDown = (e: PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    lastT = e.timeStamp;
    vYaw = 0;
    vPitch = 0;
    idle = 0;
    host.dataset.dragging = "true";
    try {
      host.setPointerCapture(e.pointerId);
    } catch {
      /* el puntero ya terminó: no pasa nada */
    }
    wake();
  };
  const onMove = (e: PointerEvent) => {
    if (dragging) {
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      const dtMs = Math.max(1, e.timeStamp - lastT);
      lastX = e.clientX;
      lastY = e.clientY;
      lastT = e.timeStamp;
      yaw += dx * DRAG_YAW;
      pitch = Math.max(-MAX_PITCH, Math.min(MAX_PITCH, pitch + dy * DRAG_PITCH));
      /* Velocidad suavizada: es la que sigue girando al soltar */
      const instant = Math.max(-MAX_SPIN, Math.min(MAX_SPIN, ((dx * DRAG_YAW) / dtMs) * 1000));
      vYaw += (instant - vYaw) * 0.5;
      const instantP = Math.max(-MAX_SPIN, Math.min(MAX_SPIN, ((dy * DRAG_PITCH) / dtMs) * 1000));
      vPitch += (instantP - vPitch) * 0.5;
      wake();
    } else if (e.pointerType === "mouse") {
      const r = host.getBoundingClientRect();
      hoverTilt = ((e.clientY - r.top) / r.height - 0.5) * 0.4;
      wake();
    }
  };
  const onUp = (e: PointerEvent) => {
    if (!dragging) return;
    dragging = false;
    idle = 0;
    delete host.dataset.dragging;
    /* Si se frenó antes de soltar, no sale disparada */
    if (e.timeStamp - lastT > 90) {
      vYaw = 0;
      vPitch = 0;
    }
    if (host.hasPointerCapture?.(e.pointerId)) host.releasePointerCapture(e.pointerId);
    wake();
  };
  const onLeave = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || dragging) return;
    hoverTilt = 0;
    wake();
  };
  /* Solo izquierda/derecha: arriba y abajo siguen siendo del scroll de la página */
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    vYaw += e.key === "ArrowLeft" ? -3.2 : 3.2;
    idle = 0;
    wake();
  };
  host.addEventListener("pointerdown", onDown);
  host.addEventListener("pointermove", onMove);
  host.addEventListener("pointerup", onUp);
  host.addEventListener("pointercancel", onUp);
  host.addEventListener("pointerleave", onLeave);
  host.addEventListener("keydown", onKey);

  /* Visibilidad: fuera de pantalla o en otra pestaña no se dibuja. */
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) wake();
    else if (raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  });
  io.observe(host);
  const onVisibility = () => {
    if (document.hidden && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    } else wake();
  };
  document.addEventListener("visibilitychange", onVisibility);

  const onContextLost = (e: Event) => {
    e.preventDefault();
    opts.onLost();
  };
  canvas.addEventListener("webglcontextlost", onContextLost);

  resize();
  wake();

  return {
    setAutoRotate(on) {
      autoOn = on;
      wake();
    },
    dispose() {
      disposed = true;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      host.removeEventListener("pointerdown", onDown);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerup", onUp);
      host.removeEventListener("pointercancel", onUp);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("keydown", onKey);
      delete host.dataset.dragging;
      geometry.dispose();
      faceMaterial.dispose();
      sideMaterial.dispose();
      texture.dispose();
      envTarget?.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
