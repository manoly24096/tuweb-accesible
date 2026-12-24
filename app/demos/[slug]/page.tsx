import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { Fraunces, JetBrains_Mono } from "next/font/google";
import Image from "next/image";
import { notFound } from "next/navigation";
import BarraDemo from "../BarraDemo";
import Mockup from "../../components/Mockup";
import { getProductBySlug } from "../../lib/products";
import { breadcrumbSchema, socialMeta } from "../../lib/seo";
import { fichas } from "../../lib/fichas";
import { textosDemo } from "../../lib/demos";
import { getPostBySlug } from "../../lib/posts";
import NombreProducto from "../../components/NombreProducto";

// Demos de los programas dentro de nuestra web, con el mismo formato que
// /demos/restaurantsmart: barra de Tu Web Accesible arriba, portada, módulos,
// capturas, cómo funciona y cierre por WhatsApp. Todo el texto sale de
// products.ts, fichas.ts y demos.ts (sin precios ni nombres de clientes). Son páginas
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
  const conVideo = d.product.video ? "video, " : "";
  // Solo promete pantallas si el producto ya tiene capturas.
  const conPantallas = Boolean(d.product.capturas?.length);
  const title = `${d.product.name} en vivo: ${conPantallas ? `${conVideo}pantallas y pasos` : "cómo se usa"} | Tu Web Accesible`;
  const description =
    textosDemo[d.product.slug]?.descripcion ??
    `Mire cómo se usa ${d.product.name} en el día a día, paso a paso y con datos de ejemplo${conPantallas ? `: ${conVideo}pantallas reales del programa` : ""}.`;
  const imagen = d.product.slug === "facturacionsmart" ? "/social/facturasmart-og.png" : `/social/${d.product.slug}-og.png`;
  return {
    title,
    description,
    alternates: { canonical: `/demos/${slug}` },
    ...socialMeta({ title, description, path: `/demos/${slug}`, image: { path: imagen, alt: `${d.product.name}, un sistema de Tu Web Accesible` } }),
    // Ya no repite la ficha: aquí va el programa funcionando, así que se indexa.
    robots: { index: true, follow: true },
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
  const textos = textosDemo[product.slug];
  const guia = product.guide ? getPostBySlug(product.guide) : undefined;
  const fichaUrl = `/software/${product.slug}`;
  const base = "https://www.tuweb-accesible.com";

  // El video y las capturas viven aquí (la ficha solo enlaza a esta página).
  const esquema = [
    breadcrumbSchema([
      { name: "Inicio", path: "/" },
      { name: "Programas", path: "/programas" },
      { name: product.name, path: fichaUrl },
      { name: "En vivo", path: `/demos/${slug}` },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: `${product.name} en vivo`,
      url: `${base}/demos/${slug}`,
      about: { "@type": "SoftwareApplication", name: product.name, url: `${base}${fichaUrl}` },
      ...(product.capturas?.length
        ? { primaryImageOfPage: `${base}${product.capturas[0].src}`, image: product.capturas.map((c) => `${base}${c.src}`) }
        : {}),
    },
    ...(product.video
      ? [
          {
            "@context": "https://schema.org",
            "@type": "VideoObject",
            name: product.video.titulo,
            description: product.video.descripcion,
            thumbnailUrl: `${base}${product.video.poster}`,
            contentUrl: `${base}${product.video.src}`,
            uploadDate: product.video.subido,
            duration: product.video.duracion,
          },
        ]
      : []),
    ...(textos
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: textos.preguntas.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ]
      : []),
  ];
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
              <img src={product.logo} alt={`Logo de ${product.name}`} width={36} height={36} className="h-9 w-9 rounded-lg" />
            )}
            <NombreProducto product={product} soloOscuro className="h-6 md:h-7 max-w-full" />
          </span>
        </div>
      </header>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(esquema) }} />
      <main>
        {/* Portada: casi sin texto; la información completa está en la ficha. */}
        <section>
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-2 md:items-center md:py-24">
            <div>
              <Eyebrow>En vivo · datos de ejemplo</Eyebrow>
              <h1 className="mt-6 font-[family-name:var(--font-demo-serif)] text-4xl leading-[1.1] tracking-tight md:text-5xl">
                Así funciona {product.name}
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#c4c8d2]">
                {product.video ? "Un caso completo en video, las pantallas reales y los pasos del día a día." : "Cómo se usa en el día a día, paso a paso."}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                {product.playStoreUrl ? (
                  <a href={product.playStoreUrl} target="_blank" rel="noopener noreferrer" className={boton}>
                    Descargar en Google Play <Flecha />
                  </a>
                ) : (
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={boton}>
                    Escríbanos por WhatsApp <Flecha />
                  </a>
                )}
                <a href={fichaUrl} className="text-[#c4c8d2] underline decoration-white/30 underline-offset-4 hover:text-white">
                  Ver la ficha completa
                </a>
              </div>
            </div>
            <div className="rounded-3xl bg-white/[0.03] p-4">
              <Mockup mockup={ficha.mockup} />
            </div>
          </div>
        </section>

        {/* Capturas: la sección aparece solo cuando el producto ya las tiene. */}
        {product.capturas?.length ? (
        <section className="border-t border-white/10">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <Eyebrow>Mírelo por dentro</Eyebrow>
            <h2 className="mt-4 max-w-2xl font-[family-name:var(--font-demo-serif)] text-4xl leading-tight md:text-5xl">
              Así se ve {product.name} en el día a día.
            </h2>
                <p className="mt-4 text-[#a3a8b4]">Pantallas reales del programa, con datos de ejemplo.</p>
                {product.video && (
                  <video
                    src={product.video.src}
                    poster={product.video.poster}
                    controls
                    playsInline
                    preload="none"
                    width={product.video.ancho ?? 720}
                    height={product.video.alto ?? 1280}
                    aria-label={product.video.titulo}
                    className={`mt-12 h-auto rounded-2xl border border-white/10 bg-black ${(product.video.ancho ?? 720) > (product.video.alto ?? 1280) ? "w-full max-w-4xl" : "mx-auto w-full max-w-xs"}`}
                  />
                )}
                <div className={`mt-12 grid gap-4 ${product.capturas[0].ancho > product.capturas[0].alto ? "md:grid-cols-2" : "grid-cols-2 md:grid-cols-4"}`}>
                  {product.capturas.map((c) => (
                    <Image
                      key={c.src}
                      src={c.src}
                      alt={c.alt}
                      width={c.ancho}
                      height={c.alto}
                      sizes={c.ancho > c.alto ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                      className={`h-auto w-full rounded-2xl border border-white/10 ${c.ancho < c.alto && product.capturas![0].ancho > product.capturas![0].alto ? "mx-auto max-w-[16rem]" : ""}`}
                    />
                  ))}
                </div>
          </div>
        </section>
        ) : null}

        {/* Un día de ejemplo */}
        {textos && (
          <section className="border-t border-white/10">
            <div className="mx-auto max-w-6xl px-6 py-20">
              <Eyebrow>Un día con {product.name}</Eyebrow>
              <h2 className="mt-4 max-w-2xl font-[family-name:var(--font-demo-serif)] text-4xl leading-tight md:text-5xl">
                {textos.dia.titulo}
              </h2>
              <p className="mt-4 text-[#a3a8b4]">{textos.dia.intro}</p>
              <ol className="mt-12 max-w-3xl space-y-10">
                {textos.dia.momentos.map((m) => (
                  <li key={m.hora} className="grid gap-2 md:grid-cols-[6rem_1fr] md:gap-6">
                    <span className="font-[family-name:var(--font-demo-mono)] text-sm text-(--acento-osc) md:pt-1.5">{m.hora}</span>
                    <div>
                      <h3 className="font-[family-name:var(--font-demo-serif)] text-2xl">{m.titulo}</h3>
                      <p className="mt-2 leading-relaxed text-[#c4c8d2]">{m.texto}</p>
                    </div>
                  </li>
                ))}
              </ol>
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

        {/* Qué mirar y preguntas sobre la demo */}
        {textos && (
          <section className="border-t border-white/10">
            <div className="mx-auto max-w-6xl px-6 py-20">
              <Eyebrow>Qué mirar</Eyebrow>
              <h2 className="mt-4 max-w-2xl font-[family-name:var(--font-demo-serif)] text-4xl leading-tight md:text-5xl">
                En qué fijarse al verlo.
              </h2>
              <div className="mt-12 grid gap-10 md:grid-cols-2">
                {textos.mirar.map((m) => (
                  <div key={m.titulo}>
                    <h3 className="font-[family-name:var(--font-demo-serif)] text-2xl">{m.titulo}</h3>
                    <p className="mt-2 leading-relaxed text-[#c4c8d2]">{m.texto}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {textos && (
          <section className="border-t border-white/10">
            <div className="mx-auto max-w-6xl px-6 py-20">
              <Eyebrow>Preguntas</Eyebrow>
              <h2 className="mt-4 max-w-2xl font-[family-name:var(--font-demo-serif)] text-4xl leading-tight md:text-5xl">
                Sobre esta demo.
              </h2>
              <dl className="mt-12 max-w-3xl space-y-8">
                {textos.preguntas.map((f) => (
                  <div key={f.q}>
                    <dt className="text-lg font-semibold">{f.q}</dt>
                    <dd className="mt-2 leading-relaxed text-[#c4c8d2]">{f.a}</dd>
                  </div>
                ))}
              </dl>
              {guia && (
                <p className="mt-12 text-[#a3a8b4]">
                  Guía relacionada:{" "}
                  <a href={`/blog/${guia.slug}`} className="text-[#eef0f4] underline decoration-white/30 underline-offset-4 hover:text-white">
                    {guia.title}
                  </a>
                </p>
              )}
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
            <p className="mt-4 text-[#a3a8b4]">
              ¿Quiere saber todo lo que incluye y cómo lo instalamos?{" "}
              <a href={fichaUrl} className="text-[#eef0f4] underline decoration-white/30 underline-offset-4 hover:text-white">
                Vea la ficha
              </a>
            </p>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={`mt-8 ${boton}`}>
              Escríbanos por WhatsApp <Flecha />
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-6 py-8 text-center">
          <span className="font-[family-name:var(--font-demo-serif)] text-lg font-semibold"><NombreProducto product={product} soloOscuro className="h-6 max-w-full" /></span>
          <p className="font-[family-name:var(--font-demo-mono)] text-xs tracking-[0.2em] text-[#a3a8b4]">
            HECHO EN PERÚ POR TU WEB ACCESIBLE · 2026
          </p>
        </div>
      </footer>
    </div>
  );
}
