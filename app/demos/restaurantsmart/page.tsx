import type { Metadata } from "next";
import { Fraunces, JetBrains_Mono } from "next/font/google";
import BarraDemo from "../BarraDemo";

// Demo de RestaurantSmart: copia de la página que antes vivía en
// restaurantsmart-six.vercel.app, ahora dentro de nuestra web. Es solo una
// página informativa: no tiene formularios ni se conecta a ninguna base de datos.

const serif = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-demo-serif" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-demo-mono" });

export const metadata: Metadata = {
  title: "Demo de RestaurantSmart, el sistema operativo de tu restaurante",
  description:
    "Salón, delivery, caja y cobranzas en un mismo panel, con un agente de WhatsApp que arma el pedido y lo manda a cocina. Demo de Tu Web Accesible.",
  alternates: { canonical: "/demos/restaurantsmart" },
  robots: { index: false, follow: true },
};

const WHATSAPP =
  "https://wa.me/51921773497?text=" +
  encodeURIComponent("Hola, quiero saber más sobre RestaurantSmart para mi restaurante.");

// Enlace para entrar al programa (la plantilla de MesaFlow, sin datos de
// clientes). Si se deja en null, el botón se muestra como pendiente.
const PROGRAMA_URL: string | null = "https://mesaflow-plantilla.vercel.app";

// Capturas del programa. Faltan: cada una se muestra como un espacio marcado.
// Cuando estén, se ponen en /public/demos/restaurantsmart/ y se llena `src`.
const CAPTURAS: { titulo: string; src: string | null }[] = [
  { titulo: "Salón y mesas", src: null },
  { titulo: "Delivery y bot de WhatsApp", src: null },
  { titulo: "Caja y reportes", src: null },
];

const FRASES = [
  "Sin pedidos de WhatsApp que se pierden en el chat",
  "Sin cuadernos de comandas a mano",
  "Sin llamar al motorizado a ciegas",
  "Sin cierres de caja con calculadora",
  "Sin cobrar mal el combo del día",
];

const MODULOS = [
  { n: "01", t: "Salón", d: "Mesas, sub-cuentas y combos que se calculan solos. “Enviar a cocina” imprime directo en la térmica — sin voces, sin papeles perdidos." },
  { n: "02", t: "Delivery + Bot de WhatsApp", d: "Un agente conversa con el cliente, arma su pedido del menú del día, calcula el total con descuento de combo, cobra y lo manda a cocina — sin que nadie del equipo escriba una sola palabra." },
  { n: "03", t: "Caja", d: "Apertura, cierre y arqueo por método de pago. Cada cobro de salón, delivery o cobranza cae solo en el turno correcto." },
  { n: "04", t: "Crédito corporativo", d: "Empresas con línea de crédito, consumo del mes acumulado y facturación con un clic. Se acabó perseguir Excel de cobranzas." },
  { n: "05", t: "Reportes", d: "Utilidad, ventas por canal, productos que más se mueven. Los números del día, listos antes de que te los pidan." },
  { n: "06", t: "Motorizados", d: "Ruta óptima por cercanía, asignación de repartidor y seguimiento en vivo hasta la entrega." },
];

const PASOS = [
  { n: "1", t: "Nos escribes", d: "Nos cuentas cómo trabaja tu restaurante hoy — salón, delivery, o ambos." },
  { n: "2", t: "Configuramos tu carta", d: "Cargamos tu menú, tus combos y tu flujo de cocina. Sin curva de aprendizaje rara." },
  { n: "3", t: "Tu equipo lo usa hoy mismo", d: "Meseros, cocina y caja operando en el mismo panel el mismo día." },
];

const naranja = "text-[#ee7a4c]";

function Flecha() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 10h12M11 5l5 5-5 5" />
    </svg>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className={`font-[family-name:var(--font-demo-mono)] text-xs uppercase tracking-[0.3em] ${naranja}`}>{children}</p>;
}

