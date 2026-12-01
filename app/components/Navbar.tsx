"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => setMounted(true), []);

  const whatsappUrl =
    "/whatsapp";

  const links = [
    { href: "/servicios", label: "Servicios" },
    { href: "/#software", label: "Software" },
    { href: "/#dominios", label: "Dominio" },
    { href: "/#metodologia", label: "Método" },
    { href: "/blog", label: "Blog" },
    { href: "/#faq", label: "FAQ" },
  ];

  return (
    <nav className="fixed top-4 left-4 right-4 z-50">
      <div className="glass max-w-6xl mx-auto bg-surface/90 dark:bg-surface-dark/85 backdrop-blur-xl border border-border dark:border-border-dark rounded-full card-shadow px-5 h-16 flex items-center justify-between">
        <Link href="/" aria-label="Inicio — tuweb-accesible.com" className="hover:opacity-70 transition-opacity pl-1">
          <Image src="/logo-light.png" alt="Tu Web Accesible" width={700} height={170} priority className="block dark:hidden h-8 w-auto" />
          <Image src="/logo-dark.png" alt="Tu Web Accesible" width={700} height={170} priority className="hidden dark:block h-8 w-auto" />
        </Link>

        <div className="hidden md:flex items-center gap-1 text-sm font-medium text-text-soft dark:text-text-dark-soft">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-4 py-2 rounded-full hover:bg-surface-alt dark:hover:bg-surface-alt-dark hover:text-text dark:hover:text-text-dark transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {!mounted && <span aria-hidden className="w-9 h-9" />}
          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="press w-9 h-9 rounded-full flex items-center justify-center text-text-soft dark:text-text-dark-soft hover:bg-surface-alt dark:hover:bg-surface-alt-dark"
              aria-label="Cambiar tema"
            >
              {theme === "dark" ? (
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
            className="press hidden md:inline-block bg-primary text-primary-ink text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-primary-hi shadow-lg shadow-primary/25"
          >
            Consultoría técnica
          </a>

          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="press md:hidden w-9 h-9 rounded-full flex items-center justify-center text-text-soft dark:text-text-dark-soft hover:bg-surface-alt dark:hover:bg-surface-alt-dark"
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
            className="glass md:hidden max-w-6xl mx-auto mt-2 bg-surface/95 dark:bg-surface-dark/95 backdrop-blur-xl border border-border dark:border-border-dark rounded-3xl card-shadow p-3 flex flex-col gap-1 text-sm font-medium text-text-soft dark:text-text-dark-soft"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="px-4 py-3 rounded-2xl hover:bg-surface-alt dark:hover:bg-surface-alt-dark hover:text-text dark:hover:text-text-dark transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="press md:hidden mt-1 text-center bg-primary text-primary-ink font-semibold px-5 py-3 rounded-2xl hover:bg-primary-hi"
            >
              Consultoría técnica
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
