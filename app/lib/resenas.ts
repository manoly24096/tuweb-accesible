export const GOOGLE_PROFILE = "https://maps.app.goo.gl/fieSiEPkiWCWK9Wj9";

// Reseñas copiadas TEXTUALMENTE del Perfil de Empresa en Google (no editar el texto).
// Si la lista está vacía, la sección <Resenas /> no se muestra.
export type Resena = {
  autor: string; // nombre tal como aparece en Google
  negocio?: string;
  estrellas: 1 | 2 | 3 | 4 | 5;
  texto: string;
  fecha?: string; // ej. "octubre 2026"
};

// Revisadas en Google Maps el 2026-12-08. Brandon Raffo (5★) solo dejó calificación, sin texto.
// Malena (Adaris Joyería) añadida el 2026-12-15 desde la captura de Google Maps que envió Manu.
export const resenas: Resena[] = [
  {
    autor: "Malena",
    negocio: "Adaris Joyería",
    estrellas: 5,
    texto: "Lo máximo super fácil y dinámico Recomendado",
    fecha: "diciembre 2026",
  },
  {
    autor: "vanessa",
    estrellas: 5,
    texto:
      "ControlWash es fácil de usar, mis trabajadores lo aprendieron rápido. Además, tenemos soporte cuando lo necesitamos. Lo recomiendo",
    fecha: "diciembre 2026",
  },
  {
    autor: "Dina Bonilla",
    estrellas: 5,
    texto: "Se desarrolla bien y ayuda mucho a la gestión del restaurante",
    fecha: "noviembre 2026",
  },
  {
    autor: "Christian Martínez",
    estrellas: 4,
    texto: "Excelente herramienta y muy buen soporte !!",
    fecha: "noviembre 2026",
  },
  {
    autor: "Jans Mechan",
    estrellas: 5,
    texto: "Increible",
    fecha: "noviembre 2026",
  },
];
