"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const easeOut = [0.16, 1, 0.3, 1] as const;

// Webs hechas para clientes, con su permiso. Son negocios reales: aquí nunca se presentan como demo.
const websClientes = [
  {
    nombre: "Adaris Joyería",
    rubro: "Charms y pulseras · vende por TikTok",
    texto: "Su tienda virtual: catálogo por código, carrito y pago con Yape o Plin. Los pedidos que se hacen ahí son compras reales.",
    url: "https://adaris-joyeria.vercel.app/",
    producto: "/software/tienda-online",
    portada: "/ejemplos/adaris-joyeria.webp",
  },
];

export default function Ejemplos() {
  return (
    <section id="ejemplos" className="py-24 md:py-32 px-6 bg-surface-alt dark:bg-surface-alt-dark transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.22, ease: easeOut }}
          className="max-w-2xl mb-12"
        >
          <span className="eyebrow text-primary">Trabajos reales</span>
          <h2 className="display-sm text-text dark:text-text-dark mt-3">Webs que creamos para clientes</h2>
          <p className="text-text-soft dark:text-text-dark-soft text-lg mt-5 leading-relaxed">
            Tiendas y páginas que hicimos para negocios reales y que hoy venden con ellas. No son demos: para probar un programa, use su página en vivo.
          </p>
        </motion.div>

        {/* Webs creadas para clientes: negocios reales, no demos. Los pedidos que se hacen ahí son de verdad. */}
        <div>
          <div className="grid md:grid-cols-2 gap-6">
            {websClientes.map((w) => (
              <article
                key={w.url}
                className="group bg-surface dark:bg-surface-dark rounded-2xl border border-border dark:border-border-dark card-shadow overflow-hidden flex flex-col"
              >
                {/* La portada de su web: al tocarla se abre la tienda real. */}
                <a
                  href={w.url}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  aria-label={`Abrir la tienda de ${w.nombre}`}
                  className="relative block aspect-[16/10] overflow-hidden border-b border-border dark:border-border-dark"
                >
                  <Image
                    src={w.portada}
                    alt={`Portada de la tienda virtual de ${w.nombre}`}
                    fill
                    sizes="(min-width: 768px) 560px, 100vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </a>
                <div className="p-7 flex flex-col flex-1">
                <span className="self-start text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                  Web de cliente · tienda real
                </span>
                <h4 className="text-2xl font-bold text-text dark:text-text-dark mt-5 mb-2 tracking-tight">{w.nombre}</h4>
                <p className="text-sm font-semibold text-text-soft dark:text-text-dark-soft">{w.rubro}</p>
                <p className="text-text-soft dark:text-text-dark-soft leading-relaxed mt-3 mb-6">{w.texto}</p>
                <div className="grid grid-cols-2 gap-3 mt-auto">
                  <a
                    href={w.url}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="press inline-flex items-center justify-center gap-1.5 min-h-12 px-4 rounded-xl border border-border dark:border-border-dark text-text dark:text-text-dark font-semibold text-sm hover:bg-surface-alt dark:hover:bg-surface-alt-dark"
                  >
                    Visitar la tienda <span aria-hidden>↗</span>
                  </a>
                  <Link
                    href={w.producto}
                    className="press inline-flex items-center justify-center gap-1.5 min-h-12 px-4 rounded-xl bg-primary text-white dark:text-surface-dark font-semibold text-sm hover:opacity-90"
                  >
                    Quiero una así <span aria-hidden>→</span>
                  </Link>
                </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
