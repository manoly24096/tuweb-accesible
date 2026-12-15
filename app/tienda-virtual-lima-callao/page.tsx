import type { Metadata } from "next";
import Link from "next/link";
import { socialMeta, breadcrumbSchema, ORGANIZATION, SITE_URL } from "../lib/seo";
import Navbar from "../components/Navbar";
import WhatsAppIcon from "../components/WhatsAppIcon";
import Footer from "../components/Footer";
import Resenas from "../components/Resenas";

// Página pensada para las búsquedas "tienda virtual" / "tienda online" en Lima y Callao,
// para negocios que venden por TikTok y redes. Mantener la frase exacta en title, H1 y texto.
// Sin precios (CLAUDE.md). El sistema detrás es Tienda Online (/software/tienda-online).
const PATH = "/tienda-virtual-lima-callao";
const TITLE = "Tienda virtual en Lima y Callao | Tu Web Accesible";
const DESCRIPTION =
  "Tienda virtual para negocios de Lima y Callao que venden por TikTok y redes: catálogo por código, carrito y pago por Yape o Plin confirmado solo.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  ...socialMeta({ title: TITLE, description: DESCRIPTION, path: PATH }),
};

const whatsappUrl = "/whatsapp?tema=tienda";

const pasos = [
  {
    step: "Ve el código en el video",
    detail: "En su video o en su live de TikTok, cada producto lleva un código. La clienta abre el link de su tienda.",
  },
  {
    step: "Arma su pedido",
    detail: "Escribe el código, encuentra el producto al instante y lo agrega al carrito, que se guarda aunque cierre TikTok.",
  },
  {
    step: "Paga con Yape o Plin",
    detail: "La tienda reconoce el pago y lo une a su pedido. Usted solo confirma, empaca y envía.",
  },
];

const incluye = [
  {
    name: "Catálogo con búsqueda por código",
    detail: "Su clienta escribe el código que vio en el video y llega directo al producto, sin recorrer todo el catálogo.",
  },
  {
    name: "Pago por Yape o Plin confirmado solo",
    detail: "La tienda une cada pago con su pedido de forma automática. Ya no tiene que revisar captura por captura.",
  },
  {
    name: "Stock reservado mientras pagan",
    detail: "Al hacer el pedido, las piezas quedan apartadas. Si nadie paga en 4 horas, vuelven a estar disponibles.",
  },
  {
    name: "Panel de pedidos y envíos",
    detail: "Ve qué pedidos están pagados, empacados y enviados, con zonas de envío a Lima y a provincias.",
  },
  {
    name: "De dónde vino cada venta",
    detail: "Sabe si el pedido llegó por TikTok, un live, Instagram o WhatsApp, para saber qué canal le vende más.",
  },
  {
    name: "Sus productos cargados desde Excel",
    detail: "Puede subir su catálogo desde un archivo Excel o CSV, sin cargar los productos uno por uno.",
  },
];

