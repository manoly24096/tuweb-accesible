import { products } from "../lib/products";

// Catálogo público de productos, generado desde lib/products.ts.
// Lo consume el agente del chat (tuweb-agente, tool get_products) para no
// mantener una segunda lista a mano. Sin precios: solo lo que ya es público.
export const dynamic = "force-static";

const SITE = "https://www.tuweb-accesible.com";

export function GET() {
  return Response.json(
    {
      updated: new Date().toISOString().slice(0, 10),
      products: products.map((p) => ({
        name: p.name,
        tag: p.tag,
        audience: p.audience,
        description: p.description,
        features: p.features.map((f) => f.name),
        page: `${SITE}/software/${p.slug}`,
        demo: p.demoUrl ? new URL(p.demoUrl, SITE).toString() : null,
        playStore: p.playStoreUrl ?? null,
      })),
    },
    { headers: { "Access-Control-Allow-Origin": "*" } }
  );
}
