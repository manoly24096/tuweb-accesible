// Logo en SVG: el símbolo de los arcos toma el color del texto (cambia solo con el
// modo oscuro) y el punto y las marcas quedan en el azul de marca. Sin subtítulo:
// "Ingeniería digital · Perú" no se lee a este tamaño.
export function LogoMark({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg viewBox="40 40 432 432" className={className} aria-hidden="true">
      <path d="M207.5 439.7A190 190 0 1 1 414.3 361.1" fill="none" stroke="currentColor" strokeWidth="38" />
      <path d="M166.5 343.3A125 125 0 1 1 380.7 264.7" fill="none" stroke="currentColor" strokeWidth="38" />
      <path d="M236.1 445A190 190 0 0 1 213.3 441.1M410.7 366.3A190 190 0 0 1 396.1 384.4" fill="none" stroke="#2563eb" strokeWidth="26" />
      <circle cx="256" cy="252" r="34" fill="#2563eb" />
    </svg>
  );
}

export default function Logo({ className = "", inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 min-w-0 ${inverted ? "text-white" : "text-text dark:text-text-dark"} ${className}`}>
      <LogoMark className="w-8 h-8 shrink-0" />
      <span className="min-w-0 text-[1.0625rem] leading-tight tracking-tight">
        <span className="font-normal whitespace-nowrap">Tu Web</span>{" "}
        <span className={`font-bold whitespace-nowrap ${inverted ? "text-primary-hi" : "text-primary"}`}>Accesible</span>
      </span>
    </span>
  );
}
