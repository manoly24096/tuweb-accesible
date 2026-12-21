"use client";
import { motion } from "framer-motion";
import WhatsAppIcon from "./WhatsAppIcon";

const easeOut = [0.16, 1, 0.3, 1] as const;

// No son planes de precio: es la elección de la dirección web. Nada de "cortesía"
// ni "gratis" (los costos se conversan solo por WhatsApp).
const plans = [
  {
    name: "Para empezar hoy",
    domain: ".vercel.app",
    description: "Publicamos su web de inmediato con una dirección segura, y pasa a su propio dominio cuando quiera, sin rehacer nada.",
    features: [
      "Publicación inmediata",
      "Conexión segura (HTTPS)",
      "La misma velocidad e infraestructura",
      "Cambio a su dominio sin rehacer la web",
    ],
    cta: "Consultar por WhatsApp",
    highlight: false,
  },
  {
    name: "Dominio propio",
    domain: ".com",
    description: "Su propia dirección web, registrada a su nombre. Es lo que recomendamos para un negocio en marcha.",
    features: [
      "Dominio .com o .pe a su nombre",
      "Conexión segura (HTTPS) automática",
      "Correo con su dominio (opcional)",
      "Más confianza para sus clientes y en Google",
    ],
    cta: "Consultar por WhatsApp",
    highlight: true,
  },
];

const whatsappUrl =
  "/whatsapp";

export default function Dominios() {
  return (
    <section id="dominios" className="py-24 md:py-32 px-6 bg-surface dark:bg-surface-dark transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.22, ease: easeOut }}
          className="max-w-2xl mb-12"
        >
          <span className="eyebrow text-primary">Dominio propio (.com o .pe)</span>
          <h2 className="display-sm text-text dark:text-text-dark mt-3">¿Con qué dirección quiere que lo encuentren?</h2>
          <p className="text-text-soft dark:text-text-dark-soft text-lg mt-5 leading-relaxed">
            Su web es la misma en los dos casos: misma velocidad, misma seguridad y el código a su nombre. Solo cambia la dirección que escriben sus clientes.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.22, delay: Math.min(i, 4) * 0.04, ease: easeOut }}
              className={`relative rounded-2xl p-8 ${
                plan.highlight
                  ? "border-2 border-primary bg-surface dark:bg-surface-dark text-text dark:text-text-dark card-shadow"
                  : "border border-border dark:border-border-dark bg-surface-alt dark:bg-surface-alt-dark text-text dark:text-text-dark card-shadow"
              }`}
            >
              {plan.highlight && (
                <span className="absolute -top-3.5 left-7 bg-primary text-primary-ink text-xs font-bold px-3 py-1.5 rounded-full">
                  Recomendado
                </span>
              )}
              <p className={`text-sm font-semibold mb-3 text-primary`}>
                {plan.name}
              </p>

              <code className={`text-xl sm:text-2xl font-bold block mb-5 [overflow-wrap:anywhere] text-text dark:text-text-dark`}>
                sunegocio{plan.domain}
              </code>

              <p className={`text-sm mb-6 leading-relaxed text-text-soft dark:text-text-dark-soft`}>
                {plan.description}
              </p>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm">
                    <svg
                      className={`w-5 h-5 flex-shrink-0 text-green-700 dark:text-green-400`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-text-soft dark:text-text-dark-soft">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`press flex items-center justify-center gap-2.5 min-h-12 font-bold px-6 rounded-2xl ${
                  plan.highlight
                    ? "bg-wa text-wa-ink hover:bg-wa-hi"
                    : "border border-border dark:border-border-dark text-text dark:text-text-dark hover:bg-surface dark:hover:bg-surface-dark"
                }`}
              >
                {plan.highlight && <WhatsAppIcon />}
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.22, delay: 0.1 }}
          className="text-text-faint dark:text-text-dark-faint text-sm mt-8"
        >
          ¿No sabe cuál le conviene? Escríbanos y le ayudamos a decidir según la etapa de su negocio.
        </motion.p>
      </div>
    </section>
  );
}
