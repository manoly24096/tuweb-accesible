import type { Metadata } from "next";
import Link from "next/link";
import { socialMeta, breadcrumbSchema, ORGANIZATION, SITE_URL } from "../lib/seo";
import Navbar from "../components/Navbar";
import WhatsAppIcon from "../components/WhatsAppIcon";
import Footer from "../components/Footer";
import Ejemplos from "../components/Ejemplos";
import Resenas from "../components/Resenas";

// Página pensada para las búsquedas "sistema de ventas", "software a medida" y
// "desarrollo de aplicaciones" para negocios en Lima y Callao.
const PATH = "/sistemas-y-apps-para-negocios";
const TITLE = "Sistemas y apps para negocios en Lima y Callao | Tu Web Accesible";
const DESCRIPTION =
  "Sistema de ventas, software a medida y aplicaciones móviles para negocios de Lima y Callao: caja, inventario, pedidos y facturación electrónica. El código queda a su nombre.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  ...socialMeta({ title: TITLE, description: DESCRIPTION, path: PATH }),
};

const whatsappUrl = "/whatsapp";

const incluye = [
  {
    name: "Sistema de ventas y caja",
    detail:
      "Registre cada venta desde la computadora, la tablet o el celular, con apertura y cierre de caja y cobros en efectivo, Yape, Plin o tarjeta.",
  },
  {
    name: "Inventario y stock",
    detail:
      "Sepa qué tiene, qué se vende más y qué se está acabando, con alertas antes de quedarse sin producto.",
  },
  {
    name: "Facturación electrónica",
    detail:
      "Boletas y facturas electrónicas enviadas a SUNAT desde el mismo sistema de ventas, sin pasar las ventas a mano a otro programa.",
  },
  {
    name: "Pedidos y citas",
    detail:
      "Pedidos por WhatsApp, delivery, reservas o citas con su equipo, todo en un solo lugar y sin cuaderno.",
  },
  {
    name: "Aplicación móvil",
    detail:
      "El mismo sistema funciona en la web y como app para Android (próximamente para iPhone), para que usted y su equipo lo usen desde el celular.",
  },
  {
    name: "Reportes del negocio",
    detail:
      "Ventas del día, ganancias, productos más vendidos y rendimiento de su equipo, con números reales y no estimados.",
  },
];

