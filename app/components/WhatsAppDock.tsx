"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import WhatsAppIcon from "./WhatsAppIcon";

// Barra fija de WhatsApp, solo en celular. Aparece al pasar el primer pantallazo
// (donde ya está el botón del hero) y marca <html data-dock="on"> para que el botón
// del chat suba (ver globals.css). Mismo destino que el resto: /whatsapp.
export default function WhatsAppDock() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  // En /demos la barra de arriba ya trae su botón de WhatsApp.
  const hidden = pathname === "/whatsapp" || pathname.startsWith("/demos/");

  useEffect(() => {
    if (hidden) return;
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [hidden]);

  const visible = show && !hidden;

  useEffect(() => {
    document.documentElement.dataset.dock = visible ? "on" : "off";
  }, [visible]);

  if (hidden) return null;

  return (
    <div
      data-ubicacion="barra"
      className={`wa-dock md:hidden fixed inset-x-0 bottom-0 z-40 px-3 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-surface/95 dark:bg-surface-dark/95 backdrop-blur-md border-t border-border dark:border-border-dark ${
        visible ? "translate-y-0 visible" : "translate-y-full invisible"
      }`}
    >
      <a
        href="/whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        className="press flex items-center justify-center gap-2.5 min-h-12 w-full rounded-2xl bg-wa text-wa-ink font-bold hover:bg-wa-hi"
      >
        <WhatsAppIcon />
        Escribirnos por WhatsApp
      </a>
    </div>
  );
}
