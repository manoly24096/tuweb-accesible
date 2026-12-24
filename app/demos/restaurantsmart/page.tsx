import type { Metadata } from "next";
import { Fraunces, JetBrains_Mono } from "next/font/google";
import BarraDemo from "../BarraDemo";
import NombreProducto from "../../components/NombreProducto";
import { getProductBySlug } from "../../lib/products";
import { textosDemo } from "../../lib/demos";
import { getPostBySlug } from "../../lib/posts";
import { breadcrumbSchema, socialMeta } from "../../lib/seo";

const rs = getProductBySlug("restaurantsmart");
const textos = textosDemo.restaurantsmart;
const guia = rs?.guide ? getPostBySlug(rs.guide) : undefined;

// Demo de RestaurantSmart: copia de la página que antes vivía en
// restaurantsmart-six.vercel.app, ahora dentro de nuestra web. Es solo una
// página informativa: no tiene formularios ni se conecta a ninguna base de datos.

const serif = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-demo-serif" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-demo-mono" });

export const metadata: Metadata = {
  title: "RestaurantSmart en vivo: panel y bot | Tu Web Accesible",
  description: textos.descripcion,
  alternates: { canonical: "/demos/restaurantsmart" },
  ...socialMeta({
    title: "RestaurantSmart en vivo: panel y bot | Tu Web Accesible",
    description: textos.descripcion,
    path: "/demos/restaurantsmart",
    image: { path: "/social/restaurantsmart-og.png", alt: "RestaurantSmart, un sistema de Tu Web Accesible" },
  }),
  // Ya no repite la ficha: aquí va el programa funcionando, así que se indexa.
  robots: { index: true, follow: true },
};

const WHATSAPP =
  "https://wa.me/51921773497?text=" +
  encodeURIComponent("Hola, quiero saber más sobre RestaurantSmart para mi restaurante.");

// Capturas del programa con datos de ejemplo (WebP en /public/capturas/restaurantsmart/).
const CAPTURAS: { titulo: string; src: string | null }[] = [
  { titulo: "Salón y mesas", src: "/capturas/restaurantsmart/restaurantsmart-01-salon.webp" },
  { titulo: "Pedidos de delivery", src: "/capturas/restaurantsmart/restaurantsmart-02-delivery.webp" },
  { titulo: "Caja del turno", src: "/capturas/restaurantsmart/restaurantsmart-03-caja.webp" },
];

const PASOS = [
  { n: "1", t: "Nos escribe", d: "Nos cuenta cómo trabaja su restaurante hoy: salón, delivery o ambos." },
  { n: "2", t: "Configuramos su carta", d: "Cargamos su menú, sus combos y su flujo de cocina." },
  { n: "3", t: "Su equipo empieza a usarlo", d: "Meseros, cocina y caja trabajan en el mismo panel." },
];

const ESQUEMA = [
  breadcrumbSchema([
    { name: "Inicio", path: "/" },
    { name: "Programas", path: "/programas" },
    { name: "RestaurantSmart", path: "/software/restaurantsmart" },
    { name: "En vivo", path: "/demos/restaurantsmart" },
  ]),
  ...(rs?.video
    ? [
        {
          "@context": "https://schema.org",
          "@type": "VideoObject",
          name: rs.video.titulo,
          description: rs.video.descripcion,
          thumbnailUrl: `https://www.tuweb-accesible.com${rs.video.poster}`,
          contentUrl: `https://www.tuweb-accesible.com${rs.video.src}`,
          uploadDate: rs.video.subido,
          duration: rs.video.duracion,
        },
      ]
    : []),
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: textos.preguntas.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

const naranja = "text-[#ee7a4c]";

function Flecha() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 10h12M11 5l5 5-5 5" />
    </svg>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className={`font-[family-name:var(--font-demo-mono)] text-xs uppercase tracking-[0.3em] ${naranja}`}>{children}</p>;
}

