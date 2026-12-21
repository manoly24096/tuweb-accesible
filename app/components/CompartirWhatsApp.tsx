import WhatsAppIcon from "./WhatsAppIcon";

// Enlace que abre WhatsApp con la dirección de la página ya escrita, para
// pasarla a otra persona. La vista previa sale con la imagen de esa página.
export default function CompartirWhatsApp({ texto, url, className = "" }: { texto: string; url: string; className?: string }) {
  const href = `https://wa.me/?text=${encodeURIComponent(`${texto} ${url}`)}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 min-h-11 text-sm font-semibold text-text-soft dark:text-text-dark-soft hover:text-text dark:hover:text-text-dark underline-offset-4 hover:underline rounded-lg ${className}`}
    >
      <WhatsAppIcon className="h-4 w-4" />
      Compartir por WhatsApp
    </a>
  );
}
