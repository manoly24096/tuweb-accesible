"use client";
import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useEveAgent } from "eve/react";

// Panel del chat. Se carga bajo demanda desde ChatWidget (next/dynamic) la primera
// vez que alguien abre el chat, para no enviar `eve/react` en la carga inicial.
// Queda montado después de abrirse una vez, así la conversación sobrevive a cerrar
// y volver a abrir el panel.

const AGENT_HOST = "https://tuweb-agente.vercel.app";
const easeOut = [0.16, 1, 0.3, 1] as const;

// Turns "[label](url)" and bare "https://…" occurrences into clickable links.
function linkify(text: string): React.ReactNode[] {
  const pattern = /\[([^\]]+)\]\(([^)]+)\)|(https?:\/\/[^\s)]+)/g;
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) nodes.push(text.slice(lastIndex, match.index));
    const [full, label, mdUrl, bareUrl] = match;
    const url = mdUrl ?? bareUrl;
    nodes.push(
      <a
        key={key++}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="underline underline-offset-2 font-medium hover:opacity-80"
      >
        {label ?? url}
      </a>
    );
    lastIndex = match.index + full.length;
  }
  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
  return nodes;
}

export default function ChatPanel({ open }: { open: boolean }) {
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const agent = useEveAgent({ host: AGENT_HOST });
  const isBusy = agent.status === "submitted" || agent.status === "streaming";

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [agent.data.messages]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || isBusy) return;
    setInput("");
    void agent.send(text);
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="chat-panel"
          role="dialog"
          aria-label="Chat con Tu Web Accesible"
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96, transition: { duration: 0.18, ease: easeOut } }}
          transition={{ duration: 0.25, ease: easeOut }}
          className="origin-bottom-right fixed bottom-24 right-6 z-50 w-[min(24rem,calc(100vw-3rem))] h-[min(32rem,calc(100vh-9rem))] bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-3xl card-shadow flex flex-col overflow-hidden"
        >
          <div className="px-5 py-4 border-b border-border dark:border-border-dark flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-primary flex-shrink-0" />
            <div>
              <p className="font-bold text-text dark:text-text-dark text-sm">Tu Web Accesible</p>
              <p className="text-xs text-text-faint dark:text-text-dark-faint">Responde en segundos</p>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
            {agent.data.messages.length === 0 && (
              <p className="text-sm text-text-soft dark:text-text-dark-soft">
                Hola 👋 Pregúntame sobre nuestros servicios, productos o cómo trabajamos.
              </p>
            )}
            {agent.data.messages.map((message) => (
              <div key={message.id} className={message.role === "user" ? "flex justify-end" : "flex justify-start"}>
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                    message.role === "user"
                      ? "bg-primary text-primary-ink"
                      : "bg-surface-alt dark:bg-surface-alt-dark text-text dark:text-text-dark"
                  }`}
                >
                  {message.parts.map((part, i) =>
                    part.type === "text" ? <span key={i}>{linkify(part.text)}</span> : null
                  )}
                </div>
              </div>
            ))}
            {isBusy && (
              <div className="flex justify-start">
                <div className="bg-surface-alt dark:bg-surface-alt-dark rounded-2xl px-4 py-2.5 text-sm text-text-faint dark:text-text-dark-faint">
                  Escribiendo…
                </div>
              </div>
            )}
            {agent.status === "error" && (
              <p className="text-sm text-red-500">
                Algo falló. Intenta de nuevo o escríbenos por WhatsApp.
              </p>
            )}
          </div>

          <form onSubmit={handleSubmit} className="p-3 border-t border-border dark:border-border-dark flex gap-2">
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isBusy}
              placeholder="Escribe tu pregunta…"
              aria-label="Tu pregunta"
              className="flex-1 bg-surface-alt dark:bg-surface-alt-dark rounded-full px-4 py-2.5 text-sm text-text dark:text-text-dark placeholder:text-text-faint dark:placeholder:text-text-dark-faint outline-none focus:ring-2 focus:ring-primary/40"
            />
            <button
              type="submit"
              disabled={isBusy || !input.trim()}
              aria-label="Enviar"
              className="w-10 h-10 flex-shrink-0 rounded-full bg-primary text-primary-ink flex items-center justify-center disabled:opacity-40 transition-opacity"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
