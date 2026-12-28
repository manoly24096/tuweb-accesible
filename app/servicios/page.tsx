import type { Metadata } from "next";
import { breadcrumbSchema, socialMeta } from "../lib/seo";
import Link from "next/link";
import Navbar from "../components/Navbar";
import WhatsAppIcon from "../components/WhatsAppIcon";
import Footer from "../components/Footer";

const TITLE = "Desarrollo web y sistemas en Lima y Callao | Tu Web Accesible";
const DESCRIPTION =
  "Páginas web, apps, sistemas a medida, facturación electrónica y SEO para negocios de Lima y Callao. El código queda a su nombre. Pida su propuesta.";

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
      "Webs de presentación, páginas de venta y sitios corporativos. Rápidas en cualquier celular, seguras y fáciles de mantener.",
    incluye: [
      "Diseño a medida, adaptado a celular, tablet y computadora",
      "Preparada desde el primer día para que Google la encuentre",
      "Botones de contacto directo a WhatsApp",
      "Dominio, conexión segura (HTTPS) y publicación listos",
    ],
    ideal: "Negocios que necesitan una web propia que cargue rápido y se encuentre en Google.",
    link: { label: "Diseño de páginas web en Lima y Callao", href: "/diseno-web-lima-callao" },
  },
  {
    name: "Aplicaciones móviles",
    detail:
      "Apps para Android (próximamente para iPhone) que comparten lógica y diseño con la versión web, sin duplicar el trabajo de desarrollo cada vez que se agrega una funcionalidad.",
    incluye: [
      "Un solo sistema que funciona en la web y en Android (iPhone, próximamente)",
      "Apps que se instalan desde la web, sin pasar por una tienda de aplicaciones",
      "Funcionamiento sin conexión cuando la operación lo necesita",
    ],
    ideal: "Negocios cuyo equipo o clientes trabajan desde el celular todo el día.",
    link: { label: "Un solo sistema en web, celular y escritorio", href: "/blog/una-base-de-codigo-tres-plataformas" },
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
    link: { label: "Sistemas y apps para negocios en Lima y Callao", href: "/sistemas-y-apps-para-negocios" },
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
    link: { label: "Agente de IA para WhatsApp: qué es y cómo funciona", href: "/blog/agentes-ia-whatsapp" },
  },
  {
    name: "Posicionamiento SEO",
    detail:
      "Optimizamos su web para que aparezca en los primeros resultados de Google: estructura técnica, contenido orientado a las búsquedas reales de sus clientes y seguimiento continuo del progreso.",
    incluye: [
      "Revisión de la velocidad de su web y de cómo la lee Google",
      "Investigación de las búsquedas reales de sus clientes",
      "Contenido y páginas pensadas para esas búsquedas",
      "Perfil de Empresa en Google y seguimiento de cómo le encuentran sus clientes",
    ],
    ideal: "Negocios que ya tienen web pero no reciben consultas desde Google.",
    link: { label: "SEO para negocios en Lima y Callao", href: "/blog/posicionamiento-seo-para-su-negocio" },
  },
  {
    name: "Facturación electrónica",
    detail:
      "Conectamos sus ventas con SUNAT: factura y boleta electrónica en el formato oficial, firmadas digitalmente. Con su propio certificado digital, cada comprobante va directo a SUNAT; sin certificado, lo enviamos por un proveedor autorizado por SUNAT.",
    incluye: [
      "Facturas y boletas electrónicas con firma digital",
      "Envío a SUNAT desde su propio sistema de ventas, con o sin certificado digital",
      "Integración con su web, punto de venta o sistema de pedidos",
    ],
    ideal: "Negocios que hoy pasan sus ventas a mano de un sistema a otro para emitir comprobantes.",
    link: { label: "Cómo funciona la facturación electrónica en Perú", href: "/blog/facturacion-electronica-directo-a-sunat" },
  },
  {
    name: "Tarjetas de presentación NFC",
    detail:
      "Tarjetas físicas con chip NFC que, al acercarlas al celular, abren su perfil digital. Con un código QR de respaldo para los celulares sin NFC.",
    incluye: [
      "Chip NFC NXP original (NTAG215)",
      "Tarjeta de PVC impresa a todo color con su diseño",
      "Perfil digital con WhatsApp, guardar contacto y redes",
      "Datos que se actualizan sin reimprimir la tarjeta",
    ],
    ideal: "Profesionales, equipos de venta y negocios que reparten tarjetas y quieren que el cliente les escriba al momento.",
    link: { label: "Tarjetas de presentación NFC en Lima y Callao", href: "/tarjetas-nfc-lima-callao" },
  },
];

