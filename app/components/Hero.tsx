// Sin animación de entrada: el contenido del inicio se pinta con el HTML, sin esperar
// al JavaScript (antes arrancaba con opacity 0 y PageSpeed medía 3.7 s de Speed Index).
import Image from "next/image";
import Link from "next/link";
import { GOOGLE_PROFILE } from "../lib/resenas";
import WhatsAppIcon from "./WhatsAppIcon";
import CompartirWhatsApp from "./CompartirWhatsApp";

const whatsappUrl =
  "/whatsapp";

// Beneficios en lenguaje del cliente, no nombres de tecnologías.
const badges = ["Rápida en cualquier celular", "Botón directo a WhatsApp", "El código queda a su nombre"];

export default function Hero() {
  return (
    <section data-ubicacion="hero" className="pt-28 pb-16 md:pt-36 md:pb-24 px-6 bg-surface dark:bg-surface-dark transition-colors duration-300">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center">
        <div>
          <h1 className="display text-text dark:text-text-dark max-w-[16ch]">
            Software y webs para negocios en Lima y Callao
          </h1>

          <p className="text-lg md:text-xl text-text-soft dark:text-text-dark-soft max-w-xl mt-6 leading-relaxed">
            Sistemas listos para su rubro y páginas web que venden. Cuéntenos qué necesita y le proponemos una solución a su medida. Al final, la web,
            el sistema y el código quedan a su nombre.
          </p>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="press mt-8 flex sm:inline-flex items-center justify-center gap-3 min-h-14 px-7 rounded-2xl bg-wa text-wa-ink text-lg font-bold hover:bg-wa-hi shadow-lg shadow-wa/25"
          >
            <WhatsAppIcon />
            Escribirnos por WhatsApp
          </a>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 mt-5">
            <a
              href={GOOGLE_PROFILE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-11 text-sm font-medium text-text-soft dark:text-text-dark-soft hover:text-text dark:hover:text-text-dark rounded-lg"
            >
              <span aria-hidden className="text-amber-500 tracking-wider">★★★★★</span>
              <span>
                <span className="font-semibold text-text dark:text-text-dark">4,8</span> en Google · Ver opiniones
              </span>
            </a>
            <Link
              href="/#software"
              className="inline-flex items-center gap-1.5 min-h-11 text-sm font-semibold text-primary underline-offset-4 hover:underline rounded-lg"
            >
              Ver sistemas para su rubro
              <svg aria-hidden className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
            <CompartirWhatsApp texto="Software y webs para negocios en Lima y Callao:" url="https://www.tuweb-accesible.com" />
          </div>

          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-6 text-sm font-medium text-text-faint dark:text-text-dark-faint">
            {badges.map((b) => (
              <li key={b} className="flex items-center gap-2">
                <svg aria-hidden className="w-4 h-4 text-green-700 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                {b}
              </li>
            ))}
          </ul>
        </div>

        {/* Captura real de un sistema, solo en computadora: en celular el botón va primero
            y la imagen no se descarga (lazy + oculta). */}
        <div className="hidden lg:block rounded-[2rem] bg-navy p-6">
          <div className="rounded-2xl overflow-hidden shadow-2xl shadow-black/40 bg-[#0d0f14]">
            <div aria-hidden className="flex gap-1.5 px-4 py-3 bg-[#1a1f2b]">
              <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
            </div>
            <div className="relative aspect-[4/3.4]">
              <Image
                src="/ejemplos/restaurantsmart.jpg"
                alt="Página de RestaurantSmart, nuestro sistema para restaurantes"
                fill
                sizes="(min-width: 1024px) 480px, 1px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
