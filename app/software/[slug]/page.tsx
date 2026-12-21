import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../components/Navbar";
import WhatsAppIcon from "../../components/WhatsAppIcon";
import Footer from "../../components/Footer";
import { products, getProductBySlug } from "../../lib/products";
import NombreProducto from "../../components/NombreProducto";
import { getPostBySlug } from "../../lib/posts";
import { socialMeta, breadcrumbSchema, ORGANIZATION } from "../../lib/seo";
import { fichas } from "../../lib/fichas";
import Mockup from "../../components/Mockup";
import Resenas from "../../components/Resenas";
import PreciosFacturaSmart from "../../components/PreciosFacturaSmart";
import CompartirWhatsApp from "../../components/CompartirWhatsApp";

// Complemento del H1 de cada ficha: la búsqueda del rubro, en palabras del cliente.
const H1_RUBRO: Record<string, string> = {
  restaurantsmart: "Sistema para restaurantes en Lima y Callao: salón, delivery y caja",
  comandachat: "Pedidos por WhatsApp con IA para restaurantes en Lima y Callao",
  tallersmart: "Software para talleres mecánicos y de autogas en Lima y Callao",
  copilotosmart: "App para conductores de Uber, InDriver y DiDi en Lima y Callao",
  barberiasmart: "Software para administrar su barbería en Lima y Callao",
  controlwash: "Software para car wash y lavaderos de autos en Lima y Callao",
  facturacionsmart: "Factura electrónica online 2.1 válida ante SUNAT",
  avisapago: "App que avisa en voz alta cada Yape y Plin, para negocios de todo el Perú",
  bodegasmart: "Punto de venta e inventario para bodegas en Lima y Callao",
  "tienda-online": "Tienda virtual con pago por Yape y Plin en Lima y Callao",
  qolque: "App de finanzas personales para el Perú que anota sola sus gastos",
};

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: product.metaTitle,
    description: product.metaDescription,
    alternates: { canonical: `/software/${product.slug}` },
    ...socialMeta({
      ...(COMPARTIR[product.slug] ?? {
        title: product.metaTitle,
        description: product.metaDescription,
        // Imagen propia de cada programa para WhatsApp y redes (public/social/<slug>-og.png).
        image: { path: `/social/${product.slug}-og.png`, alt: `${product.name}, un sistema de Tu Web Accesible` },
      }),
      path: `/software/${product.slug}`,
    }),
  };
}

// Vista al compartir propia (WhatsApp, Facebook, X) para fichas que la tienen.
const COMPARTIR: Record<string, { title: string; description: string; image: { path: string; alt: string } }> = {
  facturacionsmart: {
    title: "FacturaSmart: boletas y facturas electrónicas válidas ante SUNAT",
    description:
      "Emita boletas y facturas electrónicas desde su celular, válidas ante SUNAT. Planes para pymes y para el Nuevo RUS. Un sistema de Tu Web Accesible.",
    image: { path: "/social/facturasmart-og.png", alt: "FacturaSmart, un sistema de Tu Web Accesible" },
  },
};

// Página de búsqueda local que amplía la ficha (enlace interno para SEO).
const PAGINA_LOCAL: Record<string, { href: string; label: string }> = {
  bodegasmart: {
    href: "/sistema-de-ventas-lima-callao",
    label: "Sistema de ventas para bodegas y negocios en Lima y Callao",
  },
};

