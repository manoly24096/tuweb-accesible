import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import WhatsAppIcon from "../components/WhatsAppIcon";
import Footer from "../components/Footer";
import { socialMeta, breadcrumbSchema } from "../lib/seo";
import { GOOGLE_PROFILE } from "../lib/resenas";
import { CORREO, HORARIO, WHATSAPP_VISIBLE } from "../lib/contacto";

const TITLE = "Contacto | Tu Web Accesible, Lima y Callao";
const DESCRIPTION =
  "Escríbanos por WhatsApp al 921 773 497. Atendemos negocios de Lima y Callao de lunes a sábado, desde Ventanilla. Vea nuestro horario y cómo contactarnos.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/contacto" },
  ...socialMeta({ title: TITLE, description: DESCRIPTION, path: "/contacto" }),
};

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: TITLE,
  url: "https://www.tuweb-accesible.com/contacto",
  about: { "@id": "https://www.tuweb-accesible.com/#organizacion" },
};

const breadcrumbs = breadcrumbSchema([
  { name: "Inicio", path: "/" },
  { name: "Contacto", path: "/contacto" },
]);

const fila = "flex items-baseline justify-between gap-6 py-4 border-b border-border dark:border-border-dark last:border-b-0";

export default function ContactoPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([contactSchema, breadcrumbs]) }}
      />
      <Navbar />
      <main className="bg-surface dark:bg-surface-dark transition-colors duration-300">
        <section className="pt-28 pb-14 md:pt-36 md:pb-20 px-6">
          <div className="max-w-5xl mx-auto">
            <span className="block eyebrow text-primary mb-4">Lima y Callao · Ventanilla, Callao</span>
            <h1 className="display-sm text-text dark:text-text-dark mb-6 max-w-3xl">Contacto</h1>
            <p className="text-lg md:text-xl text-text-soft dark:text-text-dark-soft leading-relaxed max-w-2xl">
              La forma más rápida de hablar con nosotros es por WhatsApp. Cuéntenos qué negocio tiene y qué necesita, y le respondemos en nuestro horario de atención.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mt-10">
              <a
                href="/whatsapp"
                target="_blank"
                rel="noopener noreferrer"
                className="press inline-flex items-center justify-center gap-2.5 min-h-12 px-6 rounded-2xl bg-wa text-wa-ink font-bold hover:bg-wa-hi shadow-lg shadow-wa/25"
              >
                <WhatsAppIcon />
                Escribirnos por WhatsApp
              </a>
              <Link
                href="/servicios"
                className="press inline-flex items-center justify-center gap-2 min-h-12 px-6 rounded-2xl font-semibold text-text dark:text-text-dark border border-border dark:border-border-dark hover:bg-surface-alt dark:hover:bg-surface-alt-dark"
              >
                Ver servicios <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-20 px-6 bg-surface-alt dark:bg-surface-alt-dark">
          <div className="max-w-5xl mx-auto grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-border dark:border-border-dark p-8 bg-surface dark:bg-surface-dark card-shadow">
              <h2 className="text-xl font-bold text-text dark:text-text-dark mb-4">Horario de atención</h2>
              <dl>
                {HORARIO.map((h) => (
                  <div key={h.dias} className={fila}>
                    <dt className="text-text-soft dark:text-text-dark-soft">{h.dias}</dt>
                    <dd className="font-semibold text-text dark:text-text-dark text-right">{h.horas}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="rounded-2xl border border-border dark:border-border-dark p-8 bg-surface dark:bg-surface-dark card-shadow">
              <h2 className="text-xl font-bold text-text dark:text-text-dark mb-4">Cómo contactarnos</h2>
              <dl>
                <div className={fila}>
                  <dt className="text-text-soft dark:text-text-dark-soft">WhatsApp</dt>
                  <dd className="font-semibold text-text dark:text-text-dark text-right">
                    <a href="/whatsapp" target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4">
                      {WHATSAPP_VISIBLE}
                    </a>
                  </dd>
                </div>
                <div className={fila}>
                  <dt className="text-text-soft dark:text-text-dark-soft">Correo</dt>
                  <dd className="font-semibold text-text dark:text-text-dark text-right">
                    <a href={`mailto:${CORREO}`} className="hover:underline underline-offset-4">{CORREO}</a>
                  </dd>
                </div>
                <div className={fila}>
                  <dt className="text-text-soft dark:text-text-dark-soft">Zona de atención</dt>
                  <dd className="font-semibold text-text dark:text-text-dark text-right">Lima y Callao</dd>
                </div>
                <div className={fila}>
                  <dt className="text-text-soft dark:text-text-dark-soft">Google</dt>
                  <dd className="font-semibold text-text dark:text-text-dark text-right">
                    <a href={GOOGLE_PROFILE} target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4">
                      Ver nuestro perfil y reseñas
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
