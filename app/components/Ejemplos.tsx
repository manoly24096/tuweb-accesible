"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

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
    // Su logo tal cual está en su web: el círculo con la A y "Adaris Joyería" con su misma letra.
    marca: { src: "/ejemplos/logo-adaris.webp", ancho: 468, alto: 176, clase: "h-12 w-auto", fondo: "bg-[#322f2e]", conNombre: false },
  },
];

// Sistemas internos hechos a medida para clientes. No se enlazan: son programas privados del negocio.
// Las capturas son del programa real, con los datos de sus clientes y sus montos ocultos.
const sistemasClientes = [
  {
    nombre: "Taller Autogas H&M",
    rubro: "Taller mecánico y de autogas · San Martín de Porres",
    texto: "El sistema que el taller usa todos los días: órdenes de trabajo, mecánicos, caja y saldos por cobrar. De este trabajo nació MecaSoft.",
    // Su logo, el mismo que aparece en su programa.
    marca: { src: "/ejemplos/logo-taller-autogas-hym.webp", ancho: 476, alto: 364, clase: "h-16 w-auto", fondo: "bg-white", conNombre: false },
    demo: "/demos/mecasoft",
    producto: "/software/tallersmart",
    capturas: [
      { src: "/ejemplos/taller-autogas-panel.webp", alt: "Panel del día en el sistema del Taller Autogas H&M", nombre: "Panel del día" },
      { src: "/ejemplos/taller-autogas-ordenes.webp", alt: "Órdenes de trabajo en el sistema del Taller Autogas H&M", nombre: "Órdenes" },
    ],
  },
  {
    nombre: "Buro Restaurante",
    rubro: "Restaurante · Cercado de Lima",
    texto: "El sistema que el restaurante usa todos los días: pedidos de salón, delivery, crédito a empresas, caja y platos más vendidos. De este trabajo nació RestaurantSmart.",
    // Su logo, al costado de su nombre.
    marca: { src: "/ejemplos/logo-buro.webp", ancho: 256, alto: 256, clase: "h-14 w-14", fondo: "", conNombre: true },
    demo: "/demos/restaurantsmart",
    producto: "/software/restaurantsmart",
    capturas: [
      { src: "/ejemplos/buro-panel.webp", alt: "Panel de operaciones en el sistema de Buro Restaurante", nombre: "Panel" },
      { src: "/ejemplos/buro-platos.webp", alt: "Platos vendidos de la semana en el sistema de Buro Restaurante", nombre: "Platos vendidos" },
    ],
  },
];

type Sistema = (typeof sistemasClientes)[number];
type MarcaCliente = { src: string; ancho: number; alto: number; clase: string; fondo: string; conNombre: boolean };

// El logo del cliente con su nombre. Si el logo ya trae el nombre, el texto queda solo para lectores de pantalla.
function Marca({ nombre, marca }: { nombre: string; marca: MarcaCliente }) {
  return (
    <div className="flex items-center gap-3 mt-5 mb-2">
      <span className={`inline-flex items-center rounded-xl ${marca.fondo ? `${marca.fondo} px-3 py-2` : ""}`}>
        <Image src={marca.src} alt={`Logo de ${nombre}`} width={marca.ancho} height={marca.alto} className={`${marca.clase} object-contain`} />
      </span>
      <h4 className={marca.conNombre ? "text-2xl font-bold text-text dark:text-text-dark tracking-tight" : "sr-only"}>{nombre}</h4>
    </div>
  );
}

function TarjetaSistema({ s }: { s: Sistema }) {
  const [actual, setActual] = useState(0);
  const captura = s.capturas[actual];
  return (
    <article className="bg-surface dark:bg-surface-dark rounded-2xl border border-border dark:border-border-dark card-shadow overflow-hidden flex flex-col">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border dark:border-border-dark bg-surface-alt dark:bg-surface-alt-dark">
        <Image
          key={captura.src}
          src={captura.src}
          alt={captura.alt}
          fill
          sizes="(min-width: 1024px) 370px, (min-width: 768px) 50vw, 100vw"
          className="object-cover object-top"
        />
      </div>
      <div className="flex gap-2 px-7 pt-5" role="group" aria-label={`Pantallas del sistema de ${s.nombre}`}>
        {s.capturas.map((c, i) => (
          <button
            key={c.src}
            type="button"
            onClick={() => setActual(i)}
            aria-pressed={actual === i}
            className={`press min-h-10 px-3 rounded-lg text-xs font-semibold border transition-colors ${
              actual === i
                ? "bg-primary/10 text-primary border-primary/30"
                : "text-text-soft dark:text-text-dark-soft border-border dark:border-border-dark hover:bg-surface-alt dark:hover:bg-surface-alt-dark"
            }`}
          >
            {c.nombre}
          </button>
        ))}
      </div>
      <div className="p-7 pt-5 flex flex-col flex-1">
        <span className="self-start text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
          Sistema de cliente · en uso diario
        </span>
        <Marca nombre={s.nombre} marca={s.marca} />
        <p className="text-sm font-semibold text-text-soft dark:text-text-dark-soft">{s.rubro}</p>
        <p className="text-text-soft dark:text-text-dark-soft leading-relaxed mt-3">{s.texto}</p>
        <p className="text-xs text-text-soft dark:text-text-dark-soft mt-3 mb-6">
          Capturas del programa real. Ocultamos los datos de sus clientes y sus montos.
        </p>
        <div className="grid grid-cols-2 gap-3 mt-auto">
          <Link
            href={s.demo}
            className="press inline-flex items-center justify-center gap-1.5 min-h-12 px-4 rounded-xl border border-border dark:border-border-dark text-text dark:text-text-dark font-semibold text-sm hover:bg-surface-alt dark:hover:bg-surface-alt-dark"
          >
            Ver la demo <span aria-hidden>→</span>
          </Link>
          <Link
            href={s.producto}
            className="press inline-flex items-center justify-center gap-1.5 min-h-12 px-4 rounded-xl bg-primary text-white dark:text-surface-dark font-semibold text-sm hover:opacity-90"
          >
            Quiero uno así <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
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
          <h2 className="display-sm text-text dark:text-text-dark mt-3">Webs y sistemas que creamos para clientes</h2>
          <p className="text-text-soft dark:text-text-dark-soft text-lg mt-5 leading-relaxed">
            Tiendas y sistemas que hicimos para negocios reales y que hoy los usan todos los días. No son demos: para probar un programa, use su página en vivo.
          </p>
        </motion.div>

        {/* Webs y sistemas creados para clientes: negocios reales, no demos. */}
        <div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                    sizes="(min-width: 1024px) 370px, (min-width: 768px) 50vw, 100vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </a>
                <div className="p-7 flex flex-col flex-1">
                <span className="self-start text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                  Web de cliente · tienda real
                </span>
                <Marca nombre={w.nombre} marca={w.marca} />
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
            {sistemasClientes.map((s) => (
              <TarjetaSistema key={s.nombre} s={s} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