const proceso = [
  {
    step: "Diagnóstico",
    detail:
      "Una conversación por WhatsApp o videollamada para entender cómo opera su negocio, qué le quita más tiempo y qué necesita resolver primero. Si una web sencilla basta, se lo decimos.",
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
      "Le entregamos acceso de administrador al código, al alojamiento y a la base de datos si aplica. Todo queda a su nombre.",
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
    a: "No. Estamos en Lima, pero trabajamos con negocios de todo el Perú: la primera conversación, los avances y la entrega se hacen por WhatsApp y videollamada.",
  },
  {
    q: "¿Qué tecnología usan?",
    a: "La misma que usan empresas grandes en todo el mundo: Next.js para construir la web y Vercel para publicarla, con conexión segura y rápida desde cualquier lugar. Si el proyecto necesita base de datos, usamos Supabase. Para usted significa una web que carga rápido, no se cae y queda a su nombre.",
  },
  {
    q: "¿El código es mío al terminar el proyecto?",
    a: "Sí. Le entregamos acceso de administrador al código, al alojamiento (con su propio correo) y a la base de datos si aplica. Puede seguir con nosotros o con quien usted elija.",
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

const breadcrumbs = breadcrumbSchema([
  { name: "Inicio", path: "/" },
  { name: "Servicios", path: "/servicios" },
]);

export default function ServiciosPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([faqSchema, breadcrumbs]) }}
      />
      <Navbar />
      <main className="bg-surface dark:bg-surface-dark transition-colors duration-300">
        <section className="pt-28 pb-14 md:pt-36 md:pb-20 px-6">
          <div className="max-w-5xl mx-auto">
            <span className="block eyebrow text-primary mb-4">
              Agencia de desarrollo web · Lima, Perú
            </span>
            <h1 className="display-sm text-text dark:text-text-dark mb-6 max-w-3xl">
              Desarrollo web y software a medida para negocios de Lima y Callao
            </h1>
            <p className="text-lg md:text-xl text-text-soft dark:text-text-dark-soft leading-relaxed max-w-2xl">
              Webs y sistemas rápidos y seguros, hechos a la medida de su negocio. Al terminar, la web, el sistema y el código quedan a su nombre.
            </p>
            <div className="mt-10">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="press inline-flex items-center justify-center gap-2.5 min-h-12 px-6 rounded-2xl bg-wa text-wa-ink font-bold hover:bg-wa-hi shadow-lg shadow-wa/25"
              >
                <WhatsAppIcon />
                Escribirnos por WhatsApp
              </a>
            </div>
          </div>
        </section>

        <section className="py-20 px-6 bg-surface-alt dark:bg-surface-alt-dark">
          <div className="max-w-5xl mx-auto">
            <span className="eyebrow text-primary">Qué hacemos</span>
            <h2 className="text-2xl font-bold text-text dark:text-text-dark mt-3 mb-10">
              Siete formas de trabajar con nosotros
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
          <div className="max-w-5xl mx-auto [&>*]:max-w-3xl">
            <span className="eyebrow text-primary">Por qué nosotros</span>
            <h2 className="text-2xl font-bold text-text dark:text-text-dark mt-3 mb-6">
              Una agencia de desarrollo web que construye su propio software
            </h2>
            <div className="space-y-5 text-lg text-text-soft dark:text-text-dark-soft leading-relaxed">
              <p>
                No solo hacemos webs para terceros: varios de los sistemas que construimos a medida para negocios reales hoy son productos propios que usan restaurantes, talleres,{" "}
                <Link href="/software/controlwash" className="text-primary font-semibold hover:underline">car wash</Link>{" "}
                y bodegas en el Perú. Eso significa que cuando le proponemos una solución, ya la probamos en operación real.
              </p>
              <p>
                Usamos la misma tecnología que empresas grandes de todo el mundo, no plantillas que se vuelven lentas con el tiempo. Lo explicamos en{" "}
                <Link href="/blog/por-que-vercel-para-su-negocio" className="text-primary font-semibold hover:underline">
                  por qué elegimos esta tecnología
                </Link>
                .
              </p>
              <p>
                Y al terminar, todo queda a su nombre: código, alojamiento y datos. Nadie le cobra por &quot;liberar&quot; su propia web. Más detalle en{" "}
                <Link href="/blog/propiedad-total-del-activo-digital" className="text-primary font-semibold hover:underline">
                  qué significa que todo quede a su nombre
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
              {" "}¿Tiene un restaurante? Vea qué debe tener un{" "}
              <Link href="/blog/sistema-para-restaurantes-en-peru" className="text-primary font-semibold hover:underline">sistema de pedidos en línea para restaurantes</Link>.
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
          <div className="max-w-5xl mx-auto [&>*]:max-w-3xl">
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
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold text-text dark:text-text-dark mb-4">
              ¿Ya sabe qué necesita, o prefiere que lo conversemos primero?
            </h2>
            <p className="text-text-soft dark:text-text-dark-soft text-lg mb-8">
              Cualquiera de los dos caminos empieza igual: una conversación por WhatsApp.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="press inline-flex items-center justify-center gap-2.5 min-h-12 px-6 rounded-2xl bg-wa text-wa-ink font-bold hover:bg-wa-hi shadow-lg shadow-wa/25"
            >
              <WhatsAppIcon />
              Escribirnos por WhatsApp
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
