import type { Metadata } from "next";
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

// Complemento del H1 de cada ficha: la búsqueda del rubro, en palabras del cliente.
const H1_RUBRO: Record<string, string> = {
  restaurantsmart: "Sistema para restaurantes en Lima y Callao: salón, delivery y caja",
  comandachat: "Pedidos por WhatsApp con IA para restaurantes en Lima y Callao",
  tallersmart: "Software para talleres mecánicos y de autogas en Lima y Callao",
  copilotosmart: "App para conductores de Uber, InDriver y DiDi en Lima y Callao",
  barberiasmart: "Software para administrar su barbería en Lima y Callao",
  controlwash: "Software para car wash y lavaderos de autos en Lima y Callao",
  facturacionsmart: "Facturación electrónica directo a SUNAT en Lima y Callao",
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
      title: product.metaTitle,
      description: product.metaDescription,
      path: `/software/${product.slug}`,
    }),
  };
}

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

  const breadcrumbs = breadcrumbSchema([
    { name: "Inicio", path: "/" },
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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([schema, breadcrumbs, ...(faqSchema ? [faqSchema] : [])]) }}
      />
      <Navbar />
      <main className="bg-surface dark:bg-surface-dark transition-colors duration-300">
        <section className="pt-28 pb-14 md:pt-36 md:pb-20 px-6">
          <div className="max-w-5xl mx-auto">
            <span className="block eyebrow text-primary mb-4">
              {product.tag}
            </span>
            <h1 className="display-sm text-text dark:text-text-dark mb-6 max-w-3xl">
              {product.logo ? (
                <span className="flex items-center gap-4">
                  <Image src={product.logo} alt="" width={64} height={64} priority className="shrink-0 rounded-2xl" />
                  <NombreProducto product={product} className="h-11 md:h-14 min-w-0 max-w-full object-contain object-left" priority />
                </span>
              ) : (
                product.name
              )}
              {/* La búsqueda que la ficha quiere ganar va dentro del H1, en tamaño secundario. */}
              <span className="block text-2xl md:text-3xl font-semibold tracking-tight text-text-soft dark:text-text-dark-soft mt-3">
                {H1_RUBRO[product.slug] ?? product.tag}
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
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-12 mt-3 text-primary font-semibold underline-offset-4 hover:underline rounded-lg"
              >
                Ver la página de {product.name} <span aria-hidden>↗</span>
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
                target="_blank"
                rel="noopener noreferrer"
                className="press inline-flex items-center justify-center gap-2 min-h-12 px-6 rounded-2xl font-semibold text-text dark:text-text-dark border border-border dark:border-border-dark hover:bg-surface-alt dark:hover:bg-surface-alt-dark"
              >
                Ver la demo en vivo <span aria-hidden>↗</span>
              </a>
              )}
            </div>
            )}
          </div>
        </section>

        <section className="py-20 px-6 bg-surface-alt dark:bg-surface-alt-dark">
          <div className="max-w-5xl mx-auto [&>*]:max-w-3xl">
            <span className="eyebrow text-primary">Origen</span>
            <h2 className="text-2xl font-bold text-text dark:text-text-dark mt-3 mb-6">
              De un negocio real a un producto
            </h2>
            <div className="space-y-5">
              {product.origin.map((p, i) => (
                <p key={i} className="text-text-soft dark:text-text-dark-soft leading-relaxed text-lg">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>

        {product.secciones?.map((s, si) => (
          <section key={s.titulo} className={`py-20 px-6 ${si > 0 ? "border-t border-border dark:border-border-dark" : ""}`}>
            <div className="max-w-5xl mx-auto [&>*]:max-w-3xl">
              <span className="eyebrow text-primary">{s.eyebrow}</span>
              <h2 className="text-2xl font-bold text-text dark:text-text-dark mt-3 mb-6">{s.titulo}</h2>
              <div className="space-y-5">
                {s.parrafos.map((p, i) => (
                  <p key={i} className="text-text-soft dark:text-text-dark-soft leading-relaxed text-lg">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </section>
        ))}

        <section className={`py-20 px-6 ${product.secciones?.length ? "border-t border-border dark:border-border-dark" : ""}`}>
          <div className="max-w-5xl mx-auto">
            <span className="eyebrow text-primary">Módulos</span>
            <h2 className="text-2xl font-bold text-text dark:text-text-dark mt-3 mb-10">
              Todo lo que incluye {product.name}
            </h2>
            <div className="grid sm:grid-cols-2 gap-5">
              {product.features.map((f) => (
                <div
                  key={f.name}
                  className="rounded-2xl border border-border dark:border-border-dark p-6 bg-surface dark:bg-surface-dark card-shadow"
                >
                  <h3 className="font-bold text-text dark:text-text-dark mb-2">{f.name}</h3>
                  <p className="text-sm text-text-soft dark:text-text-dark-soft leading-relaxed">{f.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {(product.faqs?.length || guide || local) && (
          <section className="py-20 px-6 bg-surface-alt dark:bg-surface-alt-dark">
            <div className="max-w-5xl mx-auto [&>*]:max-w-3xl">
              {product.faqs && product.faqs.length > 0 && (
                <>
                  <span className="eyebrow text-primary">Preguntas frecuentes</span>
                  <h2 className="text-2xl font-bold text-text dark:text-text-dark mt-3 mb-8">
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
                          <span aria-hidden className="text-primary transition-transform group-open:rotate-45 text-xl leading-none">+</span>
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

        {/* Alterna el fondo con la sección anterior (FAQ en gris, o Módulos en blanco). */}
        <section className={`py-20 px-6 ${product.faqs?.length || guide || local ? "" : "bg-surface-alt dark:bg-surface-alt-dark"}`}>
          <div className="max-w-5xl mx-auto">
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
                    {o.logo && <Image src={o.logo} alt="" width={32} height={32} className="shrink-0 rounded-lg" />}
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
