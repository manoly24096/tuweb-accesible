"use client";
import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useEveAgent } from "eve/react";
import { LogoMark } from "./Logo";
import { WHATSAPP_DIRECT } from "../lib/whatsapp";

// Panel del chat. Se carga bajo demanda desde ChatWidget (next/dynamic) la primera
// vez que alguien abre el chat, para no enviar `eve/react` en la carga inicial.
// Queda montado después de abrirse una vez, así la conversación sobrevive a cerrar
// y volver a abrir el panel.

const AGENT_HOST = "https://tuweb-agente.vercel.app";
const easeOut = [0.16, 1, 0.3, 1] as const;

// Preguntas sugeridas para que el chat no abra vacío. Al tocarlas se envían tal cual.
const SUGERIDAS = [
  "¿Qué sistema le sirve a mi negocio?",
  "¿En cuánto tiempo está lista mi web?",
  "Quiero hablar con una persona",
];

// El modelo a veces inventa enlaces de WhatsApp (p. ej. "wa.me/message/TODO") en vez
// de usar la herramienta get_whatsapp_contact. Cualquier enlace de WhatsApp que no
// sea a nuestro número se reemplaza por el enlace directo correcto.
const OUR_WA = "https://wa.me/51921773497";
function safeUrl(url: string): string {
  try {
    const host = new URL(url).hostname.replace(/^www\./, "");
    const isWhatsApp = host === "wa.me" || host === "whatsapp.com" || host.endsWith(".whatsapp.com");
    if (isWhatsApp && !url.startsWith(`${OUR_WA}?`) && url !== OUR_WA) return WHATSAPP_DIRECT;
  } catch {}
  return url;
}

// Turns "[label](url)" and bare "https://…" occurrences into clickable links, and
// "**texto**" into bold (the agent sometimes answers with markdown bold).
function linkify(text: string): React.ReactNode[] {
  const pattern = /\*\*([^*\n]+)\*\*|\[([^\]]+)\]\(([^)]+)\)|(https?:\/\/[^\s)]+)/g;
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) nodes.push(text.slice(lastIndex, match.index));
    const [full, bold, label, mdUrl, bareUrl] = match;
    if (bold !== undefined) {
      nodes.push(<strong key={key++} className="font-semibold">{bold}</strong>);
      lastIndex = match.index + full.length;
      continue;
    }
    const url = safeUrl(mdUrl ?? bareUrl);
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
  // El agente limita mensajes por IP (tuweb-agente/agent/channels/eve.ts) y responde
  // 403 con code "rate_limited": no es un problema de conexión del visitante.
  const err = agent.error as { code?: string; status?: number; body?: string } | undefined;
  const isRateLimited =
    err?.code === "rate_limited" || err?.status === 429 || (err?.status === 403 && /rate_limited/.test(err.body ?? ""));

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [agent.data.messages]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  function sendSuggested(text: string) {
    if (isBusy) return;
    void agent.send(text);
  }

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
          aria-label="Chat con el asistente de Tu Web Accesible"
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96, transition: { duration: 0.18, ease: easeOut } }}
          transition={{ duration: 0.22, ease: easeOut }}
          className="origin-bottom-right fixed bottom-24 right-6 z-50 w-[min(24rem,calc(100vw-3rem))] h-[min(32rem,calc(100vh-9rem))] bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-2xl card-shadow flex flex-col overflow-hidden"
        >
          <div className="px-4 py-3 border-b border-border dark:border-border-dark flex items-center gap-3">
            <span aria-hidden className="w-10 h-10 rounded-full bg-navy text-white flex items-center justify-center flex-shrink-0">
              <LogoMark className="w-6 h-6" />
            </span>
            <div>
              <p className="font-bold text-text dark:text-text-dark text-[0.9375rem]">Asistente de Tu Web Accesible</p>
              <p className="text-[0.8125rem] text-text-faint dark:text-text-dark-faint">Responde al instante</p>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
            {agent.data.messages.length === 0 && (
              <div className="space-y-3">
                <p className="max-w-[88%] rounded-2xl rounded-bl-md bg-surface-alt dark:bg-surface-alt-dark px-4 py-2.5 text-[0.9375rem] leading-relaxed text-text dark:text-text-dark">
                  Hola, soy el asistente de Tu Web Accesible. ¿En qué podemos ayudarle?
                </p>
                <div className="grid gap-2">
                  {SUGERIDAS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => sendSuggested(q)}
                      className="press text-left min-h-11 px-4 py-2.5 rounded-xl border border-border dark:border-border-dark text-sm font-semibold text-text dark:text-text-dark hover:bg-surface-alt dark:hover:bg-surface-alt-dark"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {agent.data.messages.map((message) => (
              <div key={message.id} className={message.role === "user" ? "flex justify-end" : "flex justify-start"}>
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[0.9375rem] leading-relaxed whitespace-pre-wrap ${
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
                <div role="status" aria-label="El asistente está escribiendo" className="bg-surface-alt dark:bg-surface-alt-dark rounded-2xl px-4 py-3.5 flex gap-1.5">
                  {[0, 150, 300].map((d) => (
                    <span
                      key={d}
                      aria-hidden
                      className="w-2 h-2 rounded-full bg-text-faint dark:bg-text-dark-faint animate-pulse motion-reduce:animate-none"
                      style={{ animationDelay: `${d}ms` }}
                    />
                  ))}
                </div>
              </div>
            )}
            {agent.status === "error" && (
              <div role="alert" className="flex gap-2.5 items-start rounded-xl border border-red-700/30 bg-red-50 dark:bg-red-950/40 dark:border-red-400/30 px-3.5 py-3 text-sm text-text dark:text-text-dark">
                <svg aria-hidden className="w-5 h-5 flex-shrink-0 text-red-700 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="9" strokeWidth={2} />
                  <path strokeLinecap="round" strokeWidth={2.4} d="M12 7.5v5.5M12 16.5v.01" />
                </svg>
                <p>
                  {isRateLimited
                    ? "Recibimos muchos mensajes seguidos. Espere unos minutos e intente de nuevo, o "
                    : "No pudimos enviar su mensaje. Revise su conexión e intente de nuevo, o "}
                  <a href="/whatsapp" target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline underline-offset-2">
                    escríbanos por WhatsApp
                  </a>
                  .
                </p>
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="p-3 border-t border-border dark:border-border-dark flex gap-2">
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isBusy}
              placeholder="Escriba su pregunta…"
              aria-label="Su pregunta"
              className="flex-1 min-h-12 bg-surface-alt dark:bg-surface-alt-dark rounded-xl px-4 text-base text-text dark:text-text-dark placeholder:text-text-faint dark:placeholder:text-text-dark-faint outline-none focus:ring-2 focus:ring-primary/40"
            />
            <button
              type="submit"
              disabled={isBusy || !input.trim()}
              aria-label="Enviar"
              className="press w-12 h-12 flex-shrink-0 rounded-xl bg-text dark:bg-text-dark text-surface dark:text-surface-dark flex items-center justify-center disabled:opacity-40"
            >
              <svg aria-hidden className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
