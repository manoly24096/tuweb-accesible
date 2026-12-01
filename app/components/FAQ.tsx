"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { faqs } from "../lib/faqs";

const easeOut = [0.16, 1, 0.3, 1] as const;

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border dark:border-border-dark last:border-0">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="w-full flex items-center justify-between min-h-14 py-4 text-left gap-4 rounded-lg"
      >
        <span className="font-semibold text-text dark:text-text-dark">{q}</span>
        <span
          className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center [transition-property:transform,background-color,color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
            open ? "rotate-45 bg-primary text-primary-ink" : "bg-surface-alt dark:bg-surface-alt-dark text-text-soft dark:text-text-dark-soft"
          }`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </span>
      </button>
      {/* grid-rows 0fr → 1fr: abre a la altura real sin animar height en JS. */}
      <div
        className={`grid [transition-property:grid-template-rows,opacity] duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="text-text-soft dark:text-text-dark-soft leading-relaxed pb-5">{a}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="py-24 md:py-32 px-6 bg-surface dark:bg-surface-dark transition-colors duration-300">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-[0.8fr_1.2fr] gap-x-16">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.22, ease: easeOut }}
          className="mb-12"
        >
          <span className="eyebrow text-primary">Preguntas frecuentes</span>
          <h2 className="display-sm text-text dark:text-text-dark mt-3">Resolvemos sus dudas</h2>
          <p className="text-text-soft dark:text-text-dark-soft text-lg mt-5">
            ¿Le queda alguna duda? Escríbanos por WhatsApp y le respondemos.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.22, delay: 0.06, ease: easeOut }}
          className="self-start bg-surface-alt dark:bg-surface-alt-dark rounded-2xl px-5 md:px-8 py-2 border border-border dark:border-border-dark"
        >
          {faqs.map((item) => (
            <FAQItem key={item.q} q={item.q} a={item.a} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
