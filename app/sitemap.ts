import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/* Páginas públicas del sitio. La guía privada queda afuera. */
export default function sitemap(): MetadataRoute.Sitemap {
  const routes: { path: string; priority: number }[] = [
    { path: "", priority: 1 },
    { path: "/bellido-asesoramientos", priority: 0.8 },
    { path: "/fitness", priority: 0.8 },
    { path: "/educativo", priority: 0.8 },
  ];
  return routes.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority,
  }));
}
