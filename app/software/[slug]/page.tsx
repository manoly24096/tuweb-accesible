import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { products, getProductBySlug } from "../../lib/products";
import { getPostBySlug } from "../../lib/posts";
import { socialMeta, breadcrumbSchema, ORGANIZATION } from "../../lib/seo";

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

const whatsappUrl =
  "/whatsapp";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([schema, breadcrumbs, ...(faqSchema ? [faqSchema] : [])]) }}
      />
      <Navbar />
      <main className="bg-surface dark:bg-surface-dark transition-colors duration-300">
        <section className="relative pt-40 pb-20 md:pt-48 md:pb-28 px-6 overflow-hidden">
          <div aria-hidden className="pointer-events-none absolute top-[-14rem] left-1/2 -translate-x-1/2 w-[46rem] h-[46rem] rounded-full gradient-orb" />
          <div className="max-w-3xl mx-auto relative text-center">
            <span className="inline-block text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full mb-6">
              {product.tag}
            </span>
            <h1 className="display-sm text-text dark:text-text-dark mb-6">{product.name}</h1>
            <p className="text-lg md:text-xl text-text-soft dark:text-text-dark-soft leading-relaxed">
              {product.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-10">
              {product.demoUrl && (
              <a
                href={product.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="press inline-flex items-center gap-2 bg-primary text-primary-ink font-semibold px-7 py-4 rounded-full hover:bg-primary-hi shadow-lg shadow-primary/25"
              >
                Ver demo en vivo
              </a>
              )}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="press inline-flex items-center gap-2 text-text dark:text-text-dark font-medium px-7 py-4 rounded-full border border-border dark:border-border-dark hover:bg-surface-alt dark:hover:bg-surface-alt-dark"
              >
                Pedir una demo por WhatsApp
              </a>
            </div>
          </div>
        </section>

        <section className="py-20 px-6 bg-surface-alt dark:bg-surface-alt-dark">
          <div className="max-w-3xl mx-auto">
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

        <section className="py-20 px-6">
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

        {(product.faqs?.length || guide) && (
          <section className="py-20 px-6 bg-surface-alt dark:bg-surface-alt-dark">
            <div className="max-w-3xl mx-auto">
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
            </div>
          </section>
        )}

        {/* Alterna el fondo con la sección anterior (FAQ en gris, o Módulos en blanco). */}
        <section className={`py-20 px-6 ${product.faqs?.length || guide ? "" : "bg-surface-alt dark:bg-surface-alt-dark"}`}>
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
                  <p className="font-bold text-text dark:text-text-dark mt-1">{o.name}</p>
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
