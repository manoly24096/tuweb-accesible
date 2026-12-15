import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { Fraunces, JetBrains_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import BarraDemo from "../BarraDemo";
import Mockup from "../../components/Mockup";
import { getProductBySlug } from "../../lib/products";
import { fichas } from "../../lib/fichas";

// Demos de los programas dentro de nuestra web, con el mismo formato que
// /demos/restaurantsmart: barra de Tu Web Accesible arriba, portada, módulos,
// capturas, cómo funciona y cierre por WhatsApp. Todo el texto sale de
// products.ts y fichas.ts (sin precios ni nombres de clientes). Son páginas
// informativas: no tienen formularios ni se conectan a ninguna base de datos.

// Dirección de la demo -> slug del producto.
const DEMOS: Record<string, string> = {
  mecasoft: "tallersmart",
  copilotosmart: "copilotosmart",
  barberiasmart: "barberiasmart",
  controlwash: "controlwash",
  facturacionsmart: "facturacionsmart",
  avisapago: "avisapago",
  bodegasmart: "bodegasmart",
  qolque: "qolque",
  comandachat: "comandachat",
  "tienda-online": "tienda-online",
};

// Aviso propio de una demo, debajo de la descripción de la portada.
const AVISOS: Record<string, { texto: string; enlace: { href: string; label: string } }> = {
  comandachat: {
    texto: "ComandaChat funciona solo: el cliente pide por WhatsApp y su restaurante prepara el pedido a mano, como siempre lo ha hecho. Si quiere, también se integra con RestaurantSmart, nuestro sistema para restaurantes, para que el pedido llegue al mismo panel del salón, la cocina y la caja.",
    enlace: { href: "/demos/restaurantsmart", label: "Ver la demo de RestaurantSmart" },
  },
};

const serif = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-demo-serif" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-demo-mono" });

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(DEMOS).map((slug) => ({ slug }));
}

function datos(slug: string) {
  const productSlug = DEMOS[slug];
  const product = productSlug ? getProductBySlug(productSlug) : undefined;
  const ficha = productSlug ? fichas[productSlug] : undefined;
  return product && ficha ? { product, ficha } : null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const d = datos(slug);
  if (!d) return {};
  return {
    title: `Demo de ${d.product.name} | Tu Web Accesible`,
    description: d.product.metaDescription,
    alternates: { canonical: `/demos/${slug}` },
    robots: { index: false, follow: true },
  };
}

function Flecha() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 10h12M11 5l5 5-5 5" />
    </svg>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="font-[family-name:var(--font-demo-mono)] text-xs uppercase tracking-[0.3em] text-(--acento-osc)">
      {children}
    </p>
  );
}

