import type { Metadata } from "next";
import Link from "next/link";
import { socialMeta, breadcrumbSchema, ORGANIZATION, SITE_URL } from "../lib/seo";
import Navbar from "../components/Navbar";
import WhatsAppIcon from "../components/WhatsAppIcon";
import Footer from "../components/Footer";
import Ejemplos from "../components/Ejemplos";
import Resenas from "../components/Resenas";

// Página pensada para las búsquedas "sistema de ventas", "punto de venta" y
// "sistema para bodega" en Lima y Callao. Lo que ofrece sale de BodegaSmart (lib/products.ts).
const PATH = "/sistema-de-ventas-lima-callao";
const TITLE = "Sistema de ventas y punto de venta en Lima y Callao | Tu Web Accesible";
const DESCRIPTION =
  "Sistema de ventas y punto de venta para bodegas y negocios de Lima y Callao: cobre con la cámara del celular, en efectivo, Yape o Plin, controle su inventario y vea su ganancia real.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  ...socialMeta({ title: TITLE, description: DESCRIPTION, path: PATH }),
};

const whatsappUrl = "/whatsapp?tema=ventas";

const incluye = [
  {
    name: "Cobro en 2 o 3 toques",
    detail:
      "La cámara del celular funciona como escáner de código de barras, y puede cobrar en efectivo, Yape o Plin. No necesita comprar una lectora.",
  },
  {
    name: "Cada vendedora con su celular",
    detail:
      "Cada vendedora cobra desde su propio celular, sin hacer cola en un solo punto de venta en hora punta.",
  },
  {
    name: "Funciona sin internet",
    detail:
      "Si se cae el internet, puede seguir vendiendo. Las ventas se guardan y se sincronizan solas cuando vuelve la conexión, sin duplicarse.",
  },
  {
    name: "Inventario de sala y almacén",
    detail:
      "Stock separado por ubicación, con aviso de lo que se está acabando, productos por vencer en los próximos 7 días y registro de merma.",
  },
  {
    name: "Compras y cierre de turno",
    detail:
      "Registre la factura del proveedor y vea el margen de cada producto. Cada vendedora cierra su turno con su propio arqueo.",
  },
  {
    name: "Ganancia real para la dueña",
    detail:
      "Un panel solo para la dueña con la ganancia neta, la rentabilidad y qué reponer. Las vendedoras no lo ven.",
  },
];

const preguntas = [
  {
    q: "¿Qué es un sistema de ventas o punto de venta?",
    a: "Es el programa donde registra cada venta, controla su caja y su inventario y ve cuánto gana, en lugar de usar cuaderno o Excel.",
  },
  {
    q: "¿Necesito una lectora de códigos de barras o una computadora?",
    a: "No. La cámara del celular funciona como escáner, y cada vendedora cobra desde su propio celular.",
  },
  {
    q: "¿Funciona en el celular o en la computadora?",
    a: "En los dos. Funciona en la web, desde el navegador del celular o de la computadora, y si lo prefiere también se lo podemos entregar como app para Android.",
  },
  {
    q: "¿Puedo cobrar con Yape y Plin?",
    a: "Sí. Puede registrar cobros en efectivo, Yape y Plin, y verlos separados en el cierre de turno.",
  },
  {
    q: "¿Qué pasa si se cae el internet?",
    a: "Puede seguir vendiendo. Las ventas se guardan en el celular y se sincronizan solas cuando vuelve la conexión, sin duplicarse.",
  },
  {
    q: "¿Sirve solo para bodegas?",
    a: "Nació en una bodega de barrio y está pensado para bodegas y tiendas pequeñas. Si su negocio es otro rubro, tenemos sistemas para restaurantes, talleres, barberías y car wash, o lo adaptamos a su forma de trabajar.",
  },
  {
    q: "¿Cuánto cuesta el sistema de ventas?",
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
  name: "Sistema de ventas y punto de venta",
  serviceType: "Sistema de ventas",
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
  { name: "Sistema de ventas en Lima y Callao", path: PATH },
]);

export default function SistemaDeVentasPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <Navbar />
      <main className="bg-surface dark:bg-surface-dark transition-colors duration-300">
        <section className="pt-28 pb-14 md:pt-36 md:pb-20 px-6">
          <div className="max-w-5xl mx-auto">
            <span className="block eyebrow text-primary mb-4">Sistema de ventas · Lima y Callao</span>
            <h1 className="display-sm text-text dark:text-text-dark mb-6 max-w-3xl">
              Sistema de ventas para bodegas y negocios en Lima y Callao
            </h1>
            <p className="text-lg md:text-xl text-text-soft dark:text-text-dark-soft leading-relaxed max-w-2xl">
              Un punto de venta en el celular de cada vendedora: cobre en 2 o 3 toques con la cámara, controle
              su inventario y vea su ganancia real, aunque se caiga el internet.
            </p>
            <div className="mt-10">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-ubicacion="ventas-inicio"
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
              Qué hace nuestro sistema de ventas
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
                data-ubicacion="ventas-incluye"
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
            <span className="eyebrow text-primary">Punto de venta para su bodega</span>
            <h2 className="text-2xl font-bold text-text dark:text-text-dark mt-3 mb-6">
              Hecho en una bodega real
            </h2>
            <div className="space-y-5 text-lg text-text-soft dark:text-text-dark-soft leading-relaxed">
              <p>
                Nuestro sistema de ventas nació en una bodega de barrio que tenía un punto de venta con lectora y
                computadora, pero no lo usaba: en hora punta registrar la venta tomaba más tiempo que cobrar al ojo.
                Por eso lo diseñamos para cobrar rápido desde el celular. Vea todos los detalles en{" "}
                <Link href="/software/bodegasmart" className="text-primary font-semibold hover:underline">BodegaSmart</Link>.
              </p>
              <p>
                ¿Todavía lleva las ventas en cuaderno o Excel? Lea{" "}
                <Link href="/blog/cuaderno-excel-o-sistema-para-bodega" className="text-primary font-semibold hover:underline">
                  cuándo conviene pasar a un sistema
                </Link>
                . Y si necesita otro tipo de sistema, vea nuestros{" "}
                <Link href="/sistemas-y-apps-para-negocios" className="text-primary font-semibold hover:underline">
                  sistemas y apps para negocios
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
              Sistema de ventas para negocios en todo Lima y Callao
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
              Preguntas sobre el sistema de ventas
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
              ¿Conversamos sobre las ventas de su negocio?
            </h2>
            <p className="text-text-soft dark:text-text-dark-soft text-lg mb-8">
              Cuéntenos cómo vende hoy y le mostramos cómo funcionaría en su negocio.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-ubicacion="ventas-final"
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
