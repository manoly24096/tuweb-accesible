import type { Metadata } from "next";
import { breadcrumbSchema, socialMeta } from "../lib/seo";
import Image from "next/image";
import Link from "next/link";
import NombreProducto from "../components/NombreProducto";
import Navbar from "../components/Navbar";
import WhatsAppIcon from "../components/WhatsAppIcon";
import Footer from "../components/Footer";
import { products } from "../lib/products";

const TITLE = "Nosotros | Tu Web Accesible, agencia en Ventanilla, Callao";
const DESCRIPTION =
  "Somos Tu Web Accesible, agencia de webs y sistemas en Ventanilla, Callao, con productos propios como RestaurantSmart y AvisaPago. Conózcanos.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/nosotros" },
  ...socialMeta({ title: TITLE, description: DESCRIPTION, path: "/nosotros" }),
};

const whatsappUrl =
  "/whatsapp";

const breadcrumbs = breadcrumbSchema([
  { name: "Inicio", path: "/" },
  { name: "Nosotros", path: "/nosotros" },
]);

export default function NosotrosPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <Navbar />
      <main className="bg-surface dark:bg-surface-dark transition-colors duration-300">
        <section className="pt-28 pb-14 md:pt-36 md:pb-20 px-6">
          <div className="max-w-5xl mx-auto">
            <span className="block eyebrow text-primary mb-4">
              Agencia de webs y sistemas · Ventanilla, Callao
            </span>
            <h1 className="display-sm text-text dark:text-text-dark mb-6 max-w-3xl">Sobre nosotros</h1>
            <p className="text-lg md:text-xl text-text-soft dark:text-text-dark-soft leading-relaxed max-w-2xl">
              Somos un equipo de ingeniería con base en Perú que construye tecnología real para negocios reales, no plantillas genéricas.
            </p>
            {/* La página con más clics desde Google: la acción principal arriba, no solo al final. */}
            <div className="flex flex-col sm:flex-row gap-3 mt-10">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="press inline-flex items-center justify-center gap-2.5 min-h-12 px-6 rounded-2xl bg-wa text-wa-ink font-bold hover:bg-wa-hi shadow-lg shadow-wa/25"
              >
                <WhatsAppIcon />
                Escribirnos por WhatsApp
              </a>
              <Link
                href="/servicios"
                className="press inline-flex items-center justify-center gap-2 min-h-12 px-6 rounded-2xl font-semibold text-text dark:text-text-dark border border-border dark:border-border-dark hover:bg-surface-alt dark:hover:bg-surface-alt-dark"
              >
                Ver servicios <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-20 px-6 bg-surface-alt dark:bg-surface-alt-dark">
          <div className="max-w-5xl mx-auto [&>*]:max-w-3xl space-y-6">
            <span className="eyebrow text-primary">Nuestra historia</span>
            <h2 className="text-2xl font-bold text-text dark:text-text-dark mt-3 mb-2">
              De proyectos a medida a productos propios
            </h2>
            <p className="text-text-soft dark:text-text-dark-soft text-lg leading-relaxed">
              Nuestro equipo empezó construyendo webs y sistemas a medida para negocios peruanos: un restaurante que manejaba pedidos con cuadernos, un taller de autogas que necesitaba ordenar sus servicios,{" "}
              <Link href="/software/barberiasmart" className="text-primary font-semibold hover:underline">una barbería que coordinaba citas por grupos de WhatsApp</Link>.
            </p>
            <p className="text-text-soft dark:text-text-dark-soft text-lg leading-relaxed">
              Cada uno de esos proyectos resolvió un problema real y específico. Con el tiempo, notamos que los mismos problemas se repetían en otros negocios del mismo rubro, así que convertimos varios de esos sistemas a medida en productos propios, disponibles para cualquier negocio de Perú que los necesite.
            </p>
            <p className="text-text-soft dark:text-text-dark-soft text-lg leading-relaxed">
              Hoy operamos como una agencia boutique: seguimos construyendo software a medida cuando un negocio necesita algo específico, y seguimos manteniendo los productos que nacieron de ese trabajo. Trabajamos con infraestructura de nivel enterprise (Next.js, Vercel, Supabase) y entregamos propiedad total del código al finalizar cada proyecto.
            </p>
          </div>
        </section>

        <section className="py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <span className="eyebrow text-primary">Lo que hemos construido</span>
            <h2 className="text-2xl font-bold text-text dark:text-text-dark mt-3 mb-4">Nuestros productos</h2>
            <p className="text-text-soft dark:text-text-dark-soft text-lg leading-relaxed mb-10 max-w-3xl">
              Contamos cómo funcionan en nuestras guías sobre el{" "}
              <Link href="/blog/sistema-para-restaurantes-en-peru" className="text-primary font-semibold hover:underline">sistema de pedidos en línea para restaurantes</Link>
              {" "}y el{" "}
              <Link href="/blog/agentes-ia-whatsapp" className="text-primary font-semibold hover:underline">agente de IA para WhatsApp</Link>.
            </p>
            <div className="grid sm:grid-cols-2 gap-5">
              {products.map((p) => (
                <Link
                  key={p.slug}
                  href={`/software/${p.slug}`}
                  className="block rounded-2xl border border-border dark:border-border-dark p-6 bg-surface-alt dark:bg-surface-alt-dark hover:-translate-y-1 transition-transform"
                >
                  <span className="text-xs font-semibold text-primary">{p.tag}</span>
                  <p className="font-bold text-text dark:text-text-dark mt-2 mb-2 flex items-center gap-2.5 min-w-0">
                    {p.logo && <Image src={p.logo} alt={`Logo de ${p.name}`} width={32} height={32} className="shrink-0 rounded-lg" />}
                    <NombreProducto product={p} className="h-6 min-w-0 max-w-full object-contain object-left" />
                  </p>
                  <p className="text-sm text-text-soft dark:text-text-dark-soft leading-relaxed">{p.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 px-6 bg-surface-alt dark:bg-surface-alt-dark">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold text-text dark:text-text-dark mb-4">
              ¿Tiene un proyecto en mente?
            </h2>
            <p className="text-text-soft dark:text-text-dark-soft text-lg mb-8">
              Cuéntenos qué necesita y le proponemos una solución a su medida, sin compromiso.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="press inline-flex items-center justify-center gap-2.5 min-h-12 px-6 rounded-2xl bg-wa text-wa-ink font-bold hover:bg-wa-hi shadow-lg shadow-wa/25"
            >
              <WhatsAppIcon />
              Escribirnos por WhatsApp
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
