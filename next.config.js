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
  // /bellido-asesoramientos es una página estática de un solo archivo
  // (public/bellido-asesoramientos/index.html). Va en beforeFiles para ganarle al
  // hub en React de app/bellido-asesoramientos/page.tsx, que queda de respaldo:
  // sacando este rewrite vuelve. La guía privada (/bellido-asesoramientos/founder),
  // la API del candado y la imagen OG siguen saliendo de app/.
  async rewrites() {
    return {
      beforeFiles: [{ source: "/bellido-asesoramientos", destination: "/bellido-asesoramientos/index.html" }],
    };
  },
};

module.exports = nextConfig;
