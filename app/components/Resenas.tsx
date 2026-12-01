"use client";
import { motion } from "framer-motion";
import { GOOGLE_PROFILE, resenas } from "../lib/resenas";

const easeOut = [0.16, 1, 0.3, 1] as const;

export default function Resenas() {
  if (resenas.length === 0) return null;

  return (
    <section id="resenas" className="py-24 md:py-32 px-6 bg-surface dark:bg-surface-dark transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4, ease: easeOut }}
          className="max-w-2xl mb-16 text-center mx-auto"
        >
          <span className="eyebrow text-primary">Reseñas en Google</span>
          <h2 className="display-sm text-text dark:text-text-dark mt-3">Lo que dicen nuestros clientes</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {resenas.slice(0, 3).map((r, i) => (
            <motion.figure
              key={r.autor + i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, delay: Math.min(i, 4) * 0.05, ease: easeOut }}
              className="bg-surface-alt dark:bg-surface-alt-dark rounded-3xl p-8 border border-border dark:border-border-dark card-shadow flex flex-col"
            >
              <div className="text-amber-500 mb-4" aria-label={`${r.estrellas} de 5 estrellas`}>
                {"★".repeat(r.estrellas)}
                <span className="text-text-faint dark:text-text-dark-faint">{"★".repeat(5 - r.estrellas)}</span>
              </div>
              <blockquote className="text-text-soft dark:text-text-dark-soft leading-relaxed flex-1">
                &ldquo;{r.texto}&rdquo;
              </blockquote>
              <figcaption className="mt-6 text-sm">
                <span className="font-semibold text-text dark:text-text-dark">{r.autor}</span>
                {r.negocio && <span className="text-text-faint dark:text-text-dark-faint"> · {r.negocio}</span>}
                {r.fecha && <span className="block text-text-faint dark:text-text-dark-faint mt-0.5">{r.fecha}</span>}
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href={GOOGLE_PROFILE}
            target="_blank"
            rel="noopener noreferrer"
            className="press inline-flex items-center gap-2 text-sm font-semibold text-primary"
          >
            Ver todas las reseñas en Google →
          </a>
        </div>
      </div>
    </section>
  );
}
