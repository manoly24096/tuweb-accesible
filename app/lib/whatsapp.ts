// Enlace directo a WhatsApp con el mensaje estándar de consultoría.
export const WHATSAPP_DIRECT =
  "https://wa.me/51921773497?text=Hola%2C%20me%20gustar%C3%ADa%20agendar%20una%20consultor%C3%ADa%20t%C3%A9cnica%20con%20el%20equipo%20de%20tuweb-accesible.com";


// Mensajes por tema para /whatsapp?tema=... (solo los de esta lista; cualquier otro
// valor usa el mensaje estándar).
const MENSAJES: Record<string, string> = {
  ventas: "Hola, quiero ver el sistema de ventas para mi bodega",
  comandachat: "Hola, quiero ver ComandaChat para los pedidos por WhatsApp de mi restaurante",
  tarjetas: "Hola, quiero tarjetas de presentación NFC para mi negocio",
  tienda: "Hola, quiero una tienda virtual para vender por TikTok y redes",
};

export function whatsappDirect(tema?: string): string {
  const texto = tema ? MENSAJES[tema] : undefined;
  if (!texto) return WHATSAPP_DIRECT;
  return `https://wa.me/51921773497?text=${encodeURIComponent(texto)}`;
}
