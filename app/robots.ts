import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/* La guía privada no se lista acá a propósito: robots.txt es público y nombrarla la anunciaría. Ya tiene noindex y
   da 404 sin la cookie. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