const whatsappUrl =
  "/whatsapp";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();
  const waUrl = product.whatsappTema ? `${whatsappUrl}?tema=${product.whatsappTema}` : whatsappUrl;

  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: product.name,
    applicationCategory: "BusinessApplication",
    description: product.metaDescription,
    audience: { "@type": "Audience", audienceType: product.audience },
    creator: ORGANIZATION,
    url: `https://www.tuweb-accesible.com/software/${product.slug}`,
  };

  // La ficha es para decidir (información); el programa funcionando (video,
  // capturas, pasos) vive en su página en vivo, para no repetir lo mismo.
  const enVivo = product.demoUrl?.startsWith("/demos/") ? product.demoUrl : undefined;

  const breadcrumbs = breadcrumbSchema([
    { name: "Inicio", path: "/" },
    { name: "Programas", path: "/programas" },
    { name: product.name, path: `/software/${product.slug}` },
  ]);

  // Mismo origen que la sección FAQ renderizada abajo, para que no se desincronicen.
  const faqSchema = product.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: product.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;

  const others = products.filter((p) => p.slug !== product.slug);
  const guide = product.guide ? getPostBySlug(product.guide) : undefined;
  const local = PAGINA_LOCAL[product.slug];
  const ficha = fichas[product.slug];
  const rubro = H1_RUBRO[product.slug] ?? product.tag;
  // La palabra clave del H1 va en el color de marca (color sólido, nunca degradado).
  const corte = ficha?.clave ? rubro.indexOf(ficha.clave) : -1;
  const acentoVars = ficha
    ? ({ "--acento": ficha.acento.claro, "--acento-osc": ficha.acento.oscuro } as CSSProperties)
    : undefined;
  const acento = "text-(--acento) dark:text-(--acento-osc)";
  const [primera, ...restoSecciones] = product.secciones ?? [];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([schema, breadcrumbs, ...(faqSchema ? [faqSchema] : [])]) }}
      />
      <Navbar />
      <main style={acentoVars} className="bg-surface dark:bg-surface-dark transition-colors duration-300">
        {/* 1. Portada: qué es, para quién y la pantalla de ejemplo al lado. */}
        <section className="pt-28 pb-16 md:pt-36 md:pb-24 px-6">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 items-center">
            <div className="min-w-0">
              <Link
                href="/programas"
                className="flex w-fit items-center gap-1.5 min-h-11 mb-4 -ml-1 px-1 text-sm font-semibold text-text-soft dark:text-text-dark-soft hover:text-text dark:hover:text-text-dark"
              >
                <span aria-hidden>←</span> Volver a los programas
              </Link>
              <span
                className="inline-flex items-center gap-2 rounded-full border border-border dark:border-border-dark bg-surface-alt dark:bg-surface-alt-dark px-4 py-1.5 eyebrow text-text dark:text-text-dark mb-6"
              >
                <span aria-hidden className="w-2 h-2 rounded-full bg-(--acento) dark:bg-(--acento-osc)" />
                {product.tag}
              </span>
              <h1 className="display-sm text-text dark:text-text-dark mb-6">
                {product.logo ? (
                  <span className="flex items-center gap-4">
                    <Image src={product.logo} alt={`Logo de ${product.name}`} width={64} height={64} priority className="shrink-0 rounded-2xl" />
                    <NombreProducto product={product} className="h-11 md:h-14 min-w-0 max-w-full object-contain object-left" priority />
                  </span>
                ) : (
                  product.name
                )}
                {/* La búsqueda que la ficha quiere ganar va dentro del H1, con su palabra clave en color. */}
                <span className="block text-2xl md:text-[2.1rem] leading-tight font-bold tracking-tight text-text dark:text-text-dark mt-4">
                  {corte >= 0 && ficha ? (
                    <>
                      {rubro.slice(0, corte)}
                      <span className={acento}>{ficha.clave}</span>
                      {rubro.slice(corte + ficha.clave.length)}
                    </>
                  ) : (
                    rubro
                  )}
                </span>
              </h1>
              <p className="text-lg md:text-xl text-text-soft dark:text-text-dark-soft leading-relaxed max-w-2xl">
                {product.description}
              </p>
              {/* Un solo botón fuerte: Google Play si la app está publicada; si no, WhatsApp con la demo como secundaria. */}
              {product.playStoreUrl ? (
                <>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 mt-10">
                    {/* Insignia oficial de Google Play (guía de marca: sin modificar, enlazada a la ficha). */}
                    <a
                      href={product.playStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="press inline-flex items-center justify-center self-start rounded-xl"
                    >
                      <Image
                        src="/google-play-badge.png"
                        alt="Descargar en Google Play"
                        width={646}
                        height={250}
                        className="h-16 w-auto -my-2"
                        priority
                      />
                    </a>
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="press inline-flex items-center justify-center self-start sm:self-auto gap-2 min-h-12 px-6 rounded-2xl font-semibold text-text dark:text-text-dark border border-border dark:border-border-dark hover:bg-surface-alt dark:hover:bg-surface-alt-dark"
                    >
                      <WhatsAppIcon />
                      Consultas por WhatsApp
                    </a>
                  </div>
                  {product.demoUrl && (
                    <a
                      href={product.demoUrl}
                      {...(product.demoUrl.startsWith("/") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                      className="inline-flex items-center gap-1.5 min-h-12 mt-3 text-primary font-semibold underline-offset-4 hover:underline rounded-lg"
                    >
                      Verlo en vivo <span aria-hidden>→</span>
                    </a>
                  )}
                </>
              ) : (
                <div className="flex flex-col sm:flex-row gap-3 mt-10">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="press inline-flex items-center justify-center gap-2.5 min-h-12 px-6 rounded-2xl bg-wa text-wa-ink font-bold hover:bg-wa-hi shadow-lg shadow-wa/25"
                  >
                    <WhatsAppIcon />
                    Pedir una demo por WhatsApp
                  </a>
                  {product.demoUrl && (
                    <a
                      href={product.demoUrl}
                      {...(product.demoUrl.startsWith("/") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                      className="press inline-flex items-center justify-center gap-2 min-h-12 px-6 rounded-2xl font-semibold text-text dark:text-text-dark border border-border dark:border-border-dark hover:bg-surface-alt dark:hover:bg-surface-alt-dark"
                    >
                      Ver la demo en vivo <span aria-hidden>↗</span>
                    </a>
                  )}
                </div>
              )}
              <CompartirWhatsApp
                className="mt-4"
                texto={`${product.name}, un sistema de Tu Web Accesible:`}
                url={`https://www.tuweb-accesible.com/software/${product.slug}`}
              />
            </div>
            {enVivo ? (
              <aside className="rounded-3xl border border-border dark:border-border-dark bg-surface-alt dark:bg-surface-alt-dark p-8 card-shadow">
                <span className={`eyebrow ${acento}`}>En resumen</span>
                <dl className="mt-5 space-y-5">
                  <div>
                    <dt className="text-sm font-semibold text-text-soft dark:text-text-dark-soft">Para quién es</dt>
                    <dd className="mt-1 text-text dark:text-text-dark leading-relaxed">{product.audience}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-semibold text-text-soft dark:text-text-dark-soft">Qué incluye</dt>
                    <dd className="mt-1 text-text dark:text-text-dark leading-relaxed">
                      {product.features.length} funciones, explicadas abajo una por una
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm font-semibold text-text-soft dark:text-text-dark-soft">Cómo nació</dt>
                    <dd className="mt-1 text-text dark:text-text-dark leading-relaxed">De un negocio real; le contamos la historia más abajo</dd>
                  </div>
                </dl>
                <Link
                  href={enVivo}
                  className="press mt-7 inline-flex w-full items-center justify-center gap-2 min-h-12 px-6 rounded-2xl font-semibold text-white dark:text-surface-dark bg-(--acento) dark:bg-(--acento-osc) hover:brightness-110"
                >
                  Verlo funcionando <span aria-hidden>→</span>
                </Link>
              </aside>
            ) : (
              ficha && <Mockup mockup={ficha.mockup} />
            )}
          </div>
        </section>

        {/* 2. El problema, en las palabras del dueño del negocio. */}
        {ficha && (
          <section className="py-20 md:py-24 px-6 bg-surface-alt dark:bg-surface-alt-dark">
            <div className="max-w-6xl mx-auto">
              <span className={`eyebrow ${acento}`}>El problema</span>
              <h2 className="display-sm text-text dark:text-text-dark mt-3 mb-12 max-w-3xl">{ficha.problema.titulo}</h2>
              <div className="grid md:grid-cols-3 gap-5">
                {ficha.problema.items.map((it) => (
                  <div
                    key={it.frase}
                    className="rounded-2xl border border-border dark:border-border-dark bg-surface dark:bg-surface-dark p-7 card-shadow"
                  >
                    <h3 className={`text-xl font-bold mb-3 ${acento}`}>{it.frase}</h3>
                    <p className="text-text-soft dark:text-text-dark-soft leading-relaxed">{it.detalle}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 3. Cómo funciona, en tres pasos (si tiene página en vivo, los pasos van allá). */}
        {ficha && !enVivo && (
          <section className="py-20 md:py-24 px-6">
            <div className="max-w-6xl mx-auto">
              <span className={`eyebrow ${acento}`}>Cómo funciona</span>
              <h2 className="display-sm text-text dark:text-text-dark mt-3 mb-12">Tres pasos con {product.name}</h2>
              <ol className="grid md:grid-cols-3 gap-8">
                {ficha.pasos.map((p, i) => (
                  <li key={p.titulo} className="relative">
                    <span
                      aria-hidden
                      className="flex items-center justify-center w-12 h-12 rounded-2xl font-bold text-lg mb-5 text-white dark:text-surface-dark bg-(--acento) dark:bg-(--acento-osc)"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-xl font-bold text-text dark:text-text-dark mb-2">{p.titulo}</h3>
                    <p className="text-text-soft dark:text-text-dark-soft leading-relaxed">{p.detalle}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {/* 4. Funciones. */}
        <section className="py-20 md:py-24 px-6 bg-surface-alt dark:bg-surface-alt-dark">
          <div className="max-w-6xl mx-auto">
            <span className={`eyebrow ${acento}`}>Funciones</span>
            <h2 className="display-sm text-text dark:text-text-dark mt-3 mb-12">Todo lo que incluye {product.name}</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {product.features.map((f) => (
                <div
                  key={f.name}
                  className="rounded-2xl border border-border dark:border-border-dark p-6 bg-surface dark:bg-surface-dark card-shadow"
                >
                  <span aria-hidden className="block w-8 h-1 rounded-full mb-4 bg-(--acento) dark:bg-(--acento-osc)" />
                  <h3 className="font-bold text-text dark:text-text-dark mb-2">{f.name}</h3>
                  <p className="text-sm text-text-soft dark:text-text-dark-soft leading-relaxed">{f.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4b. El programa funcionando está en su página en vivo: aquí solo el enlace. */}
        {enVivo && (
          <section className="px-6 pb-4">
            <div className="max-w-6xl mx-auto">
              <Link
                href={enVivo}
                className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl border border-border dark:border-border-dark p-8 hover:-translate-y-0.5 transition-transform"
                style={{ background: "color-mix(in oklch, var(--acento, var(--color-primary)) 9%, transparent)" }}
              >
                <span>
                  <span className={`eyebrow ${acento}`}>En vivo</span>
                  <span className="block text-2xl font-bold text-text dark:text-text-dark mt-2">Mire {product.name} funcionando</span>
                  <span className="block text-text-soft dark:text-text-dark-soft mt-1">
                    {product.video || product.capturas?.length
                      ? "El video de un caso completo, las pantallas reales y los pasos del día a día, con datos de ejemplo."
                      : "Las pantallas y los pasos del día a día, con datos de ejemplo."}
                  </span>
                </span>
                <span className={`inline-flex items-center gap-2 font-semibold ${acento}`}>
                  Ver en vivo <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </Link>
            </div>
          </section>
        )}

        {/* 5. En la práctica: el día a día con el sistema, y de dónde salió (al costado). */}
        <section className="py-20 md:py-24 px-6">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.2fr_0.8fr] gap-10 lg:gap-14 items-start">
            <div className="min-w-0">
              {primera ? (
                <>
                  <span className={`eyebrow ${acento}`}>{primera.eyebrow}</span>
                  <h2 className="display-sm text-text dark:text-text-dark mt-3 mb-6">{primera.titulo}</h2>
                  <div className="space-y-5">
                    {primera.parrafos.map((p, i) => (
                      <p key={i} className="text-text-soft dark:text-text-dark-soft leading-relaxed text-lg">{p}</p>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <span className={`eyebrow ${acento}`}>Origen</span>
                  <h2 className="display-sm text-text dark:text-text-dark mt-3 mb-6">De un negocio real a un producto</h2>
                </>
              )}
            </div>
            <aside className="rounded-3xl border border-border dark:border-border-dark bg-surface-alt dark:bg-surface-alt-dark p-8 card-shadow">
              <span className={`eyebrow ${acento}`}>Origen</span>
              <h3 className="text-xl font-bold text-text dark:text-text-dark mt-2 mb-4">De un negocio real a un producto</h3>
              <div className="space-y-4">
                {product.origin.map((p, i) => (
                  <p key={i} className="text-text-soft dark:text-text-dark-soft leading-relaxed">{p}</p>
                ))}
              </div>
            </aside>
          </div>
        </section>

        {restoSecciones.map((s) => (
          <section key={s.titulo} className="py-20 md:py-24 px-6 border-t border-border dark:border-border-dark">
            <div className="max-w-6xl mx-auto [&>*]:max-w-3xl">
              <span className={`eyebrow ${acento}`}>{s.eyebrow}</span>
              <h2 className="display-sm text-text dark:text-text-dark mt-3 mb-6">{s.titulo}</h2>
              <div className="space-y-5">
                {s.parrafos.map((p, i) => (
                  <p key={i} className="text-text-soft dark:text-text-dark-soft leading-relaxed text-lg">{p}</p>
                ))}
              </div>
            </div>
          </section>
        ))}

        {/* 5b. Precios: solo en la ficha de FacturaSmart (pedido de Manu, 17 dic 2026). */}
        {product.slug === "facturacionsmart" && <PreciosFacturaSmart waUrl={waUrl} />}

        {/* 6. Preguntas frecuentes (mismo origen que el FAQPage de arriba). */}
        {(product.faqs?.length || guide || local) && (
          <section className="py-20 md:py-24 px-6 bg-surface-alt dark:bg-surface-alt-dark">
            <div className="max-w-6xl mx-auto [&>*]:max-w-3xl">
              {product.faqs && product.faqs.length > 0 && (
                <>
                  <span className={`eyebrow ${acento}`}>Preguntas frecuentes</span>
                  <h2 className="display-sm text-text dark:text-text-dark mt-3 mb-8">
                    Lo que más nos preguntan sobre {product.name}
                  </h2>
                  <div className="space-y-3">
                    {product.faqs.map((f) => (
                      <details
                        key={f.q}
                        className="group rounded-2xl border border-border dark:border-border-dark bg-surface dark:bg-surface-dark p-5"
                      >
                        <summary className="cursor-pointer list-none flex items-start justify-between gap-4 font-semibold text-text dark:text-text-dark">
                          <h3 className="text-base">{f.q}</h3>
                          <span aria-hidden className={`transition-transform group-open:rotate-45 text-xl leading-none ${acento}`}>+</span>
                        </summary>
                        <p className="mt-3 text-text-soft dark:text-text-dark-soft leading-relaxed">{f.a}</p>
                      </details>
                    ))}
                  </div>
                </>
              )}
              {guide && (
                <p className="text-text-soft dark:text-text-dark-soft mt-10">
                  Guía relacionada:{" "}
                  <Link href={`/blog/${guide.slug}`} className="text-primary font-semibold hover:underline">
                    {guide.title}
                  </Link>
                </p>
              )}
              {local && (
                <p className="text-text-soft dark:text-text-dark-soft mt-4">
                  Más información:{" "}
                  <Link href={local.href} className="text-primary font-semibold hover:underline">
                    {local.label}
                  </Link>
                </p>
              )}
            </div>
          </section>
        )}

        {/* 7. Reseñas reales de Google. */}
        <Resenas />

        {/* 8. Cierre con el botón de WhatsApp de la ficha. */}
        <section className="px-6 pb-20 md:pb-24">
          <div
            className="max-w-6xl mx-auto rounded-3xl p-10 md:p-14 text-center border border-border dark:border-border-dark"
            style={{ background: "color-mix(in oklch, var(--acento, var(--color-primary)) 9%, transparent)" }}
          >
            <h2 className="display-sm text-text dark:text-text-dark max-w-2xl mx-auto">
              ¿Lo vemos funcionando en su negocio?
            </h2>
            <p className="text-lg text-text-soft dark:text-text-dark-soft mt-4 max-w-xl mx-auto">
              Escríbanos por WhatsApp y le mostramos {product.name} con un caso como el suyo, sin compromiso.
            </p>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="press inline-flex items-center justify-center gap-2.5 min-h-12 px-7 mt-8 rounded-2xl bg-wa text-wa-ink font-bold hover:bg-wa-hi shadow-lg shadow-wa/25"
            >
              <WhatsAppIcon />
              Escribir por WhatsApp
            </a>
          </div>
        </section>

        {/* 9. Otros productos. */}
        <section className="py-20 px-6 bg-surface-alt dark:bg-surface-alt-dark">
          <div className="max-w-6xl mx-auto">
            <span className="eyebrow text-primary">Otros productos</span>
            <h2 className="text-2xl font-bold text-text dark:text-text-dark mt-3 mb-10">
              También construimos esto
            </h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {others.map((o) => (
                <Link
                  key={o.slug}
                  href={`/software/${o.slug}`}
                  className="block rounded-2xl border border-border dark:border-border-dark p-5 bg-surface dark:bg-surface-dark hover:-translate-y-1 transition-transform"
                >
                  <span className="text-xs font-semibold text-primary">{o.tag}</span>
                  <p className="font-bold text-text dark:text-text-dark mt-2 flex items-center gap-2.5 min-w-0">
                    {o.logo && <Image src={o.logo} alt={`Logo de ${o.name}`} width={32} height={32} className="shrink-0 rounded-lg" />}
                    <NombreProducto product={o} className="h-6 min-w-0 max-w-full object-contain object-left" />
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
