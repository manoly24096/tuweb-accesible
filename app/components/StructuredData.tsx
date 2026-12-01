export default function StructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    // Mismo nombre que el Perfil de Empresa de Google y la página de Facebook.
    name: "Tu Web Accesible",
    alternateName: "tuweb-accesible.com",
    // Perfiles oficiales (Perfil de Empresa de Google + Facebook).
    sameAs: [
      "https://maps.app.goo.gl/fieSiEPkiWCWK9Wj9",
      "https://www.facebook.com/tuwebaccesible.pe",
    ],
    hasMap: "https://maps.app.goo.gl/fieSiEPkiWCWK9Wj9",
    description:
      "Agencia boutique de diseño web profesional en Perú. Creamos páginas web, apps y software con tecnología de alto rendimiento, sobre infraestructura de nivel enterprise.",
    url: "https://www.tuweb-accesible.com",
    telephone: "+51921773497",
    address: {
      "@type": "PostalAddress",
      addressCountry: "PE",
      addressRegion: "Lima",
    },
    areaServed: "PE",
    priceRange: "S/",
    serviceType: ["Diseño web", "Desarrollo de aplicaciones móviles", "Software a medida"],
    knowsLanguage: "es",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
