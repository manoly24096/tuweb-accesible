"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { products } from "../lib/products";
import CtaWhatsApp from "./CtaWhatsApp";
import NombreProducto from "./NombreProducto";
import TarjetaBotones from "./TarjetaBotones";

const easeOut = [0.16, 1, 0.3, 1] as const;

// En el inicio solo van los programas destacados (pedido de Manu, 19 dic 2026, tras el
// diagnóstico SEO): los que ya usan clientes reales y la facturación, que sirve a cualquier rubro.
// La lista completa vive en /programas.
export const DESTACADOS = ["restaurantsmart", "tallersmart", "controlwash", "facturacionsmart"];

export default function Software({ soloDestacados = false, conEncabezado = true }: { soloDestacados?: boolean; conEncabezado?: boolean }) {
  const lista = soloDestacados
    ? DESTACADOS.map((s) => products.find((p) => p.slug === s)!).filter(Boolean)
    : products;
  return (
    <section id="software" className="py-24 md:py-32 px-6 bg-surface dark:bg-surface-dark transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        {conEncabezado && (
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
        )}

        <div className={`grid md:grid-cols-2 gap-5 ${soloDestacados ? "" : "lg:grid-cols-3"}`}>
          {lista.map((product, i) => (
            <motion.div
              key={product.slug}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.22, delay: Math.min(i, 4) * 0.04, ease: easeOut }}
              className="bg-surface-alt dark:bg-surface-alt-dark min-w-0 rounded-2xl p-7 border border-border dark:border-border-dark card-shadow flex flex-col"
            >
              <span className="self-start min-w-0 inline-block text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full mb-5">
                {product.tag}
              </span>
              <h3 className="flex items-center gap-3 text-2xl font-bold text-text dark:text-text-dark mb-3 tracking-tight min-w-0">
                {product.logo && (
                  <Image src={product.logo} alt={`Logo de ${product.name}`} width={40} height={40} className="shrink-0 rounded-[10px]" />
                )}
                <Link href={`/software/${product.slug}`} className="min-w-0 hover:opacity-80">
                  <NombreProducto product={product} className="h-7 max-w-full object-contain object-left" />
                </Link>
              </h3>
              <p className="text-text-soft dark:text-text-dark-soft leading-relaxed mb-6">{product.description}</p>
              <TarjetaBotones product={product} />
            </motion.div>
          ))}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          {soloDestacados && (
            <Link
              href="/programas"
              className="press inline-flex items-center justify-center min-h-14 px-7 rounded-2xl border border-border dark:border-border-dark text-text dark:text-text-dark text-lg font-bold hover:border-primary hover:text-primary"
            >
              Ver los {products.length} programas
            </Link>
          )}
          <CtaWhatsApp label="Pedir una demo por WhatsApp" />
        </div>
      </div>
    </section>
  );
}