export default function DemoRestaurantSmart() {
  return (
    <div className={`${serif.variable} ${mono.variable} min-h-screen bg-[#120d0a] text-[#f2ebe1]`}>
      {/* La barra de Tu Web Accesible y la del programa quedan fijas arriba, igual en todas las demos. */}
      <div className="sticky top-0 z-50">
      <BarraDemo producto="RestaurantSmart" />

      <header className="border-b border-white/10 bg-[#120d0a]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
          <span className="flex items-center gap-3 font-[family-name:var(--font-demo-serif)] text-xl font-semibold">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/productos/restaurantsmart.png" alt="Logo de RestaurantSmart" width={36} height={36} className="h-9 w-9 rounded-lg" />
            {rs && <NombreProducto product={rs} soloOscuro className="h-6 md:h-7 max-w-full" />}
          </span>
        </div>
      </header>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ESQUEMA) }} />
      <main>
        {/* Portada */}
        <section className="bg-[radial-gradient(ellipse_at_top_left,#2a1a12_0%,transparent_60%)]">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-2 md:items-center md:py-24">
            <div>
              <Eyebrow>En vivo · datos de ejemplo</Eyebrow>
              <h1 className="mt-6 font-[family-name:var(--font-demo-serif)] text-4xl leading-[1.05] tracking-tight md:text-6xl">
                Así funciona RestaurantSmart
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#cfc4b8]">
                El panel del día, el bot de WhatsApp atendiendo un pedido y los pasos para empezar.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 rounded-full bg-[#c4532a] px-7 py-3.5 font-medium text-white shadow-[0_8px_30px_rgba(196,83,42,0.35)] hover:bg-[#d25e33]">
                  Escríbanos por WhatsApp <Flecha />
                </a>
                <a href="/software/restaurantsmart" className="text-[#cfc4b8] underline decoration-white/30 underline-offset-4 hover:text-white">
                  Ver la ficha completa
                </a>
              </div>
            </div>

            {/* Panel de muestra */}
            <div className="relative mx-auto w-full max-w-md">
              <div className="rounded-2xl border border-white/10 bg-[#1a1410] p-5 font-[family-name:var(--font-demo-mono)] shadow-2xl md:rotate-[-2deg]">
                <div className="flex items-center justify-between border-b border-white/10 pb-3 text-xs tracking-[0.2em] text-[#a59a8f]">
                  <span>PANEL · HOY</span>
                  <span className="inline-flex items-center gap-1.5 text-[#b9c98a]"><span className="h-2 w-2 rounded-full bg-[#8fbf6a]" aria-hidden="true" />EN VIVO</span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-white/10 bg-black/30 p-4">
                    <p className="text-[11px] tracking-[0.15em] text-[#a59a8f]">INGRESOS HOY</p>
                    <p className="mt-2 font-[family-name:var(--font-demo-serif)] text-3xl text-[#b9c98a]">S/ 1,847</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-black/30 p-4">
                    <p className="text-[11px] tracking-[0.15em] text-[#a59a8f]">PEDIDOS</p>
                    <p className="mt-2 font-[family-name:var(--font-demo-serif)] text-3xl">63</p>
                  </div>
                </div>
                <div className="mt-3 space-y-2 text-sm">
                  {[
                    ["#104", "Mesa 6 · Salón", "S/ 38.00"],
                    ["#105", "Delivery · Bot", "S/ 24.00"],
                    ["#106", "Mesa 2 · Salón", "S/ 19.00"],
                  ].map(([n, d, m]) => (
                    <div key={n} className="flex items-center justify-between rounded-lg bg-black/30 px-3 py-2">
                      <span className={naranja}>{n}</span>
                      <span className="font-sans text-[#cfc4b8]">{d}</span>
                      <span>{m}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute -bottom-8 -left-2 max-w-[15rem] rounded-xl bg-[#f2ebe1] p-3 text-sm text-[#120d0a] shadow-xl md:-left-8">
                <p className="text-xs font-semibold text-[#c4532a]">RestaurantSmart Bot 🤖</p>
                <p className="mt-1">¡Perfecto! Su combo sale S/ 12.00. ¿Paga con Yape, efectivo o tarjeta?</p>
              </div>
            </div>
          </div>
        </section>

        {/* Capturas: la sección aparece solo cuando ya hay imágenes. */}
        {CAPTURAS.some((c) => c.src) && (
        <section className="border-t border-white/10">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <Eyebrow>Mírelo por dentro</Eyebrow>
            <h2 className="mt-4 max-w-2xl font-[family-name:var(--font-demo-serif)] text-4xl leading-tight md:text-5xl">
              Así se ve RestaurantSmart en el día a día.
            </h2>
            <p className="mt-4 text-sm opacity-70">Pantallas reales del programa, con datos de ejemplo.</p>
            {rs?.video && (
              <video
                src={rs.video.src}
                poster={rs.video.poster}
                controls
                playsInline
                preload="none"
                width={rs.video.ancho ?? 720}
                height={rs.video.alto ?? 1280}
                aria-label={rs.video.titulo}
                className="mx-auto mt-12 h-auto w-full max-w-xs rounded-2xl border border-white/10 bg-black"
              />
            )}
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {CAPTURAS.map((c) =>
                c.src ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={c.titulo} src={c.src} alt={`Captura de RestaurantSmart: ${c.titulo}, con datos de ejemplo`} className="aspect-[9/16] w-full rounded-2xl border border-white/10 object-cover" />
                ) : null
              )}
            </div>
          </div>
        </section>
        )}

        {/* El diferencial */}
        <section className="border-t border-white/10">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center">
            <div>
              <Eyebrow>El diferencial</Eyebrow>
              <h2 className="mt-4 font-[family-name:var(--font-demo-serif)] text-4xl leading-tight md:text-5xl">
                Su mesero más rápido <em className={`${naranja} italic`}>no descansa</em>, <em className={`${naranja} italic`}>no se equivoca</em> en la cuenta.
              </h2>
              <p className="mt-6 leading-relaxed text-[#cfc4b8]">
                El cliente escribe por WhatsApp como si hablara con una persona. El bot pregunta su dirección, muestra el menú del día, arma el combo con el descuento correcto, confirma el método de pago y manda la comanda a cocina, antes de que alguien de su equipo lea el mensaje.
              </p>
              <ul className="mt-6 space-y-3 text-[#cfc4b8]">
                {[
                  "Calcula el total real: nunca cobra de más ni de menos por el combo",
                  "Guarda nombre, dirección y ubicación del cliente para la próxima vez",
                  "Imprime directo en la cocina, sin que nadie transcriba nada",
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <span className={naranja} aria-hidden="true">✦</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mx-auto w-full max-w-sm rounded-3xl border border-white/10 bg-[#1a1410] p-4">
              <div className="flex items-center gap-3 border-b border-white/10 pb-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#c4532a] font-semibold text-white">R</span>
                <div>
                  <p className="font-semibold">RestaurantSmart Bot</p>
                  <p className="text-xs text-[#8fbf6a]">en línea</p>
                </div>
              </div>
              <div className="mt-4 space-y-3 text-sm">
                <p className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-sm bg-[#3a4a2a] px-3 py-2">Hola! quiero pedir el menú del día</p>
                <p className="w-fit max-w-[80%] rounded-2xl rounded-bl-sm bg-[#f2ebe1] px-3 py-2 text-[#120d0a]">¡Hola, Rosa! 😊 ¿Le llevamos el pedido a Jr. Las Begonias 214 como la última vez?</p>
                <p className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-sm bg-[#3a4a2a] px-3 py-2">Sí, porfa</p>
                <p className="w-fit max-w-[80%] rounded-2xl rounded-bl-sm bg-[#f2ebe1] px-3 py-2 text-[#120d0a]">🍽️ Combo: 1 entrada + 1 fondo por S/ 12.00. ¿Cuál le provoca?</p>
              </div>
            </div>
          </div>
        </section>

        {/* Un día de ejemplo */}
        <section className="border-t border-white/10">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <Eyebrow>Un día con RestaurantSmart</Eyebrow>
            <h2 className="mt-4 max-w-2xl font-[family-name:var(--font-demo-serif)] text-4xl leading-tight md:text-5xl">{textos.dia.titulo}</h2>
            <p className="mt-4 text-[#a59a8f]">{textos.dia.intro}</p>
            <ol className="mt-12 max-w-3xl space-y-10">
              {textos.dia.momentos.map((m) => (
                <li key={m.hora} className="grid gap-2 md:grid-cols-[6rem_1fr] md:gap-6">
                  <span className={`font-[family-name:var(--font-demo-mono)] text-sm md:pt-1.5 ${naranja}`}>{m.hora}</span>
                  <div>
                    <h3 className="font-[family-name:var(--font-demo-serif)] text-2xl">{m.titulo}</h3>
                    <p className="mt-2 leading-relaxed text-[#cfc4b8]">{m.texto}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Pasos */}
        <section className="border-t border-white/10">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <Eyebrow>De cero a operando</Eyebrow>
            <h2 className="mt-4 max-w-2xl font-[family-name:var(--font-demo-serif)] text-4xl leading-tight md:text-5xl">
              Tres pasos. Nada de meses de implementación.
            </h2>
            <div className="mt-12 grid gap-10 md:grid-cols-3">
              {PASOS.map((p) => (
                <div key={p.n}>
                  <span className="font-[family-name:var(--font-demo-serif)] text-6xl text-white/15">{p.n}</span>
                  <h3 className="mt-2 font-[family-name:var(--font-demo-serif)] text-2xl">{p.t}</h3>
                  <p className="mt-2 leading-relaxed text-[#a59a8f]">{p.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Qué mirar y preguntas sobre la demo */}
        <section className="border-t border-white/10">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <Eyebrow>Qué mirar</Eyebrow>
            <h2 className="mt-4 max-w-2xl font-[family-name:var(--font-demo-serif)] text-4xl leading-tight md:text-5xl">En qué fijarse al verlo.</h2>
            <div className="mt-12 grid gap-10 md:grid-cols-2">
              {textos.mirar.map((m) => (
                <div key={m.titulo}>
                  <h3 className="font-[family-name:var(--font-demo-serif)] text-2xl">{m.titulo}</h3>
                  <p className="mt-2 leading-relaxed text-[#cfc4b8]">{m.texto}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/10">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <Eyebrow>Preguntas</Eyebrow>
            <h2 className="mt-4 max-w-2xl font-[family-name:var(--font-demo-serif)] text-4xl leading-tight md:text-5xl">Sobre esta demo.</h2>
            <dl className="mt-12 max-w-3xl space-y-8">
              {textos.preguntas.map((f) => (
                <div key={f.q}>
                  <dt className="text-lg font-semibold">{f.q}</dt>
                  <dd className="mt-2 leading-relaxed text-[#cfc4b8]">{f.a}</dd>
                </div>
              ))}
            </dl>
            {guia && (
              <p className="mt-12 text-[#a59a8f]">
                Guía relacionada:{" "}
                <a href={`/blog/${guia.slug}`} className="text-[#f2ebe1] underline decoration-white/30 underline-offset-4 hover:text-white">
                  {guia.title}
                </a>
              </p>
            )}
          </div>
        </section>

        {/* Cierre */}
        <section className="border-t border-white/10 bg-[radial-gradient(ellipse_at_center,#2a1a12_0%,transparent_70%)]">
          <div className="mx-auto max-w-3xl px-6 py-24 text-center">
            <h2 className="font-[family-name:var(--font-demo-serif)] text-4xl leading-tight md:text-5xl">
              Deje de operar su restaurante <em className={`${naranja} italic`}>a ciegas</em>.
            </h2>
            <p className="mt-6 text-lg text-[#cfc4b8]">
              Cuéntenos cómo trabaja su local hoy y le mostramos RestaurantSmart funcionando con su propia carta.
            </p>
            <p className="mt-4 text-[#a59a8f]">
              ¿Quiere ver todo lo que incluye?{" "}
              <a href="/software/restaurantsmart" className="text-[#f2ebe1] underline decoration-white/30 underline-offset-4 hover:text-white">
                Vea la ficha
              </a>
            </p>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#c4532a] px-7 py-3.5 font-medium text-white hover:bg-[#d25e33]">
              Escríbanos por WhatsApp <Flecha />
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-6 py-8 text-center">
          <span className="font-[family-name:var(--font-demo-serif)] text-lg font-semibold">
            {rs && <NombreProducto product={rs} soloOscuro className="h-6 max-w-full" />}
          </span>
          <p className="font-[family-name:var(--font-demo-mono)] text-xs tracking-[0.2em] text-[#a59a8f]">HECHO PARA RESTAURANTES PERUANOS · 2026</p>
        </div>
      </footer>
    </div>
  );
}
