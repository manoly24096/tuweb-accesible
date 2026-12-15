import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { socialMeta, breadcrumbSchema, ORGANIZATION, SITE_URL } from "../lib/seo";
import Navbar from "../components/Navbar";
import WhatsAppIcon from "../components/WhatsAppIcon";
import Footer from "../components/Footer";
import Resenas from "../components/Resenas";

// Página pensada para las búsquedas "tarjetas NFC" / "tarjetas de presentación NFC"
// en Lima y Callao. Mantener la frase exacta en title, H1 y texto. Sin precios (CLAUDE.md).
const PATH = "/tarjetas-nfc-lima-callao";
const TITLE = "Tarjetas de presentación NFC en Lima y Callao | Tu Web Accesible";
const DESCRIPTION =
  "Tarjetas de presentación NFC con chip NXP original, impresas a todo color con su diseño y con QR de respaldo. Al acercarlas al celular abren su perfil digital.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  ...socialMeta({ title: TITLE, description: DESCRIPTION, path: PATH }),
};

const whatsappUrl = "/whatsapp?tema=tarjetas";

const pasos = [
  {
    step: "Acerca la tarjeta",
    detail: "La persona acerca su celular a su tarjeta y el chip NFC le abre su perfil digital al instante.",
  },
  {
    step: "Ve su perfil",
    detail: "En la pantalla aparecen sus datos, su logo y botones para escribirle, llamarle o ver sus redes.",
  },
  {
    step: "Le guarda o le escribe",
    detail: "Con un toque guarda su contacto en el celular o le abre una conversación por WhatsApp.",
  },
];

const incluye = [
  {
    name: "Chip NFC NXP original",
    detail:
      "Usamos chips NTAG215 originales de NXP, el fabricante de referencia en NFC. Responden rápido al acercar el celular y funcionan con iPhone y Android.",
  },
  {
    name: "Impresa a todo color con su diseño",
    detail:
      "Tarjeta de PVC impresa por ambas caras con su logo, sus colores y sus datos. Si no tiene diseño, lo hacemos con usted.",
  },
  {
    name: "Código QR de respaldo",
    detail:
      "Cada tarjeta lleva un código QR impreso que abre el mismo perfil, para los celulares que no tienen NFC o lo tienen apagado.",
  },
  {
    name: "Su perfil digital",
    detail:
      "Una página propia, rápida en el celular, con su foto o logo, botón a WhatsApp, llamada, correo, ubicación, redes sociales y su web.",
  },
  {
    name: "Guardar contacto con un toque",
    detail:
      "Su perfil incluye un botón para guardar sus datos en la agenda del celular, sin que la otra persona tenga que escribir nada.",
  },
  {
    name: "Datos que se actualizan",
    detail:
      "Si cambia de número, de cargo o de redes, actualizamos su perfil y la misma tarjeta sigue funcionando. No hace falta reimprimir.",
  },
];

const preguntas = [
  {
    q: "¿Cómo funciona una tarjeta de presentación NFC?",
    a: "La tarjeta lleva un chip NFC dentro. Cuando alguien acerca su celular, el chip le abre su perfil digital, donde puede guardar su contacto o escribirle por WhatsApp.",
  },
  {
    q: "¿Funciona con iPhone y con Android?",
    a: "Sí. Funciona con los celulares iPhone y Android que tienen NFC. Para los que no lo tienen, la tarjeta trae un código QR impreso que abre el mismo perfil.",
  },
  {
    q: "¿La otra persona necesita instalar una aplicación?",
    a: "No. El perfil se abre en el navegador del celular. Solo necesita tener conexión a internet en ese momento.",
  },
  {
    q: "¿Puedo cambiar mis datos después?",
    a: "Sí. Sus datos viven en su perfil digital, no en el chip. Nos escribe por WhatsApp, actualizamos su perfil y su tarjeta sigue siendo la misma.",
  },
  {
    q: "¿Qué pasa si pierdo mi tarjeta?",
    a: "Su perfil digital no se pierde. Le hacemos una tarjeta nueva que abre el mismo perfil.",
  },
  {
    q: "¿Hacen tarjetas para todo mi equipo?",
    a: "Sí. Cada persona de su equipo puede tener su propia tarjeta con su propio perfil, todas con el mismo diseño de su empresa.",
  },
  {
    q: "¿Cuánto cuestan las tarjetas NFC?",
    a: "Depende de cuántas tarjetas necesite y del diseño, así que preferimos conversarlo. Escríbanos por WhatsApp y le enviamos una propuesta sin compromiso.",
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
  name: "Tarjetas de presentación NFC",
  serviceType: "Tarjetas de presentación NFC con perfil digital",
  url: `${SITE_URL}${PATH}`,
  image: `${SITE_URL}/servicios/tarjeta-nfc.webp`,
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
  { name: "Tarjetas NFC en Lima y Callao", path: PATH },
]);

