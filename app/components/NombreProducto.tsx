import Image from "next/image";
import type { Product } from "../lib/products";

// Nombre del producto con su letra de marca (SVG claro y oscuro) si la tiene;
// si no, el nombre como texto. El texto queda para lectores de pantalla y Google.
export default function NombreProducto({
  product,
  className = "",
  priority = false,
}: {
  product: Product;
  className?: string;
  priority?: boolean;
}) {
  if (!product.logoNombre) return <>{product.name}</>;
  const { claro, oscuro, ancho, alto } = product.logoNombre;
  return (
    <>
      <span className="sr-only">{product.name}</span>
      <Image src={claro} alt="" aria-hidden width={ancho} height={alto} unoptimized priority={priority} className={`inline-block w-auto dark:hidden ${className}`} />
      <Image src={oscuro} alt="" aria-hidden width={ancho} height={alto} unoptimized priority={priority} className={`hidden w-auto dark:inline-block ${className}`} />
    </>
  );
}
