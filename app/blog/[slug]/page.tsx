import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../components/Navbar";
import WhatsAppIcon from "../../components/WhatsAppIcon";
import Footer from "../../components/Footer";
import { posts, getPostBySlug, getRelatedPosts } from "../../lib/posts";
import { products } from "../../lib/products";
import { socialMeta, breadcrumbSchema, ORGANIZATION } from "../../lib/seo";

const linkClass = "text-primary font-semibold hover:underline";

// Cada nombre de producto enlaza a su página /software/[slug].
const PRODUCT_LINKS = new Map(products.map((p) => [p.name, `/software/${p.slug}`]));
const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const PRODUCT_PATTERN = new RegExp(
  `(${[...PRODUCT_LINKS.keys()].sort((a, b) => b.length - a.length).map(escapeRe).join("|")})`,
  "g"
);

function linkifyProducts(text: string, keyPrefix: string): React.ReactNode[] {
  return text.split(PRODUCT_PATTERN).map((part, i) => {
    const href = PRODUCT_LINKS.get(part);
    return href ? (
      <Link key={`${keyPrefix}-${i}`} href={href} className={linkClass}>
        {part}
      </Link>
    ) : (
      part
    );
  });
}

// Admite enlaces explícitos estilo markdown, [texto](url), dentro de un párrafo.
// El texto de un enlace explícito no se vuelve a enlazar como producto.
// Admite **negrita** dentro de un párrafo, y dentro de ella enlaces y nombres de producto.
function renderParagraph(text: string): React.ReactNode[] {
  return text.split(/\*\*(.+?)\*\*/g).flatMap((part, i): React.ReactNode[] =>
    i % 2 === 1
      ? [<strong key={`b${i}`} className="font-semibold text-text dark:text-text-dark">{renderLinks(part, `b${i}`)}</strong>]
      : renderLinks(part, `n${i}`)
  );
}

function renderLinks(text: string, k: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const mdLink = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = mdLink.exec(text))) {
    nodes.push(...linkifyProducts(text.slice(last, m.index), `${k}t${last}`));
    const [, label, href] = m;
    nodes.push(
      href.startsWith("/") ? (
        <Link key={`${k}l${m.index}`} href={href} className={linkClass}>{label}</Link>
      ) : (
        <a key={`${k}l${m.index}`} href={href} target="_blank" rel="noopener" className={linkClass}>{label}</a>
      )
    );
    last = m.index + m[0].length;
  }
  nodes.push(...linkifyProducts(text.slice(last), `${k}t${last}`));
  return nodes;
}

// Junta las líneas seguidas que empiezan con "- " o "1. " en una sola lista.
function agruparListas(content: string[]): (string | string[])[] {
  const out: (string | string[])[] = [];
  for (const c of content) {
    const tipo = c.startsWith("- ") ? "ul" : /^\d+\. /.test(c) ? "ol" : null;
    const prev = out[out.length - 1];
    if (tipo && Array.isArray(prev) && (/^\d+\. /.test(prev[0]) ? "ol" : "ul") === tipo) prev.push(c);
    else out.push(tipo ? [c] : c);
  }
  return out;
}

