"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { products } from "../lib/products";
import CtaWhatsApp from "./CtaWhatsApp";
import NombreProducto from "./NombreProducto";

const easeOut = [0.16, 1, 0.3, 1] as const;

export default function Software() {
  return (
    <section id="software" className="py-24 md:py-32 px-6 bg-surface dark:bg-surface-dark transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.22, ease: easeOut }}
          className="max-w-2xl mb-12"
        >
          <span className="eyebrow text-primary">Sistemas propios</span>
          <h2 className="display-sm text-text dark:text-text-dark mt-3">
            Un sistema listo para su rubro
          </h2>
          <p className="text-text-soft dark:text-text-dark-soft text-lg mt-5 leading-relaxed">
            Cada sistema nació resolviendo la operación diaria de un negocio real, y hoy está disponible como producto para cualquier negocio de su rubro.
            {" "}Si busca un{" "}
            <Link href="/blog/sistema-para-restaurantes-en-peru" className="text-primary font-semibold hover:underline">sistema de pedidos en línea para su restaurante</Link>
            {" "}o un{" "}
            <Link href="/blog/agentes-ia-whatsapp" className="text-primary font-semibold hover:underline">agente de IA para WhatsApp</Link>, empiece por nuestras guías.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.map((product, i) => (
            <motion.div
              key={product.slug}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.22, delay: Math.min(i, 4) * 0.04, ease: easeOut }}
              className={`group relative bg-surface-alt dark:bg-surface-alt-dark min-w-0 rounded-2xl p-6 sm:p-7 border ${i === 0 || i === 6 ? "lg:col-span-2" : ""} border-border dark:border-border-dark card-shadow flex flex-col hover:border-primary/40 has-[a:active]:scale-[0.99] [transition-property:border-color,transform] duration-150`}
            >
              <div className="flex items-start justify-between gap-3 mb-5">
                <span className="min-w-0 inline-block text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                  {product.tag}
                </span>
                {(product.playStoreUrl ?? product.demoUrl) && (
                <a
                  href={product.playStoreUrl ?? product.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="press relative z-10 -m-3 w-11 h-11 flex items-center justify-center rounded-xl text-text-faint dark:text-text-dark-faint hover:text-primary"
                  aria-label={product.playStoreUrl ? `Descargar ${product.name} en Google Play (se abre en otra pestaña)` : `Ver la demo de ${product.name} (se abre en otra pestaña)`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
                )}
              </div>
              <h3 className="flex items-center gap-3 text-2xl font-bold text-text dark:text-text-dark mb-3 tracking-tight [overflow-wrap:anywhere] group-hover:text-primary transition-colors">
                {product.logo && (
                  <Image src={product.logo} alt="" width={40} height={40} className="shrink-0 rounded-[10px]" />
                )}
                {/* El enlace cubre toda la tarjeta (after:inset-0); el de la demo queda encima con z-10. */}
                <Link href={`/software/${product.slug}`} className="min-w-0 after:absolute after:inset-0 after:rounded-2xl">
                  <NombreProducto product={product} className="h-7 max-w-full object-contain object-left" />
                </Link>
              </h3>
              <p className="text-text-soft dark:text-text-dark-soft leading-relaxed mb-6 max-w-[62ch]">{product.description}</p>
              <div className="flex flex-wrap gap-2 mt-auto">
                {product.features.slice(0, 3).map((f) => (
                  <span
                    key={f.name}
                    className="text-xs font-medium text-text-soft dark:text-text-dark-soft bg-surface dark:bg-surface-dark px-3 py-1.5 rounded-full border border-border dark:border-border-dark"
                  >
                    {f.name}
                  </span>
                ))}
              </div>
              <span aria-hidden className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary mt-5">
                Ver más
                <span className="transition-transform duration-150 group-hover:translate-x-0.5">→</span>
              </span>
            </motion.div>
          ))}
        </div>

        <div className="mt-10">
          <CtaWhatsApp label="Pedir una demo por WhatsApp" />
        </div>
      </div>
    </section>
  );
}