export default function DemoRestaurantSmart() {
  return (
    <div className={`${serif.variable} ${mono.variable} min-h-screen bg-[#120d0a] text-[#f2ebe1]`}>
      <BarraDemo producto="RestaurantSmart" />

      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="font-[family-name:var(--font-demo-serif)] text-xl font-semibold">
            Restaurant<span className={naranja}>Smart</span>
          </span>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#f2ebe1] px-4 py-2 text-sm font-medium text-[#120d0a]">
            WhatsApp <span className="h-2 w-2 rounded-full bg-[#8fbf6a]" aria-hidden="true" />
          </a>
        </div>
      </header>

      <main>
        {/* Portada */}
        <section className="bg-[radial-gradient(ellipse_at_top_left,#2a1a12_0%,transparent_60%)]">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-2 md:items-center md:py-24">
            <div>
              <Eyebrow>Para restaurantes que ya no caben en un cuaderno</Eyebrow>
              <h1 className="mt-6 font-[family-name:var(--font-demo-serif)] text-5xl leading-[1.05] tracking-tight md:text-6xl">
                El sistema operativo de <em className={`${naranja} italic`}>tu</em> restaurante.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#cfc4b8]">
                Salón, delivery, caja y cobranzas en un mismo panel — y un agente de WhatsApp que conversa con tus clientes, arma el pedido, cobra y lo manda a cocina. Solo.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 rounded-full bg-[#c4532a] px-7 py-3.5 font-medium text-white shadow-[0_8px_30px_rgba(196,83,42,0.35)] hover:bg-[#d25e33]">
                  Escríbenos por WhatsApp <Flecha />
                </a>
                <a href="#modulos" className="text-[#cfc4b8] underline decoration-white/30 underline-offset-4 hover:text-white">
                  Ver qué incluye
                </a>
              </div>
            </div>

            {/* Panel de muestra */}
            <div className="relative mx-auto w-full max-w-md">
              <div className="rounded-2xl border border-white/10 bg-[#1a1410] p-5 font-[family-name:var(--font-demo-mono)] shadow-2xl md:rotate-[-2deg]">
                <div className="flex items-center justify-between border-b border-white/10 pb-3 text-xs tracking-[0.2em] text-[#a59a8f]">
                  <span>PANEL · HOY</span>
                  <span className="inline-flex items-center gap-1.5 text-[#b9c98a]"><span className="h-2 w-2 rounded-full bg-[#8fbf6a]" aria-hidden="true" />EN VIVO</span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-white/10 bg-black/30 p-4">
                    <p className="text-[11px] tracking-[0.15em] text-[#a59a8f]">INGRESOS HOY</p>
                    <p className="mt-2 font-[family-name:var(--font-demo-serif)] text-3xl text-[#b9c98a]">S/ 1,847</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-black/30 p-4">
                    <p className="text-[11px] tracking-[0.15em] text-[#a59a8f]">PEDIDOS</p>
                    <p className="mt-2 font-[family-name:var(--font-demo-serif)] text-3xl">63</p>
                  </div>
                </div>
                <div className="mt-3 space-y-2 text-sm">
                  {[
                    ["#104", "Mesa 6 · Salón", "S/ 38.00"],
                    ["#105", "Delivery · Bot", "S/ 24.00"],
                    ["#106", "Mesa 2 · Salón", "S/ 19.00"],
                  ].map(([n, d, m]) => (
                    <div key={n} className="flex items-center justify-between rounded-lg bg-black/30 px-3 py-2">
                      <span className={naranja}>{n}</span>
                      <span className="font-sans text-[#cfc4b8]">{d}</span>
                      <span>{m}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute -bottom-8 -left-2 max-w-[15rem] rounded-xl bg-[#f2ebe1] p-3 text-sm text-[#120d0a] shadow-xl md:-left-8">
                <p className="text-xs font-semibold text-[#c4532a]">RestaurantSmart Bot 🤖</p>
                <p className="mt-1">¡Perfecto! Tu combo sale S/ 12.00. ¿Pagas con Yape, efectivo o tarjeta?</p>
              </div>
            </div>
          </div>
        </section>

        {/* Banda de frases */}
        <div className="overflow-hidden border-y border-white/10 py-4 font-[family-name:var(--font-demo-mono)] text-xs uppercase tracking-[0.25em] text-[#a59a8f]">
          <div className="flex w-max gap-8 whitespace-nowrap motion-safe:animate-[demo-banda_40s_linear_infinite]">
            {[...FRASES, ...FRASES].map((f, i) => (
              <span key={i} className="inline-flex items-center gap-8">
                {f} <span className={naranja} aria-hidden="true">✦</span>
              </span>
            ))}
          </div>
        </div>

        {/* Módulos */}
        <section id="modulos" className="mx-auto max-w-6xl scroll-mt-8 px-6 py-20">
          <Eyebrow>Todo lo que hoy hacen tres apps distintas</Eyebrow>
          <h2 className="mt-4 max-w-2xl font-[family-name:var(--font-demo-serif)] text-4xl leading-tight md:text-5xl">
            Un panel. <em className={`${naranja} italic`}>Seis módulos</em> que ya trabajan juntos.
          </h2>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {MODULOS.map((m) => (
              <div key={m.n} className="rounded-2xl border border-white/10 bg-[#1a1410] p-6">
                <span className={`font-[family-name:var(--font-demo-mono)] text-xs ${naranja}`}>{m.n}</span>
                <h3 className="mt-3 font-[family-name:var(--font-demo-serif)] text-2xl">{m.t}</h3>
                <p className="mt-3 leading-relaxed text-[#a59a8f]">{m.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Capturas y descarga */}
        <section className="border-t border-white/10">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <Eyebrow>Míralo por dentro</Eyebrow>
            <h2 className="mt-4 max-w-2xl font-[family-name:var(--font-demo-serif)] text-4xl leading-tight md:text-5xl">
              Así se ve RestaurantSmart en el día a día.
            </h2>
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {CAPTURAS.map((c) =>
                c.src ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={c.titulo} src={c.src} alt={`Captura de RestaurantSmart: ${c.titulo}`} className="aspect-[9/16] w-full rounded-2xl border border-white/10 object-cover" />
                ) : (
                  <div key={c.titulo} className="flex aspect-[9/16] w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-white/20 bg-[#1a1410] p-6 text-center">
                    <span className="font-[family-name:var(--font-demo-mono)] text-xs uppercase tracking-[0.2em] text-[#a59a8f]">Captura pendiente</span>
                    <span className="font-[family-name:var(--font-demo-serif)] text-xl">{c.titulo}</span>
                  </div>
                )
              )}
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              {PROGRAMA_URL ? (
                <a href={PROGRAMA_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 rounded-full bg-[#f2ebe1] px-7 py-3.5 font-medium text-[#120d0a]">
                  Abrir el programa <Flecha />
                </a>
              ) : (
                <span aria-disabled="true" className="inline-flex cursor-not-allowed items-center gap-3 rounded-full border-2 border-dashed border-white/25 px-7 py-3.5 font-medium text-[#a59a8f]">
                  Abrir el programa <span className="font-[family-name:var(--font-demo-mono)] text-[11px] uppercase tracking-[0.15em]">Enlace pendiente</span>
                </span>
              )}
            </div>
          </div>
        </section>

        {/* El diferencial */}
        <section className="border-t border-white/10">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center">
            <div>
              <Eyebrow>El diferencial</Eyebrow>
              <h2 className="mt-4 font-[family-name:var(--font-demo-serif)] text-4xl leading-tight md:text-5xl">
                Tu mesero más rápido <em className={`${naranja} italic`}>no descansa</em>, <em className={`${naranja} italic`}>no se equivoca</em> en la cuenta.
              </h2>
              <p className="mt-6 leading-relaxed text-[#cfc4b8]">
                El cliente escribe por WhatsApp como si hablara con una persona. El bot pregunta su dirección, muestra el menú del día, arma el combo con el descuento correcto, confirma el método de pago y manda la comanda a cocina — antes de que alguien de tu equipo lea el mensaje.
              </p>
              <ul className="mt-6 space-y-3 text-[#cfc4b8]">
                {[
                  "Calcula el total real — nunca cobra de más ni de menos por el combo",
                  "Guarda nombre, dirección y ubicación del cliente para la próxima vez",
                  "Imprime directo en la cocina, sin que nadie transcriba nada",
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <span className={naranja} aria-hidden="true">✦</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mx-auto w-full max-w-sm rounded-3xl border border-white/10 bg-[#1a1410] p-4">
              <div className="flex items-center gap-3 border-b border-white/10 pb-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#c4532a] font-semibold text-white">R</span>
                <div>
                  <p className="font-semibold">RestaurantSmart Bot</p>
                  <p className="text-xs text-[#8fbf6a]">en línea</p>
                </div>
              </div>
              <div className="mt-4 space-y-3 text-sm">
                <p className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-sm bg-[#3a4a2a] px-3 py-2">Hola! quiero pedir el menú del día</p>
                <p className="w-fit max-w-[80%] rounded-2xl rounded-bl-sm bg-[#f2ebe1] px-3 py-2 text-[#120d0a]">¡Hola, Rosa! 😊 ¿Te llevamos el pedido a Jr. Las Begonias 214 como la última vez?</p>
                <p className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-sm bg-[#3a4a2a] px-3 py-2">Sí, porfa</p>
                <p className="w-fit max-w-[80%] rounded-2xl rounded-bl-sm bg-[#f2ebe1] px-3 py-2 text-[#120d0a]">🍽️ Combo: 1 entrada + 1 fondo por S/ 12.00. ¿Cuál te provoca?</p>
              </div>
            </div>
          </div>
        </section>

        {/* Pasos */}
        <section className="border-t border-white/10">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <Eyebrow>De cero a operando</Eyebrow>
            <h2 className="mt-4 max-w-2xl font-[family-name:var(--font-demo-serif)] text-4xl leading-tight md:text-5xl">
              Tres pasos. Nada de meses de implementación.
            </h2>
            <div className="mt-12 grid gap-10 md:grid-cols-3">
              {PASOS.map((p) => (
                <div key={p.n}>
                  <span className="font-[family-name:var(--font-demo-serif)] text-6xl text-white/15">{p.n}</span>
                  <h3 className="mt-2 font-[family-name:var(--font-demo-serif)] text-2xl">{p.t}</h3>
                  <p className="mt-2 leading-relaxed text-[#a59a8f]">{p.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Cierre */}
        <section className="border-t border-white/10 bg-[radial-gradient(ellipse_at_center,#2a1a12_0%,transparent_70%)]">
          <div className="mx-auto max-w-3xl px-6 py-24 text-center">
            <h2 className="font-[family-name:var(--font-demo-serif)] text-4xl leading-tight md:text-5xl">
              Deja de operar tu restaurante <em className={`${naranja} italic`}>a ciegas</em>.
            </h2>
            <p className="mt-6 text-lg text-[#cfc4b8]">
              Cuéntanos cómo trabaja tu local hoy y te mostramos RestaurantSmart funcionando con tu propia carta.
            </p>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#c4532a] px-7 py-3.5 font-medium text-white hover:bg-[#d25e33]">
              Escríbenos por WhatsApp <Flecha />
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-6 py-8 text-center">
          <span className="font-[family-name:var(--font-demo-serif)] text-lg font-semibold">
            Restaurant<span className={naranja}>Smart</span>
          </span>
          <p className="font-[family-name:var(--font-demo-mono)] text-xs tracking-[0.2em] text-[#a59a8f]">HECHO PARA RESTAURANTES PERUANOS · 2026</p>
        </div>
      </footer>
    </div>
  );
}
