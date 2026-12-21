// Sección de Precios de FacturaSmart (así lo escribe Manu), solo en la ficha de FacturaSmart.
// Excepción pedida por Manu el 17 dic 2026 a la regla de no mostrar precios en el sitio.
// El PDF de tarifas está en /public/tarifas-facturasmart.pdf (título del documento: Tarifas FacturaSmart).
import Image from "next/image";
import WhatsAppIcon from "./WhatsAppIcon";
import Logo from "./Logo";
import NombreProducto from "./NombreProducto";
import { getProductBySlug } from "../lib/products";

const factura = getProductBySlug("facturacionsmart");

type Plan = { nombre: string; cantidad: string; precio: string };

const planesSinCertificado: Plan[] = [
  { nombre: "Básico", cantidad: "Hasta 100 comprobantes al mes", precio: "S/ 40" },
  { nombre: "Negocio", cantidad: "Hasta 300 comprobantes al mes", precio: "S/ 50" },
  { nombre: "Pro", cantidad: "Hasta 700 comprobantes al mes", precio: "S/ 69" },
];

const planesRus: Plan[] = [
  { nombre: "Inicio", cantidad: "Hasta 100 boletas al mes", precio: "S/ 20" },
  { nombre: "Crece", cantidad: "Hasta 200 boletas al mes", precio: "S/ 30" },
  { nombre: "Plus", cantidad: "Hasta 400 boletas al mes", precio: "S/ 45" },
];

const acento = "text-(--acento) dark:text-(--acento-osc)";
const tarjeta = "rounded-3xl border border-border dark:border-border-dark bg-surface-alt dark:bg-surface-alt-dark p-6 md:p-8 card-shadow";

function Check({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span aria-hidden className={`font-bold ${acento}`}>✓</span>
      <span>{children}</span>
    </li>
  );
}

