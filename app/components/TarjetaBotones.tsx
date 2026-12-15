import Link from "next/link";
import type { Product } from "../lib/products";

// Los mismos dos botones, con el mismo texto y espacio, en todas las tarjetas de programas:
// "Ver ficha" (la página del programa) y "Ver en vivo" (su demo dentro de tuweb-accesible.com).
// Solo se enlazan demos propias (/demos/...), nunca la web de un cliente.
export default function TarjetaBotones({ product }: { product: Product }) {
  const demo = product.demoUrl?.startsWith("/demos/") ? product.demoUrl : undefined;
  return (
    <div className="grid grid-cols-2 gap-3 mt-auto">
      <Link
        href={`/software/${product.slug}`}
        className="press inline-flex items-center justify-center gap-1.5 min-h-12 px-4 rounded-xl bg-primary text-white dark:text-surface-dark font-semibold text-sm hover:opacity-90"
        aria-label={`Ver la ficha de ${product.name}`}
      >
        Ver ficha <span aria-hidden>→</span>
      </Link>
      {demo ? (
        <a
          href={demo}
          className="press inline-flex items-center justify-center gap-1.5 min-h-12 px-4 rounded-xl border border-border dark:border-border-dark text-text dark:text-text-dark font-semibold text-sm hover:bg-surface dark:hover:bg-surface-dark"
          aria-label={`Ver ${product.name} en vivo`}
        >
          Ver en vivo <span aria-hidden>↗</span>
        </a>
      ) : (
        <span className="inline-flex items-center justify-center min-h-12 px-4 rounded-xl border border-dashed border-border dark:border-border-dark text-text-faint dark:text-text-dark-faint font-semibold text-sm">
          Demo pronto
        </span>
      )}
    </div>
  );
}
