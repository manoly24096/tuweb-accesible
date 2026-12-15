"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { getProductBySlug } from "../lib/products";
import TarjetaBotones from "./TarjetaBotones";

const easeOut = [0.16, 1, 0.3, 1] as const;

// Portadas en public/ejemplos/<slug>.jpg con el logo y la letra de cada programa (sin marcas de clientes).
const slugs = ["restaurantsmart", "tallersmart", "barberiasmart", "controlwash"];

// Trabajos hechos para clientes, con su permiso. Son negocios reales: aquí nunca se presentan como demo.
// Las apps de clientes van sin enlace para entrar (solo capturas y una descripción).
type TrabajoCliente = {
  nombre: string;
  tipo: "web" | "app";
  rubro: string;
  lugar?: string;
  texto: string;
  url?: string;
  captura?: { src: string; alt: string };
  producto: string;
};

const trabajosClientes: TrabajoCliente[] = [
  {
    nombre: "Adaris Joyería",
    tipo: "web",
    rubro: "Charms y pulseras · vende por TikTok",
    texto: "Su tienda virtual: catálogo por código, carrito y pago con Yape o Plin. Los pedidos que se hacen ahí son compras reales.",
    url: "https://adaris-joyeria.vercel.app/",
    producto: "/software/tienda-online",
  },
  {
    // NOMBRE POR CONFIRMAR con Manu (¿Taller HS Autogas o Taller Autogas H&M?).
    nombre: "Taller HS Autogas",
    tipo: "app",
    rubro: "Taller mecánico",
    lugar: "Canta Callao, Callao",
    texto: "El sistema que usa el taller todos los días, hecho a su medida. De este trabajo nació MecaSoft.",
    producto: "/software/tallersmart",
  },
  {
    nombre: "Buro Restaurant",
    tipo: "app",
    rubro: "Restaurante",
    // lugar: por confirmar con Manu.
    texto: "El sistema que usa el restaurante todos los días, hecho a su medida. De este trabajo nació RestaurantSmart.",
    producto: "/software/restaurantsmart",
  },
];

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

        {/* Trabajos para clientes: negocios reales, no demos. */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-text dark:text-text-dark tracking-tight">Hechos para clientes</h3>
          <p className="text-text-soft dark:text-text-dark-soft mt-3 max-w-2xl leading-relaxed">
            Webs y sistemas que hicimos para negocios reales y que hoy trabajan con ellos. No son demos: si quiere probar, use las demos de arriba.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {trabajosClientes.map((w) => (
              <article
                key={w.nombre}
                className="bg-surface-alt dark:bg-surface-alt-dark rounded-2xl border border-border dark:border-border-dark card-shadow overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[16/10] border-b border-border dark:border-border-dark bg-surface dark:bg-surface-dark">
                  {w.captura ? (
                    <Image src={w.captura.src} alt={w.captura.alt} fill sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw" className="object-cover object-top" />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-sm font-semibold text-text-faint dark:text-text-dark-faint">
                      Captura pendiente
                    </div>
                  )}
                </div>
                <div className="p-7 flex flex-col flex-1">
                  <span className="self-start text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {w.tipo === "web" ? "Web de cliente · tienda real" : "App de cliente · uso interno"}
                  </span>
                  <h4 className="text-2xl font-bold text-text dark:text-text-dark mt-5 mb-2 tracking-tight">{w.nombre}</h4>
                  <p className="text-sm font-semibold text-text-soft dark:text-text-dark-soft">
                    {w.rubro}
                    {w.lugar ? ` · ${w.lugar}` : ""}
                  </p>
                  <p className="text-text-soft dark:text-text-dark-soft leading-relaxed mt-3 mb-6">{w.texto}</p>
                  <div className="grid grid-cols-2 gap-3 mt-auto">
                    {w.url ? (
                      <a
                        href={w.url}
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        className="press inline-flex items-center justify-center gap-1.5 min-h-12 px-4 rounded-xl border border-border dark:border-border-dark text-text dark:text-text-dark font-semibold text-sm hover:bg-surface dark:hover:bg-surface-dark"
                      >
                        Visitar la tienda <span aria-hidden>↗</span>
                      </a>
                    ) : (
                      <span className="inline-flex items-center justify-center min-h-12 px-4 rounded-xl border border-dashed border-border dark:border-border-dark text-text-faint dark:text-text-dark-faint font-semibold text-sm text-center">
                        App privada del cliente
                      </span>
                    )}
                    <Link
                      href={w.producto}
                      className="press inline-flex items-center justify-center gap-1.5 min-h-12 px-4 rounded-xl bg-primary text-white dark:text-surface-dark font-semibold text-sm hover:opacity-90"
                    >
                      Quiero uno así <span aria-hidden>→</span>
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
