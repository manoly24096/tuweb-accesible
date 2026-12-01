import type { Metadata } from "next";
import { socialMeta } from "../lib/seo";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const TITLE = "Agencia de Desarrollo Web en Lima, Perú | Tu Web Accesible";
const DESCRIPTION =
  "Diseño de páginas web, apps, software a medida y posicionamiento SEO para negocios en Lima y todo el Perú. Propiedad total del código.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/servicios" },
  ...socialMeta({ title: TITLE, description: DESCRIPTION, path: "/servicios" }),
};

const whatsappUrl =
  "/whatsapp";

type Servicio = {
  name: string;
  detail: string;
  incluye: string[];
  ideal: string;
  link?: { label: string; href: string };
};

const servicios: Servicio[] = [
  {
    name: "Diseño y desarrollo web",
    detail:
      "Webs de presentación, landing pages y sitios corporativos construidos sobre Next.js y desplegados en infraestructura de nivel enterprise. Rápidas, responsivas y fáciles de mantener.",
    incluye: [
      "Diseño a medida, adaptado a celular, tablet y computadora",
      "SEO técnico desde el primer día: títulos, sitemap y datos estructurados",
      "Botones de contacto directo a WhatsApp",
      "Dominio, SSL y despliegue en Vercel configurados",
    ],
    ideal: "Negocios que necesitan una web propia que cargue rápido y se encuentre en Google.",
    link: { label: "Qué debe tener la página web de su negocio", href: "/blog/pagina-web-para-su-negocio" },
  },
  {
    name: "Aplicaciones móviles",
    detail:
      "Apps para iOS y Android que comparten lógica y diseño con la versión web, sin duplicar el trabajo de desarrollo cada vez que se agrega una funcionalidad.",
    incluye: [
      "Una sola base de código para web, Android y iOS",
      "Apps web instalables (PWA) cuando no hace falta pasar por una tienda",
      "Funcionamiento sin conexión cuando la operación lo necesita",
    ],
    ideal: "Negocios cuyo equipo o clientes trabajan desde el celular todo el día.",
    link: { label: "Una base de código, tres plataformas", href: "/blog/una-base-de-codigo-tres-plataformas" },
  },
  {
    name: "Software a medida",
    detail:
      "Sistemas de gestión hechos a la medida de la operación real de su negocio: pedidos, inventario, citas, caja, reportes. Algunos de nuestros proyectos a medida se convirtieron después en productos propios.",
    incluye: [
      "Diagnóstico de cómo opera hoy su negocio, antes de escribir código",
      "Roles y permisos por tipo de usuario",
      "Reportes y paneles con la información que usted realmente usa",
      "Base de datos y código entregados a su nombre",
    ],
    ideal: "Empresas que ya superaron el cuaderno y el Excel, y no encuentran un sistema que se adapte a su forma de trabajar.",
    link: { label: "Software a medida para empresas", href: "/blog/software-a-medida-para-empresas" },
  },
  {
    name: "Integración con WhatsApp y agentes de IA",
    detail:
      "Pedidos, consultas y agendamiento de citas directamente desde su web hacia WhatsApp, el canal donde ya conversa la mayoría de sus clientes en Perú. Y cuando el volumen lo justifica, un agente de IA que responde por usted.",
    incluye: [
      "Mensajes pre-armados con el contexto de lo que el cliente vio en su web",
      "Agentes de IA que responden con la información real de su negocio",
      "Derivación a una persona del equipo cuando el caso lo necesita",
    ],
    ideal: "Negocios que reciben muchas consultas repetidas por WhatsApp y no alcanzan a responderlas a tiempo.",
    link: { label: "Agentes de IA por WhatsApp para negocios", href: "/blog/agentes-ia-whatsapp" },
  },
  {
    name: "Posicionamiento SEO",
    detail:
      "Optimizamos su web para que aparezca en los primeros resultados de Google: estructura técnica, contenido orientado a las búsquedas reales de sus clientes y seguimiento continuo del progreso.",
    incluye: [
      "Auditoría técnica: velocidad, indexación, sitemap y datos estructurados",
      "Investigación de las búsquedas reales de sus clientes",
      "Contenido y páginas pensadas para esas búsquedas",
      "Perfil de Empresa en Google y seguimiento en Search Console",
    ],
    ideal: "Negocios que ya tienen web pero no reciben consultas desde Google.",
    link: { label: "Guía de posicionamiento web para pymes", href: "/blog/posicionamiento-seo-para-su-negocio" },
  },
  {
    name: "Facturación electrónica",
    detail:
      "Conectamos sus ventas directo a SUNAT: factura y boleta electrónica UBL 2.1, firmadas digitalmente y enviadas sin depender de un facturador externo ni pagar comisión por comprobante.",
    incluye: [
      "Facturas y boletas electrónicas UBL 2.1 con firma digital",
      "Envío directo a SUNAT desde su propio sistema de ventas",
      "Integración con su web, punto de venta o sistema de pedidos",
    ],
    ideal: "Negocios que hoy pasan sus ventas a mano de un sistema a otro para emitir comprobantes.",
    link: { label: "Facturación electrónica directo a SUNAT", href: "/blog/facturacion-electronica-directo-a-sunat" },
  },
];

