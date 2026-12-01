"use client";
import { motion } from "framer-motion";
import CtaWhatsApp from "./CtaWhatsApp";

const easeOut = [0.16, 1, 0.3, 1] as const;

const steps = [
  {
    number: "01",
    title: "Diagnóstico",
    subtitle: "Entendemos su negocio",
    description:
      "Conversamos sobre su negocio, sus clientes y lo que quiere lograr. Definimos juntos lo que de verdad le ayudará a vender más.",
    duration: "1–2 días",
  },
  {
    number: "02",
    title: "Desarrollo",
    subtitle: "Construimos su web o sistema",
    description:
      "Diseñamos y construimos su web o sistema sobre una dirección de prueba que usted revisa desde el primer avance, para ajustar sobre lo real.",
    duration: "De 5 días hábiles a 4 semanas",
  },
  {
    number: "03",
    title: "Entrega total",
    subtitle: "Las llaves son suyas",
    description:
      "Le entregamos acceso completo al código, al alojamiento y a la base de datos, todo a su nombre. Y capacitamos a su equipo para que tenga independencia total.",
    duration: "Día de lanzamiento",
  },
];

export default function Metodologia() {
  return (
    <section id="metodologia" className="py-24 md:py-32 px-6 bg-surface-alt dark:bg-surface-alt-dark transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.22, ease: easeOut }}
          className="max-w-2xl mb-12"
        >
          <span className="eyebrow text-primary">Cómo trabajamos</span>
          <h2 className="display-sm text-text dark:text-text-dark mt-3">
            Así trabajamos, en tres pasos
          </h2>
          <p className="text-text-soft dark:text-text-dark-soft text-lg mt-5 leading-relaxed">
            Un proceso claro, en el que usted revisa cada avance.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.22, delay: Math.min(i, 4) * 0.04, ease: easeOut }}
              className="bg-surface dark:bg-surface-dark rounded-2xl p-8 border border-border dark:border-border-dark card-shadow"
            >
              <div aria-hidden className="w-11 h-11 bg-text dark:bg-text-dark text-surface dark:text-surface-dark rounded-full flex items-center justify-center font-bold mb-6">
                {i + 1}
              </div>
              <span className="text-sm font-semibold text-primary">
                {step.subtitle}
              </span>
              <h3 className="text-2xl font-bold text-text dark:text-text-dark mt-2 mb-3 tracking-tight">{step.title}</h3>
              <p className="text-text-soft dark:text-text-dark-soft leading-relaxed mb-6">{step.description}</p>
              <div className="flex items-center gap-2 text-sm text-text-faint dark:text-text-dark-faint">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {step.duration}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.22, delay: 0.06, ease: easeOut }}
          className="mt-6 bg-navy rounded-2xl p-8 text-white"
        >
          <p className="text-navy-ink text-sm font-semibold mb-2">Garantía de propiedad</p>
          <p className="text-2xl font-bold tracking-tight max-w-[40ch]">
            Al terminar el proyecto, todas las &ldquo;llaves&rdquo; son suyas: código, alojamiento y base de datos a su nombre.
          </p>
        </motion.div>

        <div className="mt-10">
          <CtaWhatsApp label="Contarnos sobre su negocio" />
        </div>
      </div>
    </section>
  );
}
