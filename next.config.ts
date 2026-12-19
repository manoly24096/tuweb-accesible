import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // CSS dentro del HTML: elimina la petición de CSS que bloqueaba el primer pintado
  // (PageSpeed: "Solicitudes de bloqueo de renderización").
  experimental: { inlineCss: true },
  async redirects() {
    return [
      // AquaShine pasó a llamarse ControlWash: conservar la URL indexada.
      { source: "/software/aquashine", destination: "/software/controlwash", permanent: true },
      // YaLlegó pasó a llamarse AvisaPago (ya existía otra app "YaLlegó" en Google Play).
      // 301 explícito (permanent: true daría 308; para Google son equivalentes).
      { source: "/software/yallego", destination: "/software/avisapago", statusCode: 301 },
      // El PDF de tarifas cambió de nombre (19 dic 2026): los enlaces viejos siguen funcionando.
      { source: "/tarifas-factura-smart.pdf", destination: "/tarifas-facturasmart.pdf", permanent: true },
    ];
  },
  async rewrites() {
    return [
      // La tarjeta digital vive como sitio estático en public/tarjeta/.
      // Next sirve public/ por ruta exacta y no resuelve el índice de una
      // carpeta, así que /tarjeta y /tarjeta/ se reescriben al index.html.
      { source: "/tarjeta", destination: "/tarjeta/index.html" },
      { source: "/tarjeta/", destination: "/tarjeta/index.html" },
      // Misma tarjeta con otra dirección por canal, para contarlos en Vercel
      // Analytics (canónica sigue siendo /tarjeta): nfc = chip NFC grabado,
      // wa = botón "Compartir tarjeta". Ver DATOS en public/tarjeta/script.js.
      { source: "/tarjeta/nfc", destination: "/tarjeta/index.html" },
      { source: "/tarjeta/wa", destination: "/tarjeta/index.html" },
    ];
  },
};

export default nextConfig;