const preguntas = [
  {
    q: "¿Qué es un sistema de ventas para negocios?",
    a: "Es un programa donde registra cada venta, controla su caja y su inventario y ve sus reportes, en lugar de usar cuaderno o Excel. Puede incluir facturación electrónica, pedidos y citas.",
  },
  {
    q: "¿Hacen software a medida o tienen sistemas listos?",
    a: "Las dos cosas. Tenemos sistemas listos para restaurantes, talleres, barberías, car wash y bodegas, que adaptamos a su negocio. Si su operación es distinta, desarrollamos un software a medida.",
  },
  {
    q: "¿El sistema funciona en el celular?",
    a: "Sí. Funciona en la computadora, la tablet y el celular, con los mismos datos en todos. La app es para Android; la versión para iPhone llega próximamente.",
  },
  {
    q: "¿Atienden negocios fuera de Lima y Callao?",
    a: "Sí. Estamos en Lima y trabajamos con negocios de todo el Perú: la conversación, los avances y la entrega se hacen por WhatsApp y videollamada.",
  },
  {
    q: "¿Cuánto cuesta un sistema para mi negocio?",
    a: "Depende de lo que su negocio necesite, así que preferimos conversarlo. Escríbanos por WhatsApp y le enviamos una propuesta a medida sin compromiso.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: preguntas.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Sistemas y aplicaciones para negocios",
  serviceType: "Software a medida",
  url: `${SITE_URL}${PATH}`,
  description: DESCRIPTION,
  provider: ORGANIZATION,
  areaServed: [
    { "@type": "City", name: "Lima" },
    { "@type": "City", name: "Callao" },
  ],
};

const breadcrumbs = breadcrumbSchema([
  { name: "Inicio", path: "/" },
  { name: "Servicios", path: "/servicios" },
  { name: "Sistemas y apps para negocios", path: PATH },
]);

export default function SistemasAppsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <Navbar />
      <main className="bg-surface dark:bg-surface-dark transition-colors duration-300">
        <section className="pt-28 pb-14 md:pt-36 md:pb-20 px-6">
          <div className="max-w-5xl mx-auto">
            <span className="block eyebrow text-primary mb-4">Sistemas y apps · Lima y Callao</span>
            <h1 className="display-sm text-text dark:text-text-dark mb-6 max-w-3xl">
              Sistemas y apps para negocios en Lima y Callao
            </h1>
            <p className="text-lg md:text-xl text-text-soft dark:text-text-dark-soft leading-relaxed max-w-2xl">
              Sistema de ventas, inventario, facturación electrónica y aplicaciones móviles para negocios de
              Lima y Callao. Deje el cuaderno y el Excel, y vea su negocio desde el celular.
            </p>
            <div className="mt-10">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-ubicacion="sistemas-inicio"
                className="press inline-flex items-center justify-center gap-2.5 min-h-12 px-6 rounded-2xl bg-wa text-wa-ink font-bold hover:bg-wa-hi shadow-lg shadow-wa/25"
              >
                <WhatsAppIcon />
                Contar qué necesita mi negocio
              </a>
            </div>
          </div>
        </section>

        <section className="py-20 px-6 bg-surface-alt dark:bg-surface-alt-dark">
          <div className="max-w-5xl mx-auto">
            <span className="eyebrow text-primary">Qué incluye</span>
            <h2 className="text-2xl font-bold text-text dark:text-text-dark mt-3 mb-10">
              Qué puede hacer su sistema
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {incluye.map((s) => (
                <div
                  key={s.name}
                  className="rounded-2xl border border-border dark:border-border-dark p-6 bg-surface dark:bg-surface-dark card-shadow"
                >
                  <h3 className="font-bold text-text dark:text-text-dark mb-2">{s.name}</h3>
                  <p className="text-sm text-text-soft dark:text-text-dark-soft leading-relaxed">{s.detail}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-ubicacion="sistemas-incluye"
                className="press inline-flex items-center justify-center gap-2.5 min-h-12 px-6 rounded-2xl bg-wa text-wa-ink font-bold hover:bg-wa-hi shadow-lg shadow-wa/25"
              >
                <WhatsAppIcon />
                Quiero un sistema así
              </a>
              <span className="text-sm text-text-soft dark:text-text-dark-soft">
                Le respondemos por WhatsApp y le enviamos una propuesta sin compromiso.
              </span>
            </div>
          </div>
        </section>

        <Ejemplos />

        <section className="py-20 px-6 bg-surface-alt dark:bg-surface-alt-dark">
          <div className="max-w-5xl mx-auto [&>*]:max-w-3xl">
            <span className="eyebrow text-primary">A medida o listo</span>
            <h2 className="text-2xl font-bold text-text dark:text-text-dark mt-3 mb-6">
              Software a medida o un sistema listo para su rubro
            </h2>
            <div className="space-y-5 text-lg text-text-soft dark:text-text-dark-soft leading-relaxed">
              <p>
                Si su negocio es un restaurante, un taller, una barbería, un car wash o una bodega, quizá no necesite
                empezar desde cero: tenemos sistemas listos que nacieron en negocios reales y se adaptan al suyo.
                Vea el de{" "}
                <Link href="/software/restaurantsmart" className="text-primary font-semibold hover:underline">restaurantes</Link>,{" "}
                <Link href="/software/tallersmart" className="text-primary font-semibold hover:underline">talleres</Link>,{" "}
                <Link href="/software/barberiasmart" className="text-primary font-semibold hover:underline">barberías</Link>,{" "}
                <Link href="/software/controlwash" className="text-primary font-semibold hover:underline">car wash</Link>{" "}
                o{" "}
                <Link href="/software/bodegasmart" className="text-primary font-semibold hover:underline">bodegas</Link>.
                Si lo que busca es cobrar y controlar su stock, vea nuestro{" "}
                <Link href="/sistema-de-ventas-lima-callao" className="text-primary font-semibold hover:underline">sistema de ventas</Link>.
              </p>
              <p>
                Si su forma de trabajar es distinta, desarrollamos un software a medida. Primero entendemos cómo opera
                hoy su negocio y luego construimos solo lo que necesita. Más detalle en{" "}
                <Link href="/blog/software-a-medida-para-empresas" className="text-primary font-semibold hover:underline">
                  software a medida para empresas
                </Link>{" "}
                y en{" "}
                <Link href="/servicios" className="text-primary font-semibold hover:underline">
                  todos nuestros servicios
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        <Resenas />

        <section className="py-20 px-6 bg-surface-alt dark:bg-surface-alt-dark">
          <div className="max-w-5xl mx-auto">
            <span className="eyebrow text-primary">Dónde atendemos</span>
            <h2 className="text-2xl font-bold text-text dark:text-text-dark mt-3 mb-4">
              Sistemas para negocios en todo Lima y Callao
            </h2>
            <p className="text-text-soft dark:text-text-dark-soft max-w-3xl">
              Trabajamos con negocios de todo Lima y Callao. Todo el proceso se hace por
              WhatsApp y videollamada, así que no importa en qué distrito esté su negocio.
            </p>
          </div>
        </section>

        <section className="py-20 px-6">
          <div className="max-w-5xl mx-auto [&>*]:max-w-3xl">
            <span className="eyebrow text-primary">Preguntas frecuentes</span>
            <h2 className="text-2xl font-bold text-text dark:text-text-dark mt-3 mb-8">
              Preguntas sobre los sistemas para su negocio
            </h2>
            <div className="space-y-3">
              {preguntas.map((f) => (
                <details
                  key={f.q}
                  className="group rounded-2xl border border-border dark:border-border-dark bg-surface dark:bg-surface-dark p-5"
                >
                  <summary className="cursor-pointer list-none flex items-start justify-between gap-4 font-semibold text-text dark:text-text-dark">
                    <h3 className="text-base">{f.q}</h3>
                    <span aria-hidden className="text-primary transition-transform group-open:rotate-45 text-xl leading-none">+</span>
                  </summary>
                  <p className="mt-3 text-text-soft dark:text-text-dark-soft leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 px-6 bg-surface-alt dark:bg-surface-alt-dark">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold text-text dark:text-text-dark mb-4">
              ¿Conversamos sobre el sistema de su negocio?
            </h2>
            <p className="text-text-soft dark:text-text-dark-soft text-lg mb-8">
              Cuéntenos cómo trabaja hoy y le proponemos un sistema a su medida.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-ubicacion="sistemas-final"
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
