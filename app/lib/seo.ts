import type { Metadata } from "next";

export const SITE_URL = "https://www.tuweb-accesible.com";
export const BRAND = "Tu Web Accesible";

// En Next, un `openGraph` de página reemplaza por completo al del layout,
// así que cada página arma el suyo con imagen, sitio y locale incluidos.
export function socialMeta(opts: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  image?: { path: string; alt: string };
}): Pick<Metadata, "openGraph" | "twitter"> {
  const image = opts.image
    ? { url: `${SITE_URL}${opts.image.path}`, width: 1200, height: 630, alt: opts.image.alt }
    : { url: `${SITE_URL}/og-image.png`, width: 1200, height: 630 };
  return {
    openGraph: {
      title: opts.title,
      description: opts.description,
      url: `${SITE_URL}${opts.path}`,
      siteName: BRAND,
      locale: "es_PE",
      images: [image],
      ...(opts.type === "article"
        ? { type: "article", publishedTime: opts.publishedTime, modifiedTime: opts.modifiedTime }
        : { type: "website" }),
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
      images: [image.url],
    },
  };
}

export const ORGANIZATION = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organizacion`, // la misma entidad que StructuredData (ProfessionalService)
  name: BRAND,
  url: SITE_URL,
  logo: `${SITE_URL}/icon-512.png`,
} as const;

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path}`,
    })),
  };
}
