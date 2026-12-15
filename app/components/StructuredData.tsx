import { HORARIO_SCHEMA } from "../lib/contacto";

export default function StructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService", // tipo de LocalBusiness (y de Organization)
    // Mismo @id que ORGANIZATION (lib/seo.ts): autor y editor del blog apuntan a esta entidad.
    "@id": "https://www.tuweb-accesible.com/#organizacion",
    // Mismo nombre que el Perfil de Empresa de Google y la página de Facebook.
    name: "Tu Web Accesible",
    alternateName: "tuweb-accesible.com",
    // Perfiles oficiales (Perfil de Empresa de Google, Facebook y TikTok).
    sameAs: [
      "https://maps.app.goo.gl/fieSiEPkiWCWK9Wj9",
      "https://www.facebook.com/tuwebaccesible.pe",
      "https://www.tiktok.com/@tuwebaccesible",
    ],
    hasMap: "https://maps.app.goo.gl/fieSiEPkiWCWK9Wj9",
    description:
      "Agencia de apps, sistemas y páginas web para negocios de Lima y Callao, con base en Ventanilla. Creamos webs y sistemas rápidos y seguros, y el código queda a nombre del cliente.",
    url: "https://www.tuweb-accesible.com",
    logo: "https://www.tuweb-accesible.com/icon-512.png",
    image: "https://www.tuweb-accesible.com/og-image.png",
    telephone: "+51921773497",
    address: {
      "@type": "PostalAddress",
      addressCountry: "PE",
      addressRegion: "Callao",
      addressLocality: "Ventanilla",
    },
    areaServed: [
      { "@type": "City", name: "Lima" },
      { "@type": "City", name: "Callao" },
    ],
    priceRange: "S/",
    openingHoursSpecification: HORARIO_SCHEMA,
    serviceType: ["Diseño web", "Desarrollo de aplicaciones móviles", "Software a medida", "Sistemas para negocios", "Facturación electrónica"],
    knowsLanguage: "es",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
