# Librerías de la landing /bellido-asesoramientos (servidas desde el sitio)

Antes se cargaban de unpkg sin verificación de integridad: si el CDN se
comprometía, podía inyectar código en la página. Ahora son archivos fijos,
armados con los paquetes de npm (que verifica la integridad contra el registro).

| Paquete | Versión | Licencia | Archivo |
|---|---|---|---|
| three | 0.143.0 | MIT (`three/LICENSE`) | `three/three-r143.min.js` |
| lenis | 1.3.23 | MIT (`lenis/LICENSE`) | `lenis/lenis.min.js` |

`three-r143.min.js` trae en un solo archivo las piezas que usa la escena: 102 KB
con gzip, contra 162 KB en 11 archivos que bajaba antes. `lenis.min.js` es
`lenis.mjs` minificado: 5 KB contra 8.

SHA-256 de los dos archivos:

```
865e34dd47aca0dcc160492dd0d162f256d5218d169c3101b982a3888c47724a  three/three-r143.min.js
054a421fe427c4357986f6dba9a19e009e54f8c4027a863f22dee287bc4be8d5  lenis/lenis.min.js
```

SHA-256 de los originales de npm (el de `three.module.js` coincide con el que
servía unpkg):

```
40b3df4b101aa9f01e51d691601c1a8ba584106bd8aa1672521e459bb511ce73  three/build/three.module.js
630aa9889dd07bd0e477585ffd3c627934783a3105e5813668b2a5630062fcff  lenis/dist/lenis.mjs
```

Para actualizarlos o verificarlos: los pasos están en `scripts/landing-vendor.mjs`
(con las mismas versiones salen archivos idénticos, byte por byte). Si la escena
empieza a usar otra pieza de three, hay que sumarla ahí y volver a armar el archivo.
three r143 es la versión que pide el spec (la escena usa `WebGL1Renderer` y
`outputEncoding`).
