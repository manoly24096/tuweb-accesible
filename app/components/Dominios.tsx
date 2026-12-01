"use client";
import { motion } from "framer-motion";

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
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4, ease: easeOut }}
          className="max-w-2xl mb-16 text-center mx-auto"
        >
          <span className="eyebrow text-primary">Su dirección web</span>
          <h2 className="display-sm text-text dark:text-text-dark mt-3">¿Con qué dirección quiere que lo encuentren?</h2>
          <p className="text-text-soft dark:text-text-dark-soft text-lg mt-5 leading-relaxed">
            Su web es la misma en los dos casos: misma velocidad, misma seguridad y el código a su nombre. Solo cambia la dirección que escriben sus clientes.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, delay: Math.min(i, 4) * 0.05, ease: easeOut }}
              className={`relative rounded-3xl p-8 ${
                plan.highlight
                  ? "bg-primary text-primary-ink shadow-2xl shadow-primary/25"
                  : "border border-border dark:border-border-dark bg-surface-alt dark:bg-surface-alt-dark text-text dark:text-text-dark card-shadow"
              }`}
            >
              {plan.highlight && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-text text-primary-ink text-xs font-bold px-4 py-1.5 rounded-full">
                  Recomendado
                </span>
              )}
              <p className={`text-sm font-semibold mb-3 ${plan.highlight ? "text-primary-ink" : "text-primary"}`}>
                {plan.name}
              </p>

              <code className={`text-2xl font-bold block mb-5 ${plan.highlight ? "text-primary-ink" : "text-text dark:text-text-dark"}`}>
                sunegocio{plan.domain}
              </code>

              <p className={`text-sm mb-6 leading-relaxed ${plan.highlight ? "text-primary-ink" : "text-text-soft dark:text-text-dark-soft"}`}>
                {plan.description}
              </p>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm">
                    <svg
                      className={`w-5 h-5 flex-shrink-0 ${plan.highlight ? "text-primary-ink" : "text-primary"}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className={plan.highlight ? "text-primary-ink" : "text-text-soft dark:text-text-dark-soft"}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`press block text-center font-semibold py-3.5 px-6 rounded-full ${
                  plan.highlight
                    ? "bg-surface text-primary hover:bg-surface-alt"
                    : "bg-text dark:bg-text-dark text-surface dark:text-surface-dark hover:bg-primary dark:hover:bg-primary dark:hover:text-primary-ink"
                }`}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="text-center text-text-faint dark:text-text-dark-faint text-sm mt-8"
        >
          ¿No sabe cuál le conviene? Escríbanos y le ayudamos a decidir según la etapa de su negocio.
        </motion.p>
      </div>
    </section>
  );
}
