"use client";
import { useState } from "react";
import dynamic from "next/dynamic";

// Solo el botón flotante va en la carga inicial. El panel (con `eve/react`, que habla
// con tuweb-agente.vercel.app) se descarga recién cuando alguien abre el chat, o
// cuando pasa el mouse/enfoca el botón, para que abra sin demora.
const loadPanel = () => import("./ChatPanel");
const ChatPanel = dynamic(loadPanel, { ssr: false });

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  function toggle() {
    setMounted(true);
    setOpen((v) => !v);
  }

  return (
    <>
      <button
        onClick={toggle}
        onPointerEnter={loadPanel}
        onFocus={loadPanel}
        aria-label={open ? "Cerrar chat" : "Abrir chat con nuestro asistente"}
        aria-expanded={open}
        aria-controls="chat-panel"
        className="chat-launcher fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-primary text-primary-ink flex items-center justify-center shadow-lg shadow-primary/30 transition-transform hover:scale-105 active:scale-95"
      >
        {open ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8-1.17 0-2.29-.196-3.31-.552L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        )}
      </button>

      {mounted && <ChatPanel open={open} />}
    </>
  );
}