export default async function DemoPrograma({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = datos(slug);
  if (!d) notFound();
  const { product, ficha } = d;

  const whatsapp =
    "https://wa.me/51921773497?text=" +
    encodeURIComponent(`Hola, vi la demo de ${product.name} y quiero más información.`);
  const aviso = AVISOS[slug];
  const seccion = product.secciones?.[0];
  const faqs = (product.faqs ?? []).slice(0, 4);
  const capturas = product.features.slice(0, 3).map((f) => f.name);
  const frases = ficha.problema.items.map((i) => i.frase);
  const estilo = { "--acento": ficha.acento.claro, "--acento-osc": ficha.acento.oscuro } as CSSProperties;

  const boton =
    "inline-flex items-center gap-3 rounded-full bg-(--acento-osc) px-7 py-3.5 font-semibold text-[#0b0b0f] hover:brightness-110";

  return (
    <div style={estilo} className={`${serif.variable} ${mono.variable} min-h-screen bg-[#0e0f14] text-[#eef0f4]`}>
      {/* La barra de Tu Web Accesible y la del programa quedan fijas arriba, igual en todas las demos. */}
      <div className="sticky top-0 z-50">
      <BarraDemo producto={product.name} />

      <header className="border-b border-white/10 bg-[#0e0f14]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center px-6 py-3">
          <span className="flex items-center gap-3 font-[family-name:var(--font-demo-serif)] text-xl font-semibold">
            {product.logo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={product.logo} alt="" width={36} height={36} className="h-9 w-9 rounded-lg" />
            )}
            {product.name}
          </span>
        </div>
      </header>
      </div>

      <main>
        {/* Portada */}
        <section>
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-2 md:items-center md:py-24">
            <div>
              <Eyebrow>{product.tag}</Eyebrow>
              <h1 className="mt-6 font-[family-name:var(--font-demo-serif)] text-4xl leading-[1.1] tracking-tight md:text-5xl">
                {ficha.problema.titulo}
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#c4c8d2]">{product.description}</p>
              {aviso && (
                <p className="mt-4 max-w-xl rounded-2xl border border-white/15 bg-white/[0.04] p-4 leading-relaxed text-[#eef0f4]">
                  {aviso.texto}{" "}
                  <a href={aviso.enlace.href} className="font-semibold text-(--acento-osc) underline underline-offset-4">
                    {aviso.enlace.label}
                  </a>
                </p>
              )}
              <div className="mt-8 flex flex-wrap items-center gap-6">
                {product.playStoreUrl ? (
                  <a href={product.playStoreUrl} target="_blank" rel="noopener noreferrer" className={boton}>
                    Descargar en Google Play <Flecha />
                  </a>
                ) : (
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={boton}>
                    Escríbenos por WhatsApp <Flecha />
                  </a>
                )}
                <a href="#modulos" className="text-[#c4c8d2] underline decoration-white/30 underline-offset-4 hover:text-white">
                  Ver qué incluye
                </a>
              </div>
            </div>
            <div className="rounded-3xl bg-white/[0.03] p-4">
              <Mockup mockup={ficha.mockup} />
            </div>
          </div>
        </section>

        {/* Banda de frases */}
        <div className="overflow-hidden border-y border-white/10 py-4 font-[family-name:var(--font-demo-mono)] text-xs uppercase tracking-[0.25em] text-[#a3a8b4]">
          <div className="flex w-max gap-8 whitespace-nowrap motion-safe:animate-[demo-banda_40s_linear_infinite]">
            {[...frases, ...frases, ...frases, ...frases].map((f, i) => (
              <span key={i} className="inline-flex items-center gap-8">
                {f} <span className="text-(--acento-osc)" aria-hidden="true">✦</span>
              </span>
            ))}
          </div>
        </div>

        {/* El problema */}
        <section className="mx-auto max-w-6xl px-6 py-20">
          <Eyebrow>Lo que pasa hoy</Eyebrow>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {ficha.problema.items.map((i) => (
              <div key={i.frase} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <p className="font-[family-name:var(--font-demo-serif)] text-2xl text-(--acento-osc)">{i.frase}</p>
                <p className="mt-3 leading-relaxed text-[#a3a8b4]">{i.detalle}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Módulos */}
        <section id="modulos" className="scroll-mt-28 border-t border-white/10">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <Eyebrow>Qué incluye</Eyebrow>
            <h2 className="mt-4 max-w-2xl font-[family-name:var(--font-demo-serif)] text-4xl leading-tight md:text-5xl">
              Todo lo que hace {product.name}.
            </h2>
            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {product.features.map((f, i) => (
                <div key={f.name} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                  <span className="font-[family-name:var(--font-demo-mono)] text-xs text-(--acento-osc)">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-[family-name:var(--font-demo-serif)] text-2xl">{f.name}</h3>
                  <p className="mt-3 leading-relaxed text-[#a3a8b4]">{f.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Capturas */}
        <section className="border-t border-white/10">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <Eyebrow>Míralo por dentro</Eyebrow>
            <h2 className="mt-4 max-w-2xl font-[family-name:var(--font-demo-serif)] text-4xl leading-tight md:text-5xl">
              Así se ve {product.name} en el día a día.
            </h2>
            {/* Faltan las capturas: cada una se muestra como un espacio marcado. */}
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {capturas.map((t) => (
                <div
                  key={t}
                  className="flex aspect-[9/16] w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-white/20 bg-white/[0.03] p-6 text-center"
                >
                  <span className="font-[family-name:var(--font-demo-mono)] text-xs uppercase tracking-[0.2em] text-[#a3a8b4]">
                    Captura pendiente
                  </span>
                  <span className="font-[family-name:var(--font-demo-serif)] text-xl">{t}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* El diferencial */}
        {seccion && (
          <section className="border-t border-white/10">
            <div className="mx-auto max-w-3xl px-6 py-20">
              <Eyebrow>{seccion.eyebrow}</Eyebrow>
              <h2 className="mt-4 font-[family-name:var(--font-demo-serif)] text-4xl leading-tight md:text-5xl">{seccion.titulo}</h2>
              {seccion.parrafos.map((p) => (
                <p key={p} className="mt-6 leading-relaxed text-[#c4c8d2]">{p}</p>
              ))}
            </div>
          </section>
        )}

        {/* Pasos */}
        <section className="border-t border-white/10">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <Eyebrow>Cómo funciona</Eyebrow>
            <h2 className="mt-4 max-w-2xl font-[family-name:var(--font-demo-serif)] text-4xl leading-tight md:text-5xl">
              Tres pasos.
            </h2>
            <div className="mt-12 grid gap-10 md:grid-cols-3">
              {ficha.pasos.map((p, i) => (
                <div key={p.titulo}>
                  <span className="font-[family-name:var(--font-demo-serif)] text-6xl text-white/15">{i + 1}</span>
                  <h3 className="mt-2 font-[family-name:var(--font-demo-serif)] text-2xl">{p.titulo}</h3>
                  <p className="mt-2 leading-relaxed text-[#a3a8b4]">{p.detalle}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Preguntas */}
        {faqs.length > 0 && (
          <section className="border-t border-white/10">
            <div className="mx-auto max-w-3xl px-6 py-20">
              <Eyebrow>Preguntas frecuentes</Eyebrow>
              <dl className="mt-8 space-y-6">
                {faqs.map((f) => (
                  <div key={f.q} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                    <dt className="font-[family-name:var(--font-demo-serif)] text-xl">{f.q}</dt>
                    <dd className="mt-2 leading-relaxed text-[#a3a8b4]">{f.a}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        )}

        {/* Cierre */}
        <section className="border-t border-white/10">
          <div className="mx-auto max-w-3xl px-6 py-24 text-center">
            <h2 className="font-[family-name:var(--font-demo-serif)] text-4xl leading-tight md:text-5xl">
              ¿Quiere verlo con su negocio?
            </h2>
            <p className="mt-6 text-lg text-[#c4c8d2]">
              Cuéntenos cómo trabaja hoy y le mostramos {product.name} funcionando.
            </p>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={`mt-8 ${boton}`}>
              Escríbenos por WhatsApp <Flecha />
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-6 py-8 text-center">
          <span className="font-[family-name:var(--font-demo-serif)] text-lg font-semibold">{product.name}</span>
          <p className="font-[family-name:var(--font-demo-mono)] text-xs tracking-[0.2em] text-[#a3a8b4]">
            HECHO EN PERÚ POR TU WEB ACCESIBLE · 2026
          </p>
        </div>
      </footer>
    </div>
  );
}