function TablaPlanes({ planes, titulo }: { planes: Plan[]; titulo: string }) {
  return (
    <table className="mt-5 w-full text-left">
      <caption className="sr-only">{titulo}</caption>
      <thead>
        <tr className="border-b border-border dark:border-border-dark text-sm text-text-faint dark:text-text-dark-faint">
          <th scope="col" className="py-2 pr-2 font-semibold">Plan</th>
          <th scope="col" className="py-2 pr-2 font-semibold">Incluye</th>
          <th scope="col" className="py-2 text-right font-semibold">Al mes</th>
        </tr>
      </thead>
      <tbody>
        {planes.map((p) => (
          <tr key={p.nombre} className="border-b border-border dark:border-border-dark last:border-0">
            <td className="py-3 pr-2 font-semibold text-text dark:text-text-dark">{p.nombre}</td>
            <td className="py-3 pr-2 text-sm text-text-soft dark:text-text-dark-soft">{p.cantidad}</td>
            <td className="py-3 text-right text-lg font-bold text-text dark:text-text-dark whitespace-nowrap">{p.precio}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function PreciosFacturaSmart({ waUrl }: { waUrl: string }) {
  return (
    <section id="precios" aria-labelledby="precios-titulo" className="py-20 md:py-24 px-6 border-t border-border dark:border-border-dark">
      <div className="max-w-6xl mx-auto">
        <span className={`eyebrow ${acento}`}>Precios</span>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
          <div className="flex items-center gap-3">
            <Image src="/productos/facturacionsmart.png" alt="Logo de FacturaSmart" width={256} height={256} className="h-12 w-12 rounded-xl" />
            <p className="text-2xl font-bold tracking-tight text-text dark:text-text-dark">{factura ? <NombreProducto product={factura} className="h-8 max-w-full" /> : "FacturaSmart"}</p>
          </div>
          <span aria-hidden className="hidden sm:block h-8 w-px bg-border dark:bg-border-dark" />
          <p className="flex items-center gap-2 text-sm text-text-soft dark:text-text-dark-soft">
            <span>Un sistema de</span>
            <Logo />
          </p>
        </div>
        <h2 id="precios-titulo" className="display-sm text-text dark:text-text-dark mt-4">Precios claros, sin sorpresas</h2>
        <p className="mt-4 max-w-2xl text-lg text-text-soft dark:text-text-dark-soft leading-relaxed">
          Elija cómo quiere emitir sus comprobantes con FacturaSmart: con su propio certificado digital o sin certificado.
        </p>

        <p className="mt-8 max-w-3xl rounded-2xl border border-(--acento) dark:border-(--acento-osc) bg-surface-alt dark:bg-surface-alt-dark p-5 text-text dark:text-text-dark">
          <strong>¿Ya usa un sistema que le hicimos?</strong> Le conectamos FacturaSmart dentro de ese mismo sistema. Usted paga una sola vez S/ 100 por la configuración, en la que dejamos su cuenta de SUNAT y su certificado listos para emitir, y luego el plan mensual.
        </p>

        <h3 className="mt-12 text-2xl font-bold text-text dark:text-text-dark">Para pymes</h3>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <article className={`${tarjeta} border-(--acento) dark:border-(--acento-osc) flex flex-col`}>
            <p className={`text-sm font-bold ${acento}`}>Con su propio certificado</p>
            <h4 className="mt-1 text-xl font-bold text-text dark:text-text-dark">Sin límite</h4>
            <p className="mt-4 text-5xl font-bold text-text dark:text-text-dark">S/ 35</p>
            <p className="text-text-soft dark:text-text-dark-soft">al mes</p>
            <p className="mt-4 font-semibold text-text dark:text-text-dark">Configuración: S/ 100, un solo pago</p>
            <ul className="mt-4 space-y-2 text-text-soft dark:text-text-dark-soft">
              <Check>Comprobantes sin límite, enviados directo a SUNAT</Check>
              <Check>El certificado no tiene costo: lo pide a SUNAT con su RUC</Check>
              <Check>Configuramos su usuario en SUNAT y su certificado</Check>
            </ul>
            <p className="mt-6 rounded-2xl bg-surface dark:bg-surface-dark p-4 text-sm text-text-soft dark:text-text-dark-soft">
              <strong className="text-text dark:text-text-dark">Su certificado es suyo.</strong> Con la app sola, queda en su celular, protegido con su clave. Cuando se integra a su sistema, se guarda cifrado en el servidor de FacturaSmart.
            </p>
          </article>

          <article className={`${tarjeta} flex flex-col`}>
            <p className={`text-sm font-bold ${acento}`}>Sin certificado</p>
            <h4 className="mt-1 text-xl font-bold text-text dark:text-text-dark">Planes por cantidad</h4>
            <p className="mt-2 text-text-soft dark:text-text-dark-soft">Enviamos por un proveedor autorizado por SUNAT. Sin trámites de certificado.</p>
            <TablaPlanes planes={planesSinCertificado} titulo="Planes para pymes sin certificado" />
            <p className="mt-4 text-sm text-text-soft dark:text-text-dark-soft">¿Un mes vendió más? Cada comprobante extra cuesta solo S/ 0.10.</p>
          </article>
        </div>

        <h3 className="mt-14 text-2xl font-bold text-text dark:text-text-dark">Para el Nuevo RUS</h3>
        <div className={`${tarjeta} mt-6 md:max-w-[calc(50%-0.625rem)]`}>
          <p className="text-text-soft dark:text-text-dark-soft">Boletas electrónicas sin necesidad de certificado digital.</p>
          <TablaPlanes planes={planesRus} titulo="Planes para el Nuevo RUS" />
          <p className="mt-4 text-sm text-text-soft dark:text-text-dark-soft">¿Un mes vendió más? Cada boleta extra cuesta solo S/ 0.10.</p>
        </div>

        <p className="mt-8 text-sm text-text-soft dark:text-text-dark-soft">
          Todos los planes de FacturaSmart incluyen la conexión a su sistema actual, ayuda con los trámites en SUNAT y soporte por WhatsApp.
        </p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="press inline-flex items-center justify-center gap-2.5 min-h-12 px-7 rounded-2xl bg-wa text-wa-ink font-bold hover:bg-wa-hi shadow-lg shadow-wa/25"
          >
            <WhatsAppIcon />
            Consultar por WhatsApp
          </a>
          <a
            href="/tarifas-facturasmart.pdf"
            download="Tarifas-FacturaSmart.pdf"
            className="press inline-flex items-center justify-center min-h-12 px-7 rounded-2xl border border-border dark:border-border-dark bg-surface dark:bg-surface-dark font-bold text-text dark:text-text-dark hover:border-(--acento) dark:hover:border-(--acento-osc)"
          >
            Descargar tarifas de FacturaSmart (PDF)
          </a>
        </div>
      </div>
    </section>
  );
}
