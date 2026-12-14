"use client";
import { useEffect } from "react";
import { track } from "@vercel/analytics";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

// Mide qué botón de WhatsApp se toca, sin tocar cada botón: escucha los clics en
// cualquier enlace a /whatsapp. La ubicación sale de data-ubicacion si el enlace lo
// trae, o si no del id de la sección (#software, #dominios…), del <nav> o del <footer>.
// Envía el evento a Vercel Analytics (eventos personalizados: plan Pro) y a GA4.
export default function WhatsAppTracker() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const link = (e.target as Element | null)?.closest?.('a[href="/whatsapp"], a[href^="/whatsapp?"]');
      if (!link) return;
      const ubicacion =
        (link as HTMLElement).dataset.ubicacion ||
        link.closest("[data-ubicacion]")?.getAttribute("data-ubicacion") ||
        link.closest("section[id]")?.id ||
        (link.closest("footer") ? "pie" : link.closest("nav") ? "menu" : "otro");
      const pagina = window.location.pathname;
      track("WhatsApp", { ubicacion, pagina });
      window.gtag?.("event", "whatsapp_click", { ubicacion, pagina });
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
