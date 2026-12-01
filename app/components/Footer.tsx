"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const easeOut = [0.16, 1, 0.3, 1] as const;

const whatsappUrl =
  "/whatsapp";

export default function Footer() {
  return (
    <footer className="relative bg-text dark:bg-surface-alt-dark text-surface py-20 px-6 overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute bottom-[-14rem] left-1/2 -translate-x-1/2 w-[42rem] h-[42rem] rounded-full gradient-orb opacity-20" />

      <div className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4, ease: easeOut }}
          className="text-center mb-16"
        >
          <h2 className="display-sm mb-4">
            ¿Listo para empezar?
          </h2>
          <p className="text-surface/70 text-lg mb-8 max-w-md mx-auto">
            Una consultoría técnica de 30 minutos con nuestro equipo, sin compromiso.
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="press inline-flex items-center gap-3 bg-primary text-primary-ink font-semibold px-8 py-4 rounded-full hover:bg-primary-hi shadow-lg shadow-primary/30"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Agendar consultoría técnica
          </a>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-6 text-sm font-medium text-surface/80">
            {["Propuesta sin compromiso", "Web lista en 5 a 10 días hábiles", "El código queda a su nombre"].map((g) => (
              <li key={g} className="flex items-center gap-2">
                <svg aria-hidden className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {g}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-6 text-sm text-surface/60">
            <a href="mailto:manuelprado@tuweb-accesible.com" className="hover:text-surface transition-colors">
              manuelprado@tuweb-accesible.com
            </a>
            <a href="mailto:ventas@tuweb-accesible.com" className="hover:text-surface transition-colors">
              ventas@tuweb-accesible.com
            </a>
          </div>
        </motion.div>

        <div className="border-t border-surface/15 pt-10 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-surface/60">
          <Image src="/logo-dark.png" alt="Tu Web Accesible" width={700} height={170} className="h-9 w-auto" />
          <p>Agencia boutique de ingeniería digital · Perú · 2026</p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link href="/servicios" className="hover:text-surface transition-colors">Servicios</Link>
            <Link href="/#software" className="hover:text-surface transition-colors">Software</Link>
            <Link href="/#dominios" className="hover:text-surface transition-colors">Dominio</Link>
            <Link href="/nosotros" className="hover:text-surface transition-colors">Nosotros</Link>
            <Link href="/blog" className="hover:text-surface transition-colors">Blog</Link>
            <Link href="/#faq" className="hover:text-surface transition-colors">FAQ</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
