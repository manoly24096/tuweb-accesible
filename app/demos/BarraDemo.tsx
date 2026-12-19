import Link from "next/link";
import { LogoMark } from "../components/Logo";
import WhatsAppIcon from "../components/WhatsAppIcon";

// Barra fina que va arriba de cada demo: deja claro que la demo es nuestra y
// lleva a WhatsApp con el nombre del programa ya escrito en el mensaje.
// "Volver" regresa a la lista de programas, igual en todas las demos.
export default function BarraDemo({ producto }: { producto: string }) {
  const mensaje = `Hola, vi la demo de ${producto} y quiero más información.`;
  return (
    <div className="bg-[#0f172a] text-white">
      <div className="mx-auto flex min-h-11 max-w-6xl items-center justify-between gap-3 px-4 py-1.5">
        <div className="flex min-w-0 items-center gap-3">
        <Link
          href="/programas"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/25 px-3 py-1.5 text-sm font-semibold text-white hover:bg-white/10"
        >
          <span aria-hidden>←</span> Volver
        </Link>
        <Link href="/" className="inline-flex min-w-0 items-center gap-2 text-sm text-white/90 hover:text-white">
          <span className="text-white">
            <LogoMark className="h-6 w-6 shrink-0" />
          </span>
          <span className="truncate">
            <span className="hidden sm:inline">Demo de </span><strong className="font-semibold">Tu Web Accesible</strong>
          </span>
        </Link>
        </div>
        <a
          href={`https://wa.me/51921773497?text=${encodeURIComponent(mensaje)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#25D366] px-3.5 py-1.5 text-sm font-semibold text-[#0b2e1a] hover:brightness-95"
        >
          <WhatsAppIcon className="h-4 w-4" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
