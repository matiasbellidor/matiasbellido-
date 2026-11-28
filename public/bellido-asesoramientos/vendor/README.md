# Librerías de la landing /bellido-asesoramientos (servidas desde el sitio)

Antes se cargaban de unpkg sin verificación de integridad: si el CDN se
comprometía, podía inyectar código en la página. Ahora son copias fijas,
bajadas con `npm pack` (npm verifica la integridad contra el registro) el
2026-11-27. Solo están los archivos que usa la página.

| Paquete | Versión | Licencia |
|---|---|---|
| three | 0.143.0 | MIT (`three/LICENSE`) |
| lenis | 1.3.23 | MIT (`lenis/LICENSE`) |

SHA-256 (el de `three.module.js` coincide con el que servía unpkg):

```
630aa9889dd07bd0e477585ffd3c627934783a3105e5813668b2a5630062fcff  lenis/lenis.mjs
40b3df4b101aa9f01e51d691601c1a8ba584106bd8aa1672521e459bb511ce73  three/build/three.module.js
fc805d8be6d9d591ed7b6b1cf0f7e64194c45f69ac1914bdec7c48c1802e2939  three/examples/jsm/controls/OrbitControls.js
d234b0aac31e178b0dedb57d30911c2ed0635ea3b88b3ba114dc7de7b509cae6  three/examples/jsm/postprocessing/EffectComposer.js
7d5e7e930f4662140d7eb81e78e72a2d872ceb1e990c7c05d0acc590c46cc307  three/examples/jsm/postprocessing/MaskPass.js
2f723c730a3623904c11a73de09b8413181723e4cda307e042211bfc2a9d5664  three/examples/jsm/postprocessing/Pass.js
f53c0480c46cdb94c9c5b2f35599ac7e4578e9cbd80bff0341d274742452c9b9  three/examples/jsm/postprocessing/RenderPass.js
4161770e1b7ea3e98407ec749af5aafc811e2d95be494b123f607c3b95953246  three/examples/jsm/postprocessing/ShaderPass.js
06ca8c419547a2c5998f65b64c4e0e4a4ca072b4cd76e4ffd94a7c620c566acb  three/examples/jsm/postprocessing/UnrealBloomPass.js
456bf0b9a8f25deda6bf24cff93a82fa209099bd70da0761e340f869c3b3d8cf  three/examples/jsm/shaders/CopyShader.js
1af999a97233e1d442ff983d6fc8fc2cc17c351736cc9733957dae2cd24497e6  three/examples/jsm/shaders/GammaCorrectionShader.js
57de46c2601ab4f14697608d0825eb0db6d53eae0614365e9ffc90de188790c2  three/examples/jsm/shaders/LuminosityHighPassShader.js
```

## three.module.min.js

La página carga `three/build/three.module.min.js`: el mismo `three.module.js` de arriba
minificado el 2026-11-28 con el terser que trae Next (`node_modules/next/dist/compiled/terser`,
opciones `module: true, ecma: 2018, compress: { passes: 2 }, mangle: true`, conservando el
comentario `@license`). Pesa 603 KB (152 KB con gzip) contra 1,16 MB (237 KB con gzip) y el
celular tarda menos en leerlo. El original queda para poder verificarlo contra npm.

```
09fc2f4087deae9ee4c1db5766fa0d3c574d878b13e3c560a98ec7764c0128e1  three/build/three.module.min.js
```

Para actualizar: `npm pack three@<versión> lenis@<versión>`, copiar los mismos
archivos, volver a minificar `three.module.js` y volver a anotar los hashes.
three r143 es la versión que pide el spec (la escena usa `WebGL1Renderer` y
`outputEncoding`).
