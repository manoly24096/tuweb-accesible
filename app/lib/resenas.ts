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

export const resenas: Resena[] = [];
