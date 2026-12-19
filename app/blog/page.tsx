import type { Metadata } from "next";
import { breadcrumbSchema, socialMeta } from "../lib/seo";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { posts } from "../lib/posts";

const TITLE = "Blog | Tu Web Accesible — Tecnología para negocios en Perú";
const DESCRIPTION =
  "Guías prácticas para negocios en Perú: páginas web, ventas por WhatsApp, facturación electrónica y sistemas para restaurantes, talleres, bodegas y más.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/blog" },
  ...socialMeta({ title: TITLE, description: DESCRIPTION, path: "/blog" }),
};

const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "set", "oct", "nov", "dic"];

function formatDate(iso: string) {
  // Formato del sitio: "18 nov 2026". Se arma a mano para que sea igual en el servidor y el navegador.
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  return `${d} ${MESES[m - 1]} ${y}`;
}

const breadcrumbs = breadcrumbSchema([
  { name: "Inicio", path: "/" },
  { name: "Blog", path: "/blog" },
]);

export default function BlogPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <Navbar />
      <main className="pt-28 pb-24 md:pt-36 md:pb-32 px-6 bg-surface-alt dark:bg-surface-alt-dark transition-colors duration-300 min-h-screen">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-12">
            <span className="eyebrow text-primary">Blog</span>
            <h1 className="display-sm text-text dark:text-text-dark mt-3">
              Guías para vender más con su negocio
            </h1>
            <p className="text-text-soft dark:text-text-dark-soft text-lg mt-5 leading-relaxed">
              Ideas sobre infraestructura, propiedad del código y estrategia digital, escritas para dueños de negocio, no para programadores.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group bg-surface dark:bg-surface-dark rounded-2xl p-6 md:p-9 flex flex-col border border-border dark:border-border-dark card-shadow hover:-translate-y-1 transition-transform"
              >
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 mb-8">
                  <span className="text-sm font-semibold text-primary">
                    {post.category}
                  </span>
                  <span className="text-xs text-text-faint dark:text-text-dark-faint">{formatDate(post.date)}</span>
                </div>
                <h2 className="text-2xl font-bold text-text dark:text-text-dark mb-3 tracking-tight group-hover:text-primary transition-colors">
                  {post.title}
                </h2>
                <p className="text-text-soft dark:text-text-dark-soft leading-relaxed mb-8 flex-1">{post.excerpt}</p>
                <div className="flex items-center justify-between text-xs text-text-faint dark:text-text-dark-faint">
                  <span>{post.readTime} de lectura</span>
                  <span className="text-primary font-semibold group-hover:translate-x-1 transition-transform inline-block">Leer más →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
