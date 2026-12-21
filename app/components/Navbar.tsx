"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import Link from "next/link";
import Logo from "./Logo";
import WhatsAppIcon from "./WhatsAppIcon";
import { serviciosMenu } from "../lib/servicios-menu";

export default function Navbar() {
  // resolvedTheme: con el tema "system" theme vale "system", no "dark"/"light".
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => setMounted(true), []);

  const whatsappUrl =
    "/whatsapp";

  const links = [
    // Cinco entradas fijas: cada programa está dentro de "Programas", ninguno suelto.
    { href: "/servicios", label: "Servicios" },
    { href: "/programas", label: "Programas" },
    { href: "/#ejemplos", label: "Trabajos reales" },
    { href: "/blog", label: "Blog" },
    { href: "/contacto", label: "Contacto" },
  ];

  return (
    <nav className="fixed top-0 inset-x-0 z-50 glass bg-surface/90 dark:bg-surface-dark/90 backdrop-blur-xl border-b border-border dark:border-border-dark">
      <div className="max-w-6xl mx-auto px-4 md:px-6 min-h-16 py-2 flex items-center justify-between gap-4">
        <Link href="/" aria-label="Tu Web Accesible, ir al inicio" className="min-w-0 flex hover:opacity-80 transition-opacity rounded-lg">
          <Logo />
        </Link>

        <div className="hidden lg:flex items-center gap-1 text-sm font-medium text-text-soft dark:text-text-dark-soft">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-3 py-2 rounded-xl hover:bg-surface-alt dark:hover:bg-surface-alt-dark hover:text-text dark:hover:text-text-dark transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {!mounted && <span aria-hidden className="w-12 h-12" />}
          {mounted && (
            <button
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className="press w-12 h-12 rounded-xl flex items-center justify-center text-text-soft dark:text-text-dark-soft hover:bg-surface-alt dark:hover:bg-surface-alt-dark"
              aria-label={isDark ? "Activar modo claro" : "Activar modo oscuro"}
            >
              {isDark ? (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M18.364 17.657l-.707-.707M6.343 6.343l-.707-.707M12 5a7 7 0 100 14A7 7 0 0012 5z" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>
          )}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="press hidden lg:inline-flex items-center gap-2 bg-wa text-wa-ink text-sm font-bold px-4 min-h-11 rounded-xl hover:bg-wa-hi"
          >
            <WhatsAppIcon className="w-4 h-4" />
            Escribirnos
          </a>

          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="press lg:hidden w-12 h-12 rounded-xl flex items-center justify-center text-text-soft dark:text-text-dark-soft hover:bg-surface-alt dark:hover:bg-surface-alt-dark"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.15, ease: [0.16, 1, 0.3, 1] } }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden max-w-6xl mx-auto px-4 pb-4 pt-1 flex flex-col gap-1 max-h-[calc(100dvh-4rem)] overflow-y-auto text-sm font-medium text-text-soft dark:text-text-dark-soft"
          >
            {links.map((link) => (
              <div key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="px-4 min-h-12 flex items-center rounded-xl text-base hover:bg-surface-alt dark:hover:bg-surface-alt-dark hover:text-text dark:hover:text-text-dark transition-colors"
                >
                  {link.label}
                </Link>
                {/* En el celular, Servicios muestra debajo los mismos servicios que el pie de página. */}
                {link.href === "/servicios" && (
                  <ul className="ml-4 mb-1 border-l border-border dark:border-border-dark">
                    {serviciosMenu
                      .filter((s) => s.href !== "/servicios")
                      .map((s) => (
                        <li key={s.href}>
                          <Link
                            href={s.href}
                            onClick={() => setMenuOpen(false)}
                            className="pl-4 pr-4 min-h-11 flex items-center rounded-r-xl text-[15px] hover:bg-surface-alt dark:hover:bg-surface-alt-dark hover:text-text dark:hover:text-text-dark transition-colors"
                          >
                            {s.label}
                          </Link>
                        </li>
                      ))}
                  </ul>
                )}
              </div>
            ))}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="press mt-2 flex items-center justify-center gap-2.5 min-h-12 bg-wa text-wa-ink text-base font-bold px-5 rounded-2xl hover:bg-wa-hi"
            >
              <WhatsAppIcon />
              Escribirnos por WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