const botonWa =
  "press inline-flex items-center justify-center gap-2.5 min-h-12 px-6 rounded-2xl bg-wa text-wa-ink font-bold hover:bg-wa-hi shadow-lg shadow-wa/25";

export default function TarjetasNfcPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <Navbar />
      <main className="bg-surface dark:bg-surface-dark transition-colors duration-300">
        <section className="pt-28 pb-14 md:pt-36 md:pb-20 px-6">
          <div className="max-w-5xl mx-auto">
            <span className="block eyebrow text-primary mb-4">Tarjetas NFC · Lima y Callao</span>
            <h1 className="display-sm text-text dark:text-text-dark mb-6 max-w-3xl">
              Tarjetas de presentación NFC en Lima y Callao
            </h1>
            <p className="text-lg md:text-xl text-text-soft dark:text-text-dark-soft leading-relaxed max-w-2xl">
              Una tarjeta física con chip NFC que, al acercarla al celular, abre su perfil digital: sus datos,
              su WhatsApp y sus redes en un toque. Y con un QR de respaldo para los celulares sin NFC.
            </p>
            <div className="mt-10">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" data-ubicacion="tarjetas-nfc-inicio" className={botonWa}>
                <WhatsAppIcon />
                Pedir mis tarjetas NFC por WhatsApp
              </a>
            </div>
            <Image
              src="/servicios/tarjeta-nfc.webp"
              alt="Tarjeta de presentación NFC con código QR, junto a un celular que muestra el perfil digital con botones de WhatsApp y guardar contacto"
              width={1600}
              height={1000}
              priority
              className="mt-12 w-full h-auto max-w-4xl"
            />
          </div>
        </section>

        <section className="py-20 px-6 bg-surface-alt dark:bg-surface-alt-dark">
          <div className="max-w-5xl mx-auto">
            <span className="eyebrow text-primary">Cómo funciona</span>
            <h2 className="text-2xl font-bold text-text dark:text-text-dark mt-3 mb-10">
              Un toque y su cliente ya tiene su contacto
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
              Qué incluyen nuestras tarjetas NFC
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
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" data-ubicacion="tarjetas-nfc-incluye" className={botonWa}>
                <WhatsAppIcon />
                Quiero mis tarjetas NFC
              </a>
              <span className="text-sm text-text-soft dark:text-text-dark-soft">
                Le respondemos por WhatsApp y le enviamos una propuesta sin compromiso.
              </span>
            </div>
          </div>
        </section>

        <section className="py-20 px-6 bg-surface-alt dark:bg-surface-alt-dark">
          <div className="max-w-5xl mx-auto [&>*]:max-w-3xl">
            <span className="eyebrow text-primary">Hecha por nosotros</span>
            <h2 className="text-2xl font-bold text-text dark:text-text-dark mt-3 mb-6">
              La tarjeta y el perfil, del mismo equipo
            </h2>
            <div className="space-y-5 text-lg text-text-soft dark:text-text-dark-soft leading-relaxed">
              <p>
                Una tarjeta NFC vale lo que vale el perfil que abre. Como nosotros hacemos páginas web, su perfil
                digital lo diseñamos como una web propia: con sus colores, rápido en el celular y con
                el botón a WhatsApp donde su cliente lo espera.
              </p>
              <p>
                Puede ver cómo funciona con nuestra propia{" "}
                <Link href="/tarjeta" className="text-primary font-semibold hover:underline">
                  tarjeta digital
                </Link>
                . Y si su negocio todavía no tiene web, vea nuestro{" "}
                <Link href="/diseno-web-lima-callao" className="text-primary font-semibold hover:underline">
                  diseño de páginas web en Lima y Callao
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
              Tarjetas NFC para todo Lima y Callao
            </h2>
            <p className="text-text-soft dark:text-text-dark-soft max-w-3xl">
              Trabajamos con profesionales, equipos de venta y negocios de todo Lima y Callao. El diseño y la
              revisión de su perfil se coordinan por WhatsApp, así que no importa en qué distrito esté.
            </p>
          </div>
        </section>

        <section className="py-20 px-6">
          <div className="max-w-5xl mx-auto [&>*]:max-w-3xl">
            <span className="eyebrow text-primary">Preguntas frecuentes</span>
            <h2 className="text-2xl font-bold text-text dark:text-text-dark mt-3 mb-8">
              Preguntas sobre las tarjetas NFC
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
              ¿Armamos las tarjetas NFC de su negocio?
            </h2>
            <p className="text-text-soft dark:text-text-dark-soft text-lg mb-8">
              Cuéntenos para cuántas personas son y qué quiere mostrar, y le proponemos el diseño.
            </p>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" data-ubicacion="tarjetas-nfc-final" className={botonWa}>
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
