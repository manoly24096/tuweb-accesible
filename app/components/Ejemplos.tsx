"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { getProductBySlug } from "../lib/products";
import TarjetaBotones from "./TarjetaBotones";

const easeOut = [0.16, 1, 0.3, 1] as const;

// Portadas en public/ejemplos/<slug>.jpg con el logo y la letra de cada programa (sin marcas de clientes).
const slugs = ["restaurantsmart", "tallersmart", "barberiasmart", "controlwash"];

export default function Ejemplos() {
  const items = slugs.map((s) => getProductBySlug(s)).filter((p) => p !== undefined);

  return (
    <section id="ejemplos" className="py-24 md:py-32 px-6 bg-surface dark:bg-surface-dark transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.22, ease: easeOut }}
          className="max-w-2xl mb-12"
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
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.22, delay: Math.min(i, 4) * 0.04, ease: easeOut }}
              className="group bg-surface-alt dark:bg-surface-alt-dark rounded-2xl border border-border dark:border-border-dark card-shadow overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[16/10] overflow-hidden border-b border-border dark:border-border-dark">
                <Image
                  src={`/ejemplos/${p.slug}.jpg`}
                  alt={`Logo de ${p.name}, ${p.tag.toLowerCase()}`}
                  fill
                  sizes="(min-width: 768px) 560px, 100vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div className="p-7 flex flex-col flex-1">
                <span className="text-sm font-semibold text-primary">{p.audience}</span>
                <h3 className="text-2xl font-bold text-text dark:text-text-dark mt-2 mb-5 tracking-tight flex items-center gap-3 min-w-0">
                  {p.logo && <Image src={p.logo} alt="" width={40} height={40} className="shrink-0 rounded-xl" />}
                  <span className="min-w-0 truncate">{p.name}</span>
                </h3>
                <TarjetaBotones product={p} />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
