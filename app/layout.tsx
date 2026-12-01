import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { ThemeProvider } from "./components/ThemeProvider";
import StructuredData from "./components/StructuredData";
import ChatWidget from "./components/ChatWidget";
import WhatsAppDock from "./components/WhatsAppDock";
import WhatsAppTracker from "./components/WhatsAppTracker";
import { Analytics } from "@vercel/analytics/next";

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Tu Web Accesible | Diseño y Desarrollo Web en Perú",
  description:
    "Agencia boutique de desarrollo web y software a medida en Perú. Tecnología enterprise, propiedad total del código. Consultoría técnica por WhatsApp.",
  authors: [{ name: "Tu Web Accesible" }],
  metadataBase: new URL("https://www.tuweb-accesible.com"),
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  verification: { google: "KfZGF6FcBtawWi94gtHRKUhftgd1EBt4JfzAobqgmZM" },
  openGraph: {
    title: "Tu Web Accesible | Diseño Web Profesional en Perú",
    description:
      "Creamos tu página web con tecnología de alto rendimiento y propiedad total para el cliente. Agenda tu consultoría técnica por WhatsApp.",
    url: "https://www.tuweb-accesible.com",
    siteName: "Tu Web Accesible",
    type: "website",
    locale: "es_PE",
    images: [{ url: "https://www.tuweb-accesible.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tu Web Accesible | Diseño Web Profesional en Perú",
    description: "Tecnología real para negocios de verdad.",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${dmSans.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <StructuredData />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-6EYGMMJ5EF"
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-6EYGMMJ5EF');
          `}
        </Script>
      </head>
      <body className="min-h-full flex flex-col bg-surface dark:bg-surface-dark text-text dark:text-text-dark transition-colors duration-300">
        <ThemeProvider>
          {children}
          <WhatsAppDock />
          <WhatsAppTracker />
          <ChatWidget />
        </ThemeProvider>
        {/* Vercel Web Analytics (sin cookies). Se activa en Vercel → proyecto → Analytics. */}
        <Analytics />
      </body>
    </html>
  );
}
