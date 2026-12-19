import type { Metadata } from "next";
import { breadcrumbSchema, socialMeta } from "../lib/seo";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Software from "../components/Software";
import { products } from "../lib/products";

// Lista completa de programas (19 dic 2026): el inicio muestra solo los destacados
// y enlaza aquí con "Ver los N programas".
const TITLE = "Programas para negocios en Lima y Callao | Tu Web Accesible";
const DESCRIPTION =
  "Sistemas propios para restaurantes, talleres, car wash, barberías, bodegas, conductores y facturación electrónica, listos para negocios de Lima y Callao.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/programas" },
  ...socialMeta({ title: TITLE, description: DESCRIPTION, path: "/programas" }),
};

const breadcrumbs = breadcrumbSchema([
  { name: "Inicio", path: "/" },
  { name: "Programas", path: "/programas" },
]);

const lista = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Programas de Tu Web Accesible",
  itemListElement: products.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: p.name,
    url: `https://www.tuweb-accesible.com/software/${p.slug}`,
  })),
};

export default function ProgramasPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumbs, lista]) }} />
      <Navbar />
      <main className="bg-surface dark:bg-surface-dark transition-colors duration-300">
        <section className="pt-28 md:pt-36 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="max-w-2xl">
            <span className="eyebrow text-primary">Programas</span>
            <h1 className="display-sm text-text dark:text-text-dark mt-3">
              Programas para negocios en Lima y Callao
            </h1>
            <p className="text-text-soft dark:text-text-dark-soft text-lg mt-5 leading-relaxed">
              Cada sistema nació resolviendo la operación diaria de un negocio real, y hoy está disponible para cualquier negocio de su rubro. Elija el suyo y vea cómo funciona.
            </p>
            </div>
          </div>
        </section>
        <Software conEncabezado={false} />
      </main>
      <Footer />
    </>
  );
}
