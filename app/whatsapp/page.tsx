import type { Metadata } from "next";
import { WHATSAPP_DIRECT } from "../lib/whatsapp";
import Redirect from "./Redirect";

export const metadata: Metadata = {
  title: "Abriendo WhatsApp | Tu Web Accesible",
  robots: { index: false, follow: false },
  alternates: { canonical: "/whatsapp" },
};

export default function WhatsappPage() {
  return (
    <main className="flex flex-1 items-center justify-center px-6 py-24 text-center">
      <meta httpEquiv="refresh" content={`3;url=${WHATSAPP_DIRECT}`} />
      <Redirect to={WHATSAPP_DIRECT} />
      <div>
        <p className="eyebrow text-text-faint dark:text-text-dark-faint mb-3">Tu Web Accesible</p>
        <h1 className="display-sm text-text dark:text-text-dark mb-4">Te llevamos a WhatsApp…</h1>
        <p className="text-text-soft dark:text-text-dark-soft mb-8">
          Nuestro equipo le responderá en breve.
        </p>
        <a
          href={WHATSAPP_DIRECT}
          className="inline-flex rounded-full bg-primary px-6 py-3 font-semibold text-primary-ink hover:bg-primary-hi"
        >
          Abrir WhatsApp
        </a>
      </div>
    </main>
  );
}
