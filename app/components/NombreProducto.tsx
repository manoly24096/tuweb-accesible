import Image from "next/image";
import type { Product } from "../lib/products";

// Nombre del producto con su letra de marca (SVG claro y oscuro) si la tiene;
// si no, el nombre como texto. El texto queda para lectores de pantalla y Google.
export default function NombreProducto({
  product,
  className = "",
  priority = false,
  soloOscuro = false,
}: {
  product: Product;
  className?: string;
  priority?: boolean;
  // Para fondos siempre oscuros (pie de página, demos): usa solo la versión oscura.
  soloOscuro?: boolean;
}) {
  if (!product.logoNombre) return <>{product.name}</>;
  const { claro, oscuro, ancho, alto } = product.logoNombre;
  if (soloOscuro)
    return (
      <>
        <span className="sr-only">{product.name}</span>
        <Image src={oscuro} alt="" aria-hidden width={ancho} height={alto} unoptimized priority={priority} className={`inline-block w-auto ${className}`} />
      </>
    );
  return (
    <>
      <span className="sr-only">{product.name}</span>
      <Image src={claro} alt="" aria-hidden width={ancho} height={alto} unoptimized priority={priority} className={`inline-block w-auto dark:hidden ${className}`} />
      <Image src={oscuro} alt="" aria-hidden width={ancho} height={alto} unoptimized priority={priority} className={`hidden w-auto dark:inline-block ${className}`} />
    </>
  );
}
