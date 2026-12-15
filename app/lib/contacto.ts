// Datos de contacto y horario de atención, en un solo lugar: los usan la página
// /contacto y los datos estructurados del negocio (StructuredData).
// Horario confirmado por Manu el 15 dic 2026. Si cambia, cambiarlo aquí y en el Perfil de Google.
export const WHATSAPP_VISIBLE = "+51 921 773 497";
export const CORREO = "ventas@tuweb-accesible.com";

export const HORARIO: { dias: string; horas: string; abre?: string; cierra?: string; schemaDias: string[] }[] = [
  {
    dias: "Lunes a viernes",
    horas: "8:00 a. m. a 6:00 p. m.",
    abre: "08:00",
    cierra: "18:00",
    schemaDias: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  },
  { dias: "Sábado", horas: "8:00 a. m. a 1:00 p. m.", abre: "08:00", cierra: "13:00", schemaDias: ["Saturday"] },
  { dias: "Domingo", horas: "Cerrado", schemaDias: [] },
];

export const HORARIO_SCHEMA = HORARIO.filter((h) => h.abre && h.cierra).map((h) => ({
  "@type": "OpeningHoursSpecification",
  dayOfWeek: h.schemaDias,
  opens: h.abre,
  closes: h.cierra,
}));