const proceso = [
  {
    step: "Diagnóstico",
    detail:
      "Una consultoría técnica por WhatsApp o videollamada para entender cómo opera su negocio, qué le quita más tiempo y qué necesita resolver primero. Si una web sencilla basta, se lo decimos.",
  },
  {
    step: "Propuesta y cronograma",
    detail:
      "Le enviamos una propuesta a medida con el alcance exacto y un cronograma con fechas. Una web de presentación suele tomar entre 5 y 10 días hábiles; un sistema con funciones avanzadas, de 2 a 4 semanas.",
  },
  {
    step: "Desarrollo con avances visibles",
    detail:
      "Construimos sobre una dirección de prueba que usted puede revisar desde el primer avance, para ajustar sobre lo real y no sobre un dibujo.",
  },
  {
    step: "Entrega total",
    detail:
      "Le entregamos acceso de administrador al código en GitHub, al proyecto en Vercel y a la base de datos si aplica. El activo digital queda a su nombre.",
  },
];

const sectores = [
  { name: "Restaurantes", href: "/software/restaurantsmart" },
  { name: "Talleres mecánicos y de autogas", href: "/software/tallersmart" },
  { name: "Car wash", href: "/software/controlwash" },
  { name: "Barberías", href: "/software/barberiasmart" },
  { name: "Bodegas", href: "/software/bodegasmart" },
  { name: "Tiendas que venden por redes", href: "/software/tienda-online" },
  { name: "Conductores independientes", href: "/software/copilotosmart" },
  { name: "Facturación para cualquier negocio", href: "/software/facturacionsmart" },
];

