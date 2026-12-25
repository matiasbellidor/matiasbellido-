// Arma las librerías de la landing /bellido-asesoramientos (public/bellido-asesoramientos/vendor): three r143 con solo
// lo que usa la escena, en un archivo, y Lenis minificado. No hace falta para el build: solo si cambia la versión o si
// la escena empieza a usar otra pieza de three (sumarla en ENTRY).
//   1. En una carpeta temporal: npm i three@0.143.0 lenis@1.3.23 rollup@4.71.1 @rollup/plugin-node-resolve@16.1.0 terser@5.51.4
//   2. node scripts/landing-vendor.mjs <carpeta temporal>
//   3. Anotar en vendor/README.md los hashes que imprime.
import { createHash } from "node:crypto";
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const from = path.resolve(process.argv[2] ?? ".");
const require = createRequire(path.join(from, "package.json"));
const load = (id) => import(pathToFileURL(require.resolve(id)));
const { rollup } = await load("rollup");
const { default: resolve } = await load("@rollup/plugin-node-resolve");
const { minify } = await load("terser");
const VENDOR = path.join(path.dirname(fileURLToPath(import.meta.url)), "../public/bellido-asesoramientos/vendor");

const ENTRY = `
export { AdditiveBlending, AmbientLight, BufferAttribute, BufferGeometry, Color, DirectionalLight, DoubleSide, Group, MathUtils, Mesh, PerspectiveCamera, PlaneGeometry, Points, Scene, ShaderMaterial, Vector2, Vector3, WebGL1Renderer, sRGBEncoding } from "three";
export { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
export { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
export { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
export { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
export { CopyShader } from "three/examples/jsm/shaders/CopyShader.js";
export { GammaCorrectionShader } from "three/examples/jsm/shaders/GammaCorrectionShader.js";
`;
const entry = { name: "entry", resolveId: (id) => (id === "entry" ? path.join(from, "entry.mjs") : null), load: (id) => (id === path.join(from, "entry.mjs") ? ENTRY : null) };

const TERSER = { module: true, ecma: 2018, compress: { passes: 2 }, mangle: true, format: { comments: /@license/ } };
const save = (file, code) => {
  fs.writeFileSync(path.join(VENDOR, file), code);
  console.log(createHash("sha256").update(code).digest("hex"), "", file, `(${(code.length / 1024).toFixed(0)} KB)`);
};

const bundle = await rollup({ input: "entry", plugins: [entry, resolve({ rootDir: from })], treeshake: { moduleSideEffects: false }, onwarn: () => {} });
const { output } = await bundle.generate({ format: "es" });
save("three/three-r143.min.js", (await minify(output[0].code, TERSER)).code);

const lenis = fs.readFileSync(path.join(from, "node_modules/lenis/dist/lenis.mjs"), "utf8");
save("lenis/lenis.min.js", (await minify(lenis, TERSER)).code);
