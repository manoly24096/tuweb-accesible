"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { getProductBySlug } from "../lib/products";

const easeOut = [0.16, 1, 0.3, 1] as const;

// Capturas en public/ejemplos/<slug>.jpg (copiadas de tuweb-video/public/shots).
const slugs = ["restaurantsmart", "tallersmart", "barberiasmart", "controlwash"];

export default function Ejemplos() {
  const items = slugs.map((s) => getProductBySlug(s)).filter((p) => p !== undefined);

  return (
    <section id="ejemplos" className="py-24 md:py-32 px-6 bg-surface dark:bg-surface-dark transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4, ease: easeOut }}
          className="max-w-2xl mb-16 text-center mx-auto"
        >
          <span className="eyebrow text-primary">Trabajos reales</span>
          <h2 className="display-sm text-text dark:text-text-dark mt-3">Vea lo que ya construimos</h2>
          <p className="text-text-soft dark:text-text-dark-soft text-lg mt-5 leading-relaxed">
            Sistemas funcionando en negocios peruanos. Ábralos, recórralos y pídanos uno así para el suyo.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {items.map((p, i) => (
            <motion.article
              key={p.slug}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, delay: Math.min(i, 4) * 0.05, ease: easeOut }}
              className="group bg-surface-alt dark:bg-surface-alt-dark rounded-3xl border border-border dark:border-border-dark card-shadow overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[16/10] overflow-hidden border-b border-border dark:border-border-dark">
                <Image
                  src={`/ejemplos/${p.slug}.jpg`}
                  alt={`Captura de ${p.name}, ${p.tag.toLowerCase()}`}
                  fill
                  sizes="(min-width: 768px) 560px, 100vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div className="p-7 flex flex-col flex-1">
                <span className="text-xs font-semibold text-primary uppercase tracking-wider">{p.audience}</span>
                <h3 className="text-2xl font-bold text-text dark:text-text-dark mt-2 mb-5 tracking-tight">{p.name}</h3>
                <div className="flex flex-wrap gap-3 mt-auto">
                  {p.demoUrl && (
                    <a
                      href={p.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="press inline-flex items-center gap-2 bg-primary text-primary-ink font-semibold px-5 py-2.5 rounded-full hover:bg-primary-hi text-sm"
                    >
                      Ver en vivo
                    </a>
                  )}
                  <Link
                    href={`/software/${p.slug}`}
                    className="press inline-flex items-center gap-2 text-text dark:text-text-dark font-medium px-5 py-2.5 rounded-full border border-border dark:border-border-dark hover:bg-surface dark:hover:bg-surface-dark text-sm"
                  >
                    Qué incluye →
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
