const path = require("path");

const STATIC_CACHE = [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }];

/** @type {import('next').NextConfig} */
const nextConfig = {
  // El build no corre tsc ni ESLint: `npx tsc --noEmit` se corre a mano
  typescript: { ignoreBuildErrors: true },
  eslint: { ignoreDuringBuilds: true },
  images: {
    formats: ["image/avif", "image/webp"],
    // Acotados a los anchos reales del layout: menos variantes por imagen.
    // 512: escalón intermedio para la foto del Hero y las tarjetas.
    deviceSizes: [360, 414, 512, 640, 768, 1024, 1280, 1920],
    imageSizes: [56, 96, 112, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  // Saca del JS la miniatura borrosa que Next guarda junto a cada imagen importada (el porqué, en el loader). La única
  // que se usa es la de profile.webp, con placeholder="blur" en el hero de /educativo: para usar "blur" en otra imagen
  // hay que exceptuarla acá (si falta, el dev avisa con un error).
  webpack(config) {
    config.module.rules.push({
      test: /\.(png|jpe?g|webp|avif)$/i,
      exclude: path.join(__dirname, "public/projects/Imagenes/profile.webp"),
      enforce: "post",
      loader: path.join(__dirname, "scripts/sin-miniatura.cjs"),
    });
    return config;
  },
  // /bellido-asesoramientos es una página estática de un solo archivo
  // (public/bellido-asesoramientos/index.html). Va en beforeFiles para ganarle al
  // hub en React de app/bellido-asesoramientos/page.tsx, que queda de respaldo:
  // sacando este rewrite vuelve. La guía privada (/bellido-asesoramientos/founder),
  // la API del candado y la imagen OG siguen saliendo de app/.
  // Sin el encabezado "X-Powered-By: Next.js" (no anuncia la tecnología)
  poweredByHeader: false,
  // Encabezados de seguridad en todo el sitio: sin rastreo de tipo de archivo,
  // referer recortado a otros sitios, nadie puede meter el sitio en un iframe
  // ajeno (clickjacking, por ejemplo sobre la ventana del PIN) y sin acceso a
  // cámara, micrófono ni ubicación.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
        ],
      },
      // Archivos fijos que el navegador pide directo (fuentes, íconos, three.js, Lenis y la B de
      // la landing, la B de la intro y el logo de Arcos Dorados). Sin hash en el nombre, así que no van "immutable":
      // una semana de caché y, vencida, el navegador usa la copia guardada mientras
      // revalida. Antes se revalidaban en cada visita (max-age=0), una ida y vuelta más por
      // archivo en el celular.
      { source: "/bellido-asesoramientos/:dir(fonts|img|vendor)/:path*", headers: STATIC_CACHE },
      { source: "/fitness/fonts/:path*", headers: STATIC_CACHE },
      { source: "/fonts/:path*", headers: STATIC_CACHE },
      { source: "/bellido-b.webp", headers: STATIC_CACHE },
      { source: "/logo-icon.png", headers: STATIC_CACHE },
      { source: "/projects/Imagenes/arcosdorados.svg", headers: STATIC_CACHE },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [{ source: "/bellido-asesoramientos", destination: "/bellido-asesoramientos/index.html" }],
    };
  },
};

module.exports = nextConfig;
