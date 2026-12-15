"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { GOOGLE_PROFILE } from "../lib/resenas";
import Logo from "./Logo";
import WhatsAppIcon from "./WhatsAppIcon";

const easeOut = [0.16, 1, 0.3, 1] as const;

const whatsappUrl =
  "/whatsapp";

const links = [
  { href: "/servicios", label: "Servicios" },
  { href: "/diseno-web-lima-callao", label: "Diseño web" },
  { href: "/sistemas-y-apps-para-negocios", label: "Sistemas y apps" },
  { href: "/sistema-de-ventas-lima-callao", label: "Sistema de ventas" },
  { href: "/tarjetas-nfc-lima-callao", label: "Tarjetas NFC" },
  { href: "/tienda-virtual-lima-callao", label: "Tienda virtual" },
  { href: "/#software", label: "Sistemas" },
  { href: "/software/comandachat", label: "ComandaChat" },
  { href: "/#dominios", label: "Su dirección web" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
  { href: "/blog", label: "Blog" },
  { href: "/#faq", label: "Preguntas" },
];

export default function Footer() {
  return (
    // pb extra en celular: deja sitio a la barra fija de WhatsApp (WhatsAppDock).
    <footer className="bg-navy text-white pt-20 pb-28 md:pb-16 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.22, ease: easeOut }}
          className="bg-navy-hi rounded-2xl p-6 sm:p-8 md:p-12 mb-14"
        >
          <h2 className="display-sm mb-4">¿Conversamos sobre su negocio?</h2>
          <p className="text-navy-ink text-lg mb-8 max-w-xl">
            Una conversación de 30 minutos con nuestro equipo, sin compromiso.
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="press flex sm:inline-flex items-center justify-center gap-3 min-h-14 px-5 sm:px-7 rounded-2xl bg-wa text-wa-ink text-base sm:text-lg font-bold text-center hover:bg-wa-hi"
          >
            <WhatsAppIcon />
            Escribirnos por WhatsApp
          </a>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 mt-6 text-sm font-medium text-navy-ink">
            {["Propuesta sin compromiso", "Web lista en 5 a 10 días hábiles", "El código queda a su nombre"].map((g) => (
              <li key={g} className="flex items-center gap-2">
                <svg aria-hidden className="w-4 h-4 text-wa" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                {g}
              </li>
            ))}
          </ul>
        </motion.div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 text-sm text-navy-ink">
          <div>
            <Logo inverted />
            <p className="mt-4 leading-relaxed">
              Tecnología real para negocios de verdad.
              <br />
              Lima, Perú
            </p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-3">Contacto</h3>
            <ul className="space-y-1">
              <li>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-white hover:underline underline-offset-4">
                  WhatsApp +51 921 773 497
                </a>
              </li>
              <li>
                <a href="mailto:ventas@tuweb-accesible.com" className="inline-flex min-h-11 items-center hover:text-white hover:underline underline-offset-4">
                  ventas@tuweb-accesible.com
                </a>
              </li>
            </ul>
          </div>
          <nav aria-label="Pie de página">
            <h3 className="text-white font-semibold mb-3">Páginas</h3>
            <ul className="grid grid-cols-2 gap-x-4">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-flex min-h-11 items-center hover:text-white hover:underline underline-offset-4">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h3 className="text-white font-semibold mb-3">Síganos</h3>
            <ul className="space-y-1">
              <li>
                <a href={GOOGLE_PROFILE} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-white hover:underline underline-offset-4">
                  Google · 4,8 ★
                </a>
              </li>
              <li>
                <a href="https://www.facebook.com/tuwebaccesible.pe" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-white hover:underline underline-offset-4">
                  Facebook
                </a>
              </li>
              <li>
                <a href="https://www.tiktok.com/@tuwebaccesible" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-white hover:underline underline-offset-4">
                  TikTok
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="border-t border-white/15 mt-12 pt-8 text-sm text-navy-ink">© 2026 Tu Web Accesible</p>
      </div>
    </footer>
  );
}
