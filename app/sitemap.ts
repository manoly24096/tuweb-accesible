import type { MetadataRoute } from "next";
import { posts } from "./lib/posts";
import { products } from "./lib/products";

// Bump this when the homepage or blog index content actually changes —
// `new Date()` on every build made lastmod meaningless for crawlers.
const SITE_LAST_UPDATED = new Date("2026-12-20");
// Páginas /demos/...: cambiar cuando cambie su contenido (app/lib/demos.ts).
const DEMOS_LAST_UPDATED = new Date("2026-12-23");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://www.tuweb-accesible.com",
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://www.tuweb-accesible.com/servicios",
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: "https://www.tuweb-accesible.com/programas",
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: "https://www.tuweb-accesible.com/diseno-web-lima-callao",
      lastModified: new Date("2026-12-14"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: "https://www.tuweb-accesible.com/sistemas-y-apps-para-negocios",
      lastModified: new Date("2026-12-14"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: "https://www.tuweb-accesible.com/sistema-de-ventas-lima-callao",
      lastModified: new Date("2026-12-14"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: "https://www.tuweb-accesible.com/tarjetas-nfc-lima-callao",
      lastModified: new Date("2026-12-15"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: "https://www.tuweb-accesible.com/tienda-virtual-lima-callao",
      lastModified: new Date("2026-12-15"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: "https://www.tuweb-accesible.com/contacto",
      lastModified: new Date("2026-12-15"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.tuweb-accesible.com/nosotros",
      lastModified: new Date("2026-12-09"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.tuweb-accesible.com/blog",
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...posts.map((post) => ({
      url: `https://www.tuweb-accesible.com/blog/${post.slug}`,
      lastModified: new Date(post.updated ?? post.date),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...products.map((product) => ({
      url: `https://www.tuweb-accesible.com/software/${product.slug}`,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    // Páginas en vivo de cada programa (se indexan desde el 15 dic 2026).
    ...products
      .filter((product) => product.demoUrl)
      .map((product) => ({
        url: `https://www.tuweb-accesible.com${product.demoUrl}`,
        lastModified: DEMOS_LAST_UPDATED,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
  ];
}