// Tabla escrita en el contenido como markdown: "| A | B |\n|---|---|\n| a | b |".
// La primera fila es el encabezado y la primera columna, el criterio. En celular la
// tabla se desliza de lado dentro de su caja, sin mover la página.
function BlogTable({ source }: { source: string }) {
  const rows = source
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.startsWith("|") && !/^\|[\s:|-]+\|$/.test(line))
    .map((line) => line.replace(/^\||\|$/g, "").split("|").map((cell) => cell.trim()));
  const [head, ...body] = rows;
  if (!head) return null;
  return (
    <>
    {/* Celular: una ficha por criterio, con las opciones una debajo de otra. */}
    <div className="sm:hidden space-y-3">
      {body.map((row, r) => (
        <div key={r} className="rounded-2xl border border-border dark:border-border-dark p-4">
          <p className="font-semibold text-text dark:text-text-dark mb-2">{row[0]}</p>
          <dl className="space-y-1.5 text-[0.9375rem] leading-snug">
            {row.slice(1).map((cell, c) => (
              <div key={c} className="grid grid-cols-[7.5rem_1fr] gap-3">
                <dt className="text-text-faint dark:text-text-dark-faint">{head[c + 1]}</dt>
                <dd className={c === row.length - 2 ? "font-semibold text-text dark:text-text-dark" : "text-text-soft dark:text-text-dark-soft"}>
                  {renderParagraph(cell)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
    <div className="hidden sm:block overflow-x-auto rounded-2xl border border-border dark:border-border-dark">
      <table className="w-full min-w-[34rem] text-left text-[0.9375rem] leading-snug">
        <thead className="bg-surface-alt dark:bg-surface-alt-dark">
          <tr>
            {head.map((cell, c) => (
              <th key={c} scope="col" className="px-4 py-3 font-semibold text-text dark:text-text-dark">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {body.map((row, r) => (
            <tr key={r} className="border-t border-border dark:border-border-dark">
              {row.map((cell, c) =>
                c === 0 ? (
                  <th key={c} scope="row" className="px-4 py-3 font-semibold text-text dark:text-text-dark align-top">
                    {cell}
                  </th>
                ) : (
                  <td key={c} className="px-4 py-3 text-text-soft dark:text-text-dark-soft align-top">
                    {renderParagraph(cell)}
                  </td>
                )
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </>
  );
}

// FAQPage a partir de la sección "## Preguntas frecuentes…" del propio artículo: cada
// "### ¿…?" es una pregunta y el párrafo siguiente, su respuesta. Así el schema nunca se
// desincroniza del texto visible. Sin esa sección, no se emite nada.
function faqPageSchema(content: string[]) {
  const start = content.findIndex((c) => /^## Preguntas frecuentes/.test(c));
  if (start === -1) return null;
  const plain = (t: string) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "");
  const items: { q: string; a: string }[] = [];
  for (let i = start + 1; i < content.length; i++) {
    const c = content[i];
    if (c.startsWith("## ")) break;
    if (c.startsWith("### ") && content[i + 1] && !content[i + 1].startsWith("#")) {
      items.push({ q: c.slice(4), a: plain(content[i + 1]) });
    }
  }
  if (!items.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
}

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  // La marca se agrega solo si el título completo cabe en ~60 caracteres.
  const base = post.seoTitle ?? post.title;
  const withBrand = `${base} | Tu Web Accesible`;
  const title = withBrand.length <= 60 ? withBrand : base;
  return {
    title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    ...socialMeta({
      title: post.title,
      description: post.excerpt,
      path: `/blog/${post.slug}`,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
    }),
  };
}

const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "set", "oct", "nov", "dic"];

function formatDate(iso: string) {
  // Formato del sitio: "18 nov 2026". Se arma a mano para que sea igual en el servidor y el navegador.
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  return `${d} ${MESES[m - 1]} ${y}`;
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();
  const related = getRelatedPosts(slug);

  const whatsappUrl =
    "/whatsapp";

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    author: ORGANIZATION,
    publisher: ORGANIZATION,
    image: "https://www.tuweb-accesible.com/og-image.png",
    mainEntityOfPage: `https://www.tuweb-accesible.com/blog/${post.slug}`,
  };

  const faqSchema = faqPageSchema(post.content);
  const breadcrumbs = breadcrumbSchema([
    { name: "Inicio", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema ? [articleSchema, breadcrumbs, faqSchema] : [articleSchema, breadcrumbs]) }}
      />
      <Navbar />
      <main className="pt-28 pb-24 md:pt-36 md:pb-32 px-6 bg-surface dark:bg-surface-dark transition-colors duration-300 min-h-screen">
        <article className="max-w-2xl mx-auto">
          <Link href="/blog" className="text-sm font-medium text-text-faint dark:text-text-dark-faint hover:text-primary transition-colors">
            ← Volver al blog
          </Link>

          <div className="flex items-center justify-between mt-8 mb-6">
            <span className="text-sm font-semibold text-primary">
              {post.category}
            </span>
            <span className="text-xs text-text-faint dark:text-text-dark-faint">
              {post.updated ? `Actualizado el ${formatDate(post.updated)}` : formatDate(post.date)} · {post.readTime}
            </span>
          </div>

          <h1 className="display-sm text-text dark:text-text-dark mb-10">{post.title}</h1>

          <div className="space-y-6">
            {agruparListas(post.content).map((paragraph, i) =>
              Array.isArray(paragraph) ? (
                /^\d+\. /.test(paragraph[0]) ? (
                  <ol key={i} className="list-decimal pl-6 space-y-3 text-lg text-text-soft dark:text-text-dark-soft leading-relaxed marker:font-semibold marker:text-primary">
                    {paragraph.map((li, j) => <li key={j} className="pl-1">{renderParagraph(li.replace(/^\d+\. /, ""))}</li>)}
                  </ol>
                ) : (
                  <ul key={i} className="list-disc pl-6 space-y-3 text-lg text-text-soft dark:text-text-dark-soft leading-relaxed marker:text-primary">
                    {paragraph.map((li, j) => <li key={j} className="pl-1">{renderParagraph(li.slice(2))}</li>)}
                  </ul>
                )
              ) : paragraph.startsWith("|") ? (
                <BlogTable key={i} source={paragraph} />
              ) : paragraph.startsWith("### ") ? (
                <h3 key={i} className="font-bold text-lg md:text-xl text-text dark:text-text-dark pt-2">
                  {paragraph.slice(4)}
                </h3>
              ) : paragraph.startsWith("## ") ? (
                <h2 key={i} className="display-sm text-xl md:text-2xl text-text dark:text-text-dark pt-4">
                  {paragraph.slice(3)}
                </h2>
              ) : (
                <p key={i} className="text-lg text-text-soft dark:text-text-dark-soft leading-relaxed">
                  {renderParagraph(paragraph)}
                </p>
              )
            )}
          </div>

          {post.cta && (
            <div className="mt-10 rounded-2xl border border-border dark:border-border-dark p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              {post.cta.nota && <p className="text-text-soft dark:text-text-dark-soft">{post.cta.nota}</p>}
              {post.cta.href.startsWith("/") ? (
                <Link href={post.cta.href} className="press inline-flex items-center justify-center min-h-12 px-6 rounded-2xl bg-primary text-primary-ink font-bold hover:opacity-90 shrink-0">
                  {post.cta.label} <span aria-hidden className="ml-2">→</span>
                </Link>
              ) : (
                <a href={post.cta.href} target="_blank" rel="noopener" className="press inline-flex items-center justify-center min-h-12 px-6 rounded-2xl bg-primary text-primary-ink font-bold hover:opacity-90 shrink-0">
                  {post.cta.label} <span aria-hidden className="ml-2">↗</span>
                </a>
              )}
            </div>
          )}

          <p className="text-text-soft dark:text-text-dark-soft mt-10">
            Conozca el detalle de todo lo que hacemos en nuestra{" "}
            <Link href="/servicios" className="text-primary font-semibold hover:underline">
              página de servicios
            </Link>
            .
          </p>

          <div className="bg-surface-alt dark:bg-surface-alt-dark rounded-2xl border border-border dark:border-border-dark mt-16 p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <p className="font-bold text-xl text-text dark:text-text-dark">¿Conversamos sobre su proyecto?</p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="press inline-flex items-center justify-center gap-2.5 min-h-12 px-6 rounded-2xl bg-wa text-wa-ink font-bold hover:bg-wa-hi shadow-lg shadow-wa/25"
            >
              <WhatsAppIcon />
              Escribirnos por WhatsApp
            </a>
          </div>

          {related.length > 0 && (
            <div className="mt-16">
              <p className="eyebrow text-primary mb-6">Le puede interesar también</p>
              <div className="grid sm:grid-cols-2 gap-4">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/blog/${r.slug}`}
                    className="block rounded-2xl border border-border dark:border-border-dark p-5 hover:bg-surface-alt dark:hover:bg-surface-alt-dark transition-colors"
                  >
                    <span className="text-xs font-semibold text-primary">{r.category}</span>
                    <p className="font-bold text-text dark:text-text-dark mt-1 leading-snug">{r.title}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </article>
      </main>
      <Footer />
    </>
  );
}
