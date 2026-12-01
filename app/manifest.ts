import type { MetadataRoute } from "next";

// Sin manifest, Chrome Android instala la web con el favicon de 16 px y la
// pantalla de carga sale pixelada. Estos iconos salen de tiktok-avatar.png.
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Tu Web Accesible",
    short_name: "Tu Web Accesible",
    description: "Tecnología real para negocios de verdad.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#05080F",
    theme_color: "#05080F",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      // Maskable: logo sin recortar (~54 % del lienzo) para que Android no lo pegue al borde.
      { src: "/icon-maskable-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