const preguntas = [
  {
    q: "¿Trabajan solo con negocios de Lima?",
    a: "No. Estamos en Lima, pero trabajamos con negocios de todo el Perú: la consultoría, los avances y la entrega se hacen por WhatsApp y videollamada.",
  },
  {
    q: "¿Qué tecnología usan?",
    a: "Next.js para el desarrollo y Vercel para el despliegue, la misma infraestructura que usan empresas de nivel global, con SSL automático y red distribuida. Cuando el proyecto necesita base de datos, usamos Supabase.",
  },
  {
    q: "¿El código es mío al terminar el proyecto?",
    a: "Sí. Le entregamos acceso de administrador al repositorio en GitHub, al proyecto en Vercel con su propio correo y a la base de datos si aplica. Puede seguir con nosotros o con quien usted elija.",
  },
  {
    q: "¿Pueden mejorar una web que ya tengo?",
    a: "Sí. Primero revisamos qué tiene hoy, cómo carga y cómo aparece en Google, y le decimos con franqueza si conviene ajustarla o rehacerla.",
  },
  {
    q: "¿Ofrecen mantenimiento después de la entrega?",
    a: "Sí. Podemos acompañarle con cambios, mejoras y soporte después de la entrega, pero no es obligatorio: como el código es suyo, la decisión es suya.",
  },
  {
    q: "¿Cuánto cuesta mi proyecto?",
    a: "Cada negocio es distinto, así que preferimos conversarlo directamente. Escríbanos por WhatsApp, cuéntenos qué necesita y le enviamos una propuesta a medida sin compromiso.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: preguntas.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function ServiciosPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar />
      <main className="bg-surface dark:bg-surface-dark transition-colors duration-300">
        <section className="relative pt-40 pb-20 md:pt-48 md:pb-28 px-6 overflow-hidden">
          <div aria-hidden className="pointer-events-none absolute top-[-14rem] left-1/2 -translate-x-1/2 w-[46rem] h-[46rem] rounded-full gradient-orb" />
          <div className="max-w-3xl mx-auto relative text-center">
            <span className="inline-block text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full mb-6">
              Agencia de desarrollo web · Lima, Perú
            </span>
            <h1 className="display-sm text-text dark:text-text-dark mb-6">
              Desarrollo web y software a medida para negocios peruanos
            </h1>
            <p className="text-lg md:text-xl text-text-soft dark:text-text-dark-soft leading-relaxed">
              Construimos sobre la misma infraestructura que usan las empresas más grandes del mundo, y entregamos propiedad total del código al finalizar cada proyecto.
            </p>
            <div className="mt-10">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="press inline-flex items-center gap-2 bg-primary text-primary-ink font-semibold px-7 py-4 rounded-full hover:bg-primary-hi shadow-lg shadow-primary/25"
              >
                Agendar consultoría técnica
              </a>
            </div>
          </div>
        </section>

        <section className="py-20 px-6 bg-surface-alt dark:bg-surface-alt-dark">
          <div className="max-w-5xl mx-auto">
            <span className="eyebrow text-primary">Qué hacemos</span>
            <h2 className="text-2xl font-bold text-text dark:text-text-dark mt-3 mb-10">
              Seis formas de trabajar con nosotros
            </h2>
            <div className="grid sm:grid-cols-2 gap-5">
              {servicios.map((s) => (
                <div
                  key={s.name}
                  className="rounded-2xl border border-border dark:border-border-dark p-6 bg-surface dark:bg-surface-dark card-shadow"
                >
                  <h3 className="font-bold text-text dark:text-text-dark mb-2">{s.name}</h3>
                  <p className="text-sm text-text-soft dark:text-text-dark-soft leading-relaxed">{s.detail}</p>
                  <ul className="mt-4 space-y-1.5 text-sm text-text-soft dark:text-text-dark-soft">
                    {s.incluye.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span aria-hidden className="text-primary">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-sm text-text dark:text-text-dark">
                    <span className="font-semibold">Ideal para:</span>{" "}
                    <span className="text-text-soft dark:text-text-dark-soft">{s.ideal}</span>
                  </p>
                  {s.link && (
                    <Link href={s.link.href} className="mt-3 inline-block text-sm text-primary font-semibold hover:underline">
                      {s.link.label} →
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <span className="eyebrow text-primary">Cómo trabajamos</span>
            <h2 className="text-2xl font-bold text-text dark:text-text-dark mt-3 mb-10">
              De la primera conversación a la entrega del código
            </h2>
            <ol className="grid sm:grid-cols-2 gap-5">
              {proceso.map((p, i) => (
                <li key={p.step} className="rounded-2xl border border-border dark:border-border-dark p-6">
                  <span className="text-sm font-semibold text-primary">Paso {i + 1}</span>
                  <h3 className="font-bold text-text dark:text-text-dark mt-1 mb-2">{p.step}</h3>
                  <p className="text-sm text-text-soft dark:text-text-dark-soft leading-relaxed">{p.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="py-20 px-6 bg-surface-alt dark:bg-surface-alt-dark">
          <div className="max-w-3xl mx-auto">
            <span className="eyebrow text-primary">Por qué nosotros</span>
            <h2 className="text-2xl font-bold text-text dark:text-text-dark mt-3 mb-6">
              Una agencia de desarrollo web que construye su propio software
            </h2>
            <div className="space-y-5 text-lg text-text-soft dark:text-text-dark-soft leading-relaxed">
              <p>
                No solo hacemos webs para terceros: varios de los sistemas que construimos a medida para negocios reales hoy son productos propios que usan restaurantes, talleres, car wash y bodegas en el Perú. Eso significa que cuando le proponemos una solución, ya la probamos en operación real.
              </p>
              <p>
                Trabajamos con la misma infraestructura que usan empresas de nivel global, y no con plantillas que se vuelven lentas con el tiempo. Lo explicamos en{" "}
                <Link href="/blog/por-que-vercel-para-su-negocio" className="text-primary font-semibold hover:underline">
                  por qué Vercel para su negocio
                </Link>
                .
              </p>
              <p>
                Y al terminar, todo queda a su nombre: código, despliegue y datos. Nadie le cobra por &quot;liberar&quot; su propia web. Más detalle en{" "}
                <Link href="/blog/propiedad-total-del-activo-digital" className="text-primary font-semibold hover:underline">
                  propiedad total del activo digital
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        <section className="py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <span className="eyebrow text-primary">Sectores</span>
            <h2 className="text-2xl font-bold text-text dark:text-text-dark mt-3 mb-4">
              Software listo para su rubro
            </h2>
            <p className="text-text-soft dark:text-text-dark-soft mb-8 max-w-3xl">
              Si su negocio está en uno de estos rubros, quizá no necesite empezar desde cero: estos productos nacieron como proyectos a medida y se adaptan a su operación.
            </p>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
              {sectores.map((x) => (
                <Link
                  key={x.href}
                  href={x.href}
                  className="block rounded-2xl border border-border dark:border-border-dark p-5 font-semibold text-text dark:text-text-dark hover:bg-surface-alt dark:hover:bg-surface-alt-dark transition-colors"
                >
                  {x.name} <span aria-hidden className="text-primary">→</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 px-6 bg-surface-alt dark:bg-surface-alt-dark">
          <div className="max-w-3xl mx-auto">
            <span className="eyebrow text-primary">Preguntas frecuentes</span>
            <h2 className="text-2xl font-bold text-text dark:text-text-dark mt-3 mb-8">
              Lo que más nos preguntan antes de empezar
            </h2>
            <div className="space-y-3">
              {preguntas.map((f) => (
                <details
                  key={f.q}
                  className="group rounded-2xl border border-border dark:border-border-dark bg-surface dark:bg-surface-dark p-5"
                >
                  <summary className="cursor-pointer list-none flex items-start justify-between gap-4 font-semibold text-text dark:text-text-dark">
                    <h3 className="text-base">{f.q}</h3>
                    <span aria-hidden className="text-primary transition-transform group-open:rotate-45 text-xl leading-none">+</span>
                  </summary>
                  <p className="mt-3 text-text-soft dark:text-text-dark-soft leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-text dark:text-text-dark mb-4">
              ¿Ya sabe qué necesita, o prefiere que lo conversemos primero?
            </h2>
            <p className="text-text-soft dark:text-text-dark-soft text-lg mb-8">
              Cualquiera de los dos caminos empieza igual: una consultoría técnica por WhatsApp.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="press inline-flex items-center gap-2 bg-primary text-primary-ink font-semibold px-7 py-4 rounded-full hover:bg-primary-hi shadow-lg shadow-primary/25"
            >
              Escribir por WhatsApp
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
