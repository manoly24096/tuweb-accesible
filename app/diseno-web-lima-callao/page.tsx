import type { Metadata } from "next";
import Link from "next/link";
import { socialMeta, breadcrumbSchema, ORGANIZATION, SITE_URL } from "../lib/seo";
import Navbar from "../components/Navbar";
import WhatsAppIcon from "../components/WhatsAppIcon";
import Footer from "../components/Footer";
import Ejemplos from "../components/Ejemplos";
import Resenas from "../components/Resenas";

// Página pensada para las búsquedas "diseño web" / "diseño de páginas web"
// en Lima, Callao y Ventanilla. Mantener la frase exacta en title, H1 y texto.
const PATH = "/diseno-web-lima-callao";
const TITLE = "Diseño de páginas web en Lima y Callao | Tu Web Accesible";
const DESCRIPTION =
  "Diseño web para negocios de Lima y Callao, desde Ventanilla: páginas rápidas en celular, con botón a WhatsApp y listas para Google. El código queda a su nombre.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  ...socialMeta({ title: TITLE, description: DESCRIPTION, path: PATH }),
};

const whatsappUrl = "/whatsapp";

const incluye = [
  {
    name: "Diseño a medida, no una plantilla",
    detail:
      "Diseñamos la página web alrededor de su negocio: sus productos, sus fotos y la forma en que sus clientes le escriben.",
  },
  {
    name: "Rápida en cualquier celular",
    detail:
      "La mayoría de sus clientes la abrirá desde el celular. La diseñamos primero para el celular y luego para la computadora.",
  },
  {
    name: "Botón directo a WhatsApp",
    detail:
      "Cada página lleva a una conversación por WhatsApp con un mensaje ya armado, para que el cliente le escriba sin pasos de más.",
  },
  {
    name: "Lista para aparecer en Google",
    detail:
      "Títulos, descripciones, mapa del sitio y datos de su negocio preparados desde el primer día para que Google la encuentre.",
  },
  {
    name: "Dominio y conexión segura",
    detail:
      "Le ayudamos con su dirección web (.com o .pe) y la publicamos con conexión segura (HTTPS).",
  },
  {
    name: "Todo queda a su nombre",
    detail:
      "Al terminar le entregamos el código y el acceso al alojamiento. Puede seguir con nosotros o con quien usted elija.",
  },
];

const zonas = ["Ventanilla", "Callao", "Los Olivos", "San Martín de Porres", "Comas", "Puente Piedra", "Lima Cercado", "Todo Lima"];

