import type { Mockup as MockupData, Tono } from "../lib/fichas";

// Pantalla de ejemplo de cada ficha, dibujada en HTML (sin capturas): un tablero en ventana,
// un celular o un chat de WhatsApp. Toma el color de marca de las variables --acento / --acento-osc
// que pone la página. Es decorativa: el lector de pantalla recibe una sola descripción.

const TONOS: Record<Tono, string> = {
  ok: "bg-green-100 text-green-800 dark:bg-green-400/15 dark:text-green-300",
  proceso:
    "text-(--acento) dark:text-(--acento-osc) bg-[color-mix(in_oklch,var(--acento)_12%,transparent)] dark:bg-[color-mix(in_oklch,var(--acento-osc)_16%,transparent)]",
  pendiente: "bg-surface-alt text-text-soft dark:bg-surface-alt-dark dark:text-text-dark-soft",
  alerta: "bg-amber-100 text-amber-900 dark:bg-amber-400/15 dark:text-amber-300",
};

function Estado({ texto, tono = "pendiente" }: { texto: string; tono?: Tono }) {
  return (
    <span className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide ${TONOS[tono]}`}>
      {texto}
    </span>
  );
}

export default function Mockup({ mockup }: { mockup: MockupData }) {
  if (mockup.tipo === "chat") {
    return (
      <figure aria-label={`Pantalla de ejemplo: ${mockup.barra}`} className="mx-auto w-full max-w-[22rem]">
        <div className="rounded-[2.75rem] border-[10px] border-text dark:border-black bg-surface dark:bg-surface-alt-dark shadow-2xl overflow-hidden">
          <div aria-hidden className="flex items-center gap-3 px-5 py-4 bg-(--acento) dark:bg-(--acento-osc) text-white dark:text-surface-dark">
            <span className="w-8 h-8 rounded-full bg-white/25" />
            <span className="font-bold text-sm">{mockup.barra}</span>
          </div>
          <div aria-hidden className="p-4 space-y-3 min-h-[24rem]">
            {mockup.mensajes.map((m, i) => (
              <p
                key={i}
                className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-snug ${
                  m.de === "cliente"
                    ? "ml-auto rounded-br-md bg-green-100 text-green-950 dark:bg-green-900/50 dark:text-green-50"
                    : "rounded-bl-md bg-surface-alt text-text dark:bg-surface-dark dark:text-text-dark border border-border dark:border-border-dark"
                }`}
              >
                {m.texto}
              </p>
            ))}
          </div>
        </div>
        <figcaption className="text-center text-xs text-text-faint dark:text-text-dark-faint mt-3">Pantalla de ejemplo</figcaption>
      </figure>
    );
  }

  const filas = (
    <ul aria-hidden className={mockup.tipo === "tablero" ? "grid grid-cols-2 gap-3" : "space-y-2.5"}>
      {mockup.filas.map((f, i) => (
        <li
          key={i}
          className="rounded-xl border border-border dark:border-border-dark bg-surface dark:bg-surface-dark p-3.5"
        >
          <div className={mockup.tipo === "tablero" ? "space-y-2" : "flex items-center justify-between gap-3"}>
            <div className="min-w-0">
              <p className="font-bold text-sm text-text dark:text-text-dark truncate">{f.titulo}</p>
              <p className="text-xs text-text-faint dark:text-text-dark-faint truncate">{f.detalle}</p>
            </div>
            {f.valor ? (
              <span
                className={`shrink-0 font-bold text-sm ${
                  f.valor.startsWith("+") ? "text-green-700 dark:text-green-400" : "text-text dark:text-text-dark"
                }`}
              >
                {f.valor}
              </span>
            ) : (
              f.estado && <Estado texto={f.estado} tono={f.tono} />
            )}
          </div>
        </li>
      ))}
    </ul>
  );

  const pie = mockup.pie && (
    <div
      aria-hidden
      className="mt-3 flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm bg-[color-mix(in_oklch,var(--acento)_10%,transparent)] dark:bg-[color-mix(in_oklch,var(--acento-osc)_14%,transparent)]"
    >
      <span className="text-text-soft dark:text-text-dark-soft">{mockup.pie.etiqueta}</span>
      <span className="font-bold text-(--acento) dark:text-(--acento-osc)">{mockup.pie.valor}</span>
    </div>
  );

  if (mockup.tipo === "tablero") {
    return (
      <figure aria-label={`Pantalla de ejemplo: ${mockup.barra}`} className="w-full">
        <div className="rounded-2xl border border-border dark:border-border-dark bg-surface-alt dark:bg-surface-alt-dark shadow-2xl overflow-hidden">
          <div aria-hidden className="flex items-center justify-between px-4 py-3 border-b border-border dark:border-border-dark">
            <span className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-400" />
              <span className="w-3 h-3 rounded-full bg-amber-400" />
              <span className="w-3 h-3 rounded-full bg-green-500" />
            </span>
            <span className="text-xs text-text-faint dark:text-text-dark-faint">{mockup.barra}</span>
          </div>
          <div className="p-4">
            {filas}
            {pie}
          </div>
        </div>
        <figcaption className="text-center text-xs text-text-faint dark:text-text-dark-faint mt-3">Pantalla de ejemplo</figcaption>
      </figure>
    );
  }

  return (
    <figure aria-label={`Pantalla de ejemplo: ${mockup.barra}`} className="mx-auto w-full max-w-[21rem]">
      <div className="relative">
        {mockup.aviso && (
          <div
            aria-hidden
            className="absolute -top-5 left-3 right-3 z-10 rounded-2xl border border-border dark:border-border-dark bg-surface dark:bg-surface-dark px-4 py-3 shadow-xl"
          >
            <p className="flex items-center gap-2 text-[11px] font-semibold text-text-faint dark:text-text-dark-faint">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              {mockup.aviso.origen}
            </p>
            <p className="font-bold text-sm text-text dark:text-text-dark mt-0.5">{mockup.aviso.texto}</p>
          </div>
        )}
        <div className="rounded-[2.75rem] border-[10px] border-text dark:border-black bg-surface-alt dark:bg-surface-alt-dark shadow-2xl overflow-hidden">
          <div className={`px-4 pb-5 ${mockup.aviso ? "pt-20" : "pt-6"}`}>
            <p
              aria-hidden
              className="mb-3 rounded-xl px-4 py-3 font-bold text-white dark:text-surface-dark bg-(--acento) dark:bg-(--acento-osc)"
            >
              {mockup.barra}
            </p>
            {filas}
            {pie}
          </div>
        </div>
      </div>
      <figcaption className="text-center text-xs text-text-faint dark:text-text-dark-faint mt-3">Pantalla de ejemplo</figcaption>
    </figure>
  );
}