const preguntas = [
  {
    q: "¿Hacen tiendas virtuales para negocios que venden por TikTok?",
    a: "Sí. Nuestra tienda virtual está pensada para negocios de Lima y Callao que venden por TikTok, lives, Instagram y WhatsApp, y reciben los pedidos uno por uno.",
  },
  {
    q: "¿Mis clientas pueden pagar con Yape o Plin?",
    a: "Sí. La clienta paga con Yape o Plin y la tienda une el pago con su pedido de forma automática, así usted no revisa capturas una por una.",
  },
  {
    q: "¿Qué pasa si alguien hace un pedido y no paga?",
    a: "Las piezas quedan reservadas por 4 horas. Si nadie paga en ese tiempo, el pedido vence y el stock vuelve a estar disponible para otra clienta.",
  },
  {
    q: "¿Puedo enviar a provincias?",
    a: "Sí. El panel maneja zonas de envío a Lima y a provincias, con el estado de pago, empacado y envío de cada pedido.",
  },
  {
    q: "¿Tengo que cargar mis productos uno por uno?",
    a: "No. Su catálogo se puede importar desde un archivo Excel o CSV.",
  },
  {
    q: "¿La tienda queda a mi nombre?",
    a: "Sí. Al terminar le entregamos el acceso al código y al alojamiento, como en todos nuestros proyectos.",
  },
  {
    q: "¿Cuánto cuesta una tienda virtual?",
    a: "Depende de su catálogo y de lo que su negocio necesite, así que preferimos conversarlo. Escríbanos por WhatsApp y le enviamos una propuesta sin compromiso.",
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
  name: "Tienda virtual con pago por Yape y Plin",
  serviceType: "Tienda virtual",
  url: `${SITE_URL}${PATH}`,
  description: DESCRIPTION,
  provider: ORGANIZATION,
  audience: { "@type": "Audience", audienceType: "Negocios que venden por TikTok, Instagram y WhatsApp" },
  areaServed: [
    { "@type": "City", name: "Lima" },
    { "@type": "City", name: "Callao" },
  ],
};

const breadcrumbs = breadcrumbSchema([
  { name: "Inicio", path: "/" },
  { name: "Servicios", path: "/servicios" },
  { name: "Tienda virtual en Lima y Callao", path: PATH },
]);

const botonWa =
  "press inline-flex items-center justify-center gap-2.5 min-h-12 px-6 rounded-2xl bg-wa text-wa-ink font-bold hover:bg-wa-hi shadow-lg shadow-wa/25";

export default function TiendaVirtualPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <Navbar />
      <main className="bg-surface dark:bg-surface-dark transition-colors duration-300">
        <section className="pt-28 pb-14 md:pt-36 md:pb-20 px-6">
          <div className="max-w-5xl mx-auto">
            <span className="block eyebrow text-primary mb-4">Tienda virtual · Lima y Callao</span>
            <h1 className="display-sm text-text dark:text-text-dark mb-6 max-w-3xl">
              Tienda virtual en Lima y Callao con pago por Yape y Plin
            </h1>
            <p className="text-lg md:text-xl text-text-soft dark:text-text-dark-soft leading-relaxed max-w-2xl">
              Para negocios que venden por TikTok, lives y redes: su clienta busca el código que vio en el video,
              arma su pedido y paga con Yape o Plin. La tienda reconoce el pago y usted solo empaca y envía.
            </p>
            <div className="mt-10">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" data-ubicacion="tienda-virtual-inicio" className={botonWa}>
                <WhatsAppIcon />
                Pedir mi tienda virtual por WhatsApp
              </a>
            </div>
          </div>
        </section>

        <section className="py-20 px-6 bg-surface-alt dark:bg-surface-alt-dark">
          <div className="max-w-5xl mx-auto">
            <span className="eyebrow text-primary">Cómo funciona</span>
            <h2 className="text-2xl font-bold text-text dark:text-text-dark mt-3 mb-10">
              Del video de TikTok al pedido pagado
            </h2>
            <ol className="grid md:grid-cols-3 gap-5">
              {pasos.map((p, i) => (
                <li
                  key={p.step}
                  className="rounded-2xl border border-border dark:border-border-dark p-6 bg-surface dark:bg-surface-dark card-shadow"
                >
                  <span className="text-primary font-bold">{i + 1}</span>
                  <h3 className="font-bold text-text dark:text-text-dark mt-2 mb-2">{p.step}</h3>
                  <p className="text-sm text-text-soft dark:text-text-dark-soft leading-relaxed">{p.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <span className="eyebrow text-primary">Qué incluye</span>
            <h2 className="text-2xl font-bold text-text dark:text-text-dark mt-3 mb-10">
              Qué incluye nuestra tienda virtual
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
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" data-ubicacion="tienda-virtual-incluye" className={botonWa}>
                <WhatsAppIcon />
                Quiero una tienda así
              </a>
              <span className="text-sm text-text-soft dark:text-text-dark-soft">
                Le respondemos por WhatsApp y le enviamos una propuesta sin compromiso.
              </span>
            </div>
          </div>
        </section>

        <section className="py-20 px-6 bg-surface-alt dark:bg-surface-alt-dark">
          <div className="max-w-5xl mx-auto [&>*]:max-w-3xl">
            <span className="eyebrow text-primary">Ya funciona</span>
            <h2 className="text-2xl font-bold text-text dark:text-text-dark mt-3 mb-6">
              Una tienda que ya vende por TikTok
            </h2>
            <div className="space-y-5 text-lg text-text-soft dark:text-text-dark-soft leading-relaxed">
              <p>
                Esta tienda virtual no es una idea nueva: nació para un negocio que vendía por lives de TikTok y
                recibía cada pedido por WhatsApp. Hoy es nuestro sistema{" "}
                <Link href="/software/tienda-online" className="text-primary font-semibold hover:underline">
                  Tienda Online
                </Link>
                , listo para adaptarse a su catálogo.
              </p>
              <p>
                Y si todavía no sabe si le conviene una tienda o seguir vendiendo solo por chat, lea{" "}
                <Link href="/blog/tienda-online-o-whatsapp" className="text-primary font-semibold hover:underline">
                  tienda online o catálogo por WhatsApp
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
              Tiendas virtuales en todo Lima y Callao
            </h2>
            <p className="text-text-soft dark:text-text-dark-soft max-w-3xl">
              Trabajamos con negocios de todo Lima y Callao. Todo el proceso se hace por WhatsApp y videollamada,
              y su tienda puede enviar a Lima y a provincias.
            </p>
          </div>
        </section>

        <section className="py-20 px-6">
          <div className="max-w-5xl mx-auto [&>*]:max-w-3xl">
            <span className="eyebrow text-primary">Preguntas frecuentes</span>
            <h2 className="text-2xl font-bold text-text dark:text-text-dark mt-3 mb-8">
              Preguntas sobre su tienda virtual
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
              ¿Armamos la tienda virtual de su negocio?
            </h2>
            <p className="text-text-soft dark:text-text-dark-soft text-lg mb-8">
              Cuéntenos qué vende y por dónde vende, y le proponemos su tienda.
            </p>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" data-ubicacion="tienda-virtual-final" className={botonWa}>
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
