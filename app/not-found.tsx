import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppIcon from "./components/WhatsAppIcon";

export const metadata: Metadata = {
  title: "Página no encontrada | Tu Web Accesible",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="pt-28 pb-24 md:pt-36 md:pb-32 px-6 bg-surface dark:bg-surface-dark">
        <div className="max-w-6xl mx-auto grid md:grid-cols-[auto_1fr] gap-10 items-center">
          {/* Lupa que busca y no encuentra: mismo trazo redondeado del logo. */}
          <svg viewBox="0 0 160 120" className="w-48 md:w-64 h-auto text-text dark:text-text-dark" aria-hidden="true">
            <path d="M20 108h120" className="stroke-border dark:stroke-border-dark" strokeWidth="3" strokeLinecap="round" />
            <circle cx="70" cy="52" r="32" fill="none" stroke="currentColor" strokeWidth="6" />
            <path d="M94 76l28 28" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
            <path d="M57 45q13-11 26 0" fill="none" stroke="#2563eb" strokeWidth="6" strokeLinecap="round" />
            <circle cx="70" cy="64" r="4.5" className="fill-wa" />
          </svg>
          <div>
            <h1 className="display-sm text-text dark:text-text-dark mb-4">No encontramos esta página</h1>
            <p className="text-lg text-text-soft dark:text-text-dark-soft leading-relaxed max-w-xl mb-8">
              Puede que el enlace haya cambiado. Vuelva al inicio o escríbanos y le ayudamos a encontrar lo que busca.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="/whatsapp"
                target="_blank"
                rel="noopener noreferrer"
                className="press inline-flex items-center justify-center gap-2.5 min-h-12 px-6 rounded-2xl bg-wa text-wa-ink font-bold hover:bg-wa-hi"
              >
                <WhatsAppIcon />
                Escribirnos por WhatsApp
              </a>
              <Link
                href="/"
                className="press inline-flex items-center justify-center min-h-12 px-6 rounded-2xl font-semibold text-text dark:text-text-dark border border-border dark:border-border-dark hover:bg-surface-alt dark:hover:bg-surface-alt-dark"
              >
                Volver al inicio
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
