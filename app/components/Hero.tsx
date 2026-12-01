// Sin animación de entrada: el contenido del inicio se pinta con el HTML, sin esperar
// al JavaScript (antes arrancaba con opacity 0 y PageSpeed medía 3.7 s de Speed Index).
import Link from "next/link";
import { GOOGLE_PROFILE } from "../lib/resenas";

const whatsappUrl =
  "/whatsapp";

// Beneficios en lenguaje del cliente, no nombres de tecnologías.
const badges = ["Rápida en cualquier celular", "Botón directo a WhatsApp", "El código queda a su nombre"];

export default function Hero() {
  return (
    <section className="relative pt-40 pb-28 md:pt-48 md:pb-36 px-6 bg-surface dark:bg-surface-dark transition-colors duration-300 overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute top-[-14rem] left-1/2 -translate-x-1/2 w-[46rem] h-[46rem] rounded-full gradient-orb" />

      <div className="max-w-4xl mx-auto relative text-center">
        <div
          className="inline-flex items-center gap-2 bg-surface-alt dark:bg-surface-alt-dark border border-border dark:border-border-dark rounded-full pl-2 pr-4 py-1.5 mb-8"
        >
          <span className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-ink" />
          </span>
          <span className="text-sm font-medium text-text-soft dark:text-text-dark-soft">Agencia boutique · Perú</span>
        </div>

        <h1
          className="display text-text dark:text-text-dark"
        >
          <span className="sr-only">Desarrollo web y software a medida en Perú — </span>
          Tecnología real para{" "}
          <span className="text-primary">negocios de verdad</span>
        </h1>

        <p
          className="text-lg md:text-xl text-text-soft dark:text-text-dark-soft max-w-2xl mx-auto mt-7 leading-relaxed"
        >
          Nuestro equipo construye webs, apps y software que potencian sus ventas,
          sobre infraestructura de nivel enterprise. Usted es el dueño total de su activo digital.
        </p>

        <div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-10"
        >
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="press group inline-flex items-center gap-3 bg-primary text-primary-ink font-semibold px-7 py-4 rounded-full hover:bg-primary-hi shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Agendar consultoría técnica
          </a>
          <Link
            href="/#expertise"
            className="press inline-flex items-center gap-2 text-text dark:text-text-dark font-medium px-7 py-4 rounded-full border border-border dark:border-border-dark hover:bg-surface-alt dark:hover:bg-surface-alt-dark"
          >
            Ver servicios
          </Link>
        </div>

        <a
          href={GOOGLE_PROFILE}
          target="_blank"
          rel="noopener noreferrer"
          className="press inline-flex items-center gap-2 mt-10 text-sm font-medium text-text-soft dark:text-text-dark-soft hover:text-text dark:hover:text-text-dark"
        >
          <span aria-hidden className="text-amber-500">★</span>
          <span>
            <span className="font-semibold text-text dark:text-text-dark">4,8</span> en Google · Ver opiniones
          </span>
        </a>

        <ul
          className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 mt-8 text-sm font-medium text-text-faint dark:text-text-dark-faint"
        >
          {badges.map((b) => (
            <li key={b} className="flex items-center gap-2">
              <svg aria-hidden className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              {b}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
