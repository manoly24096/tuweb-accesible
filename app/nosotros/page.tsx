import type { Metadata } from "next";
import { socialMeta } from "../lib/seo";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { products } from "../lib/products";

const TITLE = "Nosotros | Tu Web Accesible, ingeniería digital en Perú";
const DESCRIPTION =
  "Somos una agencia boutique peruana que construye software real: de proyectos a medida a productos como RestaurantSmart y TallerSmart.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/nosotros" },
  ...socialMeta({ title: TITLE, description: DESCRIPTION, path: "/nosotros" }),
};

const whatsappUrl =
  "/whatsapp";

export default function NosotrosPage() {
  return (
    <>
      <Navbar />
      <main className="bg-surface dark:bg-surface-dark transition-colors duration-300">
        <section className="relative pt-40 pb-20 md:pt-48 md:pb-28 px-6 overflow-hidden">
          <div aria-hidden className="pointer-events-none absolute top-[-14rem] left-1/2 -translate-x-1/2 w-[46rem] h-[46rem] rounded-full gradient-orb" />
          <div className="max-w-3xl mx-auto relative text-center">
            <span className="inline-block text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full mb-6">
              Agencia boutique · Lima, Perú
            </span>
            <h1 className="display-sm text-text dark:text-text-dark mb-6">Sobre nosotros</h1>
            <p className="text-lg md:text-xl text-text-soft dark:text-text-dark-soft leading-relaxed">
              Somos un equipo de ingeniería con base en Perú que construye tecnología real para negocios reales, no plantillas genéricas.
            </p>
          </div>
        </section>

        <section className="py-20 px-6 bg-surface-alt dark:bg-surface-alt-dark">
          <div className="max-w-3xl mx-auto space-y-6">
            <span className="eyebrow text-primary">Nuestra historia</span>
            <h2 className="text-2xl font-bold text-text dark:text-text-dark mt-3 mb-2">
              De proyectos a medida a productos propios
            </h2>
            <p className="text-text-soft dark:text-text-dark-soft text-lg leading-relaxed">
              Nuestro equipo empezó construyendo webs y sistemas a medida para negocios peruanos: un restaurante que manejaba pedidos con cuadernos, un taller de autogas que necesitaba ordenar sus servicios, una barbería que coordinaba citas por grupos de WhatsApp.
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
            <h2 className="text-2xl font-bold text-text dark:text-text-dark mt-3 mb-10">Nuestros productos</h2>
            <div className="grid sm:grid-cols-2 gap-5">
              {products.map((p) => (
                <Link
                  key={p.slug}
                  href={`/software/${p.slug}`}
                  className="block rounded-2xl border border-border dark:border-border-dark p-6 bg-surface-alt dark:bg-surface-alt-dark hover:-translate-y-1 transition-transform"
                >
                  <span className="text-xs font-semibold text-primary">{p.tag}</span>
                  <p className="font-bold text-text dark:text-text-dark mt-1 mb-2">{p.name}</p>
                  <p className="text-sm text-text-soft dark:text-text-dark-soft leading-relaxed">{p.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 px-6 bg-surface-alt dark:bg-surface-alt-dark">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-text dark:text-text-dark mb-4">
              ¿Conversamos sobre su negocio?
            </h2>
            <p className="text-text-soft dark:text-text-dark-soft text-lg mb-8">
              Una consultoría técnica de 30 minutos con nuestro equipo, sin compromiso.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="press inline-flex items-center gap-2 bg-primary text-primary-ink font-semibold px-7 py-4 rounded-full hover:bg-primary-hi shadow-lg shadow-primary/25"
            >
              Escribir por WhatsApp
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
