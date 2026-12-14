import type { Metadata } from "next";
import { whatsappDirect } from "../lib/whatsapp";
import Redirect from "./Redirect";
import WhatsAppIcon from "../components/WhatsAppIcon";

export const metadata: Metadata = {
  title: "Abriendo WhatsApp | Tu Web Accesible",
  robots: { index: false, follow: false },
  alternates: { canonical: "/whatsapp" },
};

export default async function WhatsappPage({
  searchParams,
}: {
  searchParams: Promise<{ tema?: string | string[] }>;
}) {
  const { tema } = await searchParams;
  const destino = whatsappDirect(typeof tema === "string" ? tema : undefined);
  return (
    <main className="flex flex-1 items-center justify-center px-6 py-24 text-center">
      <meta httpEquiv="refresh" content={`3;url=${destino}`} />
      <Redirect to={destino} />
      <div className="flex flex-col items-center">
        {/* Check que se dibuja: confirma al instante que el toque funcionó. */}
        <svg className="wa-check w-20 h-20 mb-6" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="11" className="fill-wa" />
          <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#0b1020" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <h1 className="display-sm text-text dark:text-text-dark mb-3">Abriendo WhatsApp…</h1>
        <p className="text-text-soft dark:text-text-dark-soft mb-8">
          Nuestro equipo le responderá en breve.
        </p>
        <a
          href={destino}
          className="press inline-flex items-center justify-center gap-2.5 min-h-12 px-6 rounded-2xl bg-wa text-wa-ink font-bold hover:bg-wa-hi"
        >
          <WhatsAppIcon />
          Abrir WhatsApp ahora
        </a>
        <p className="text-sm text-text-faint dark:text-text-dark-faint mt-4">Si no se abre solo, toque el botón.</p>
      </div>
    </main>
  );
}
