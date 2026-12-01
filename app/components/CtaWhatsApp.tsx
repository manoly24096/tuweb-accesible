import WhatsAppIcon from "./WhatsAppIcon";

// Botón de WhatsApp reutilizable. Pasa por /whatsapp para que GA4 / Ads registren el clic.
export default function CtaWhatsApp({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  const styles = "bg-wa text-wa-ink hover:bg-wa-hi shadow-lg shadow-wa/25";

  return (
    <a
      href="/whatsapp"
      target="_blank"
      rel="noopener noreferrer"
      className={`press inline-flex items-center justify-center gap-2.5 font-bold px-6 min-h-12 rounded-2xl ${styles} ${className}`}
    >
      <WhatsAppIcon />
      {label}
    </a>
  );
}