const preguntas = [
  {
    q: "¿Hacen diseño web para negocios pequeños?",
    a: "Sí. Trabajamos sobre todo con negocios de Lima y Callao: restaurantes, talleres, barberías, car wash, bodegas y tiendas que venden por redes. Si una web sencilla basta, se lo decimos.",
  },
  {
    q: "¿Cuánto tiempo toma diseñar mi página web?",
    a: "Una web de presentación suele tomar entre 5 y 10 días hábiles desde que tenemos su información. Un sistema con funciones avanzadas toma más; se lo indicamos en la propuesta.",
  },
  {
    q: "¿Dónde están ubicados?",
    a: "Estamos en Ventanilla, Callao, y atendemos negocios de todo Lima y Callao. La conversación, los avances y la entrega se hacen por WhatsApp y videollamada.",
  },
  {
    q: "¿Pueden rediseñar una web que ya tengo?",
    a: "Sí. Primero revisamos cómo carga y cómo aparece en Google, y le decimos con franqueza si conviene ajustarla o rehacerla.",
  },
  {
    q: "¿Cuánto cuesta el diseño de una página web?",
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
  name: "Diseño de páginas web",
  serviceType: "Diseño web",
  url: `${SITE_URL}${PATH}`,
  description: DESCRIPTION,
  provider: ORGANIZATION,
  areaServed: [
    { "@type": "City", name: "Lima" },
    { "@type": "City", name: "Callao" },
    { "@type": "Place", name: "Ventanilla" },
  ],
};

const breadcrumbs = breadcrumbSchema([
  { name: "Inicio", path: "/" },
  { name: "Servicios", path: "/servicios" },
  { name: "Diseño web en Lima y Callao", path: PATH },
]);

export default function DisenoWebPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <Navbar />
      <main className="bg-surface dark:bg-surface-dark transition-colors duration-300">
        <section className="pt-28 pb-14 md:pt-36 md:pb-20 px-6">
          <div className="max-w-5xl mx-auto">
            <span className="block eyebrow text-primary mb-4">Diseño web · Ventanilla, Callao</span>
            <h1 className="display-sm text-text dark:text-text-dark mb-6 max-w-3xl">
              Diseño de páginas web en Lima y Callao
            </h1>
            <p className="text-lg md:text-xl text-text-soft dark:text-text-dark-soft leading-relaxed max-w-2xl">
              Diseñamos páginas web para negocios de Lima y Callao, desde Ventanilla: rápidas en el celular,
              con botón directo a WhatsApp y preparadas para que sus clientes le encuentren en Google.
            </p>
            <div className="mt-10">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-ubicacion="diseno-web-inicio"
                className="press inline-flex items-center justify-center gap-2.5 min-h-12 px-6 rounded-2xl bg-wa text-wa-ink font-bold hover:bg-wa-hi shadow-lg shadow-wa/25"
              >
                <WhatsAppIcon />
                Pedir mi página web por WhatsApp
              </a>
            </div>
          </div>
        </section>

        <section className="py-20 px-6 bg-surface-alt dark:bg-surface-alt-dark">
          <div className="max-w-5xl mx-auto">
            <span className="eyebrow text-primary">Qué incluye</span>
            <h2 className="text-2xl font-bold text-text dark:text-text-dark mt-3 mb-10">
              Qué incluye nuestro diseño web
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
                data-ubicacion="diseno-web-incluye"
                className="press inline-flex items-center justify-center gap-2.5 min-h-12 px-6 rounded-2xl bg-wa text-wa-ink font-bold hover:bg-wa-hi shadow-lg shadow-wa/25"
              >
                <WhatsAppIcon />
                Quiero una web así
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
            <span className="eyebrow text-primary">Diseño y desarrollo</span>
            <h2 className="text-2xl font-bold text-text dark:text-text-dark mt-3 mb-6">
              Diseño web que también funciona por dentro
            </h2>
            <div className="space-y-5 text-lg text-text-soft dark:text-text-dark-soft leading-relaxed">
              <p>
                Una página web bonita que carga lento o que nadie encuentra en Google no le trae clientes. Por eso
                hacemos el diseño y el desarrollo web juntos: la misma persona que diseña la página cuida que cargue
                rápido y que Google la lea bien.
              </p>
              <p>
                Y si más adelante su negocio necesita pedidos, citas, inventario o facturación electrónica, la misma
                web puede crecer hacia un sistema. Vea nuestros{" "}
                <Link href="/servicios" className="text-primary font-semibold hover:underline">
                  servicios de desarrollo web y software
                </Link>{" "}
                o lea{" "}
                <Link href="/blog/pagina-web-para-su-negocio" className="text-primary font-semibold hover:underline">
                  qué debe tener la página web de su negocio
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
              Diseño web en Ventanilla, Callao y todo Lima
            </h2>
            <p className="text-text-soft dark:text-text-dark-soft mb-8 max-w-3xl">
              Estamos en Ventanilla y trabajamos con negocios de todo Lima y Callao. Todo el proceso se hace por
              WhatsApp y videollamada, así que no importa en qué distrito esté su negocio.
            </p>
            <ul className="flex flex-wrap gap-3">
              {zonas.map((z) => (
                <li
                  key={z}
                  className="rounded-full border border-border dark:border-border-dark px-4 py-2 text-sm font-semibold text-text dark:text-text-dark"
                >
                  {z}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-20 px-6">
          <div className="max-w-5xl mx-auto [&>*]:max-w-3xl">
            <span className="eyebrow text-primary">Preguntas frecuentes</span>
            <h2 className="text-2xl font-bold text-text dark:text-text-dark mt-3 mb-8">
              Preguntas sobre el diseño de su página web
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
              ¿Conversamos sobre la página web de su negocio?
            </h2>
            <p className="text-text-soft dark:text-text-dark-soft text-lg mb-8">
              Cuéntenos qué vende y a quién, y le proponemos un diseño a su medida.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-ubicacion="diseno-web-final"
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
