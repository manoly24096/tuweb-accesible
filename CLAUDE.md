# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Dev server
npm run build     # Production build — always run before deploying
npm run lint      # ESLint
vercel --prod     # Deploy to production (www.tuweb-accesible.com)
```

No test suite is configured. Linked Vercel project: `tuweb-accesible` under the `manoly24096s-projects` account.

This is one of two independent projects under the parent `tuweb-accesible/` folder — see `../CLAUDE.md` for how it relates to `../tuweb-agente/` (the AI agent embedded here as a chat widget).

## Agency identity

**Tu Web Accesible** — boutique digital engineering agency in Perú.
- Tagline: *"Tecnología real para negocios de verdad."*
- Voice: always **"Nosotros" / "Nuestro equipo"** (never "Yo").
- Audience: Peruvian SME owners.
- **Never state or imply pricing/costs anywhere on the site** (no "S/ X", "gratis" pricing claims, "sin mensualidad", etc.) — cost conversations happen exclusively over WhatsApp. The FAQ has a dedicated entry for this ("¿Cuánto cuesta mi proyecto?") that redirects to WhatsApp instead of answering. **Only exception (Manu, 17 dic 2026):** the FacturacionSmart ficha (`/software/facturacionsmart`) shows its plans in `PreciosFacturaSmart.tsx` plus the downloadable `public/tarifas-factura-smart.pdf`. Never name the SUNAT sending provider or Manu's own costs there.
- Key differentiators: enterprise-grade infrastructure (Vercel/Next.js), full code ownership handed to the client at project end (GitHub, Vercel, Supabase access), and a growing line of in-house products that started as bespoke client work — see "Products" below.

## Stack

- **Next.js 16** (App Router) + TypeScript, deployed on Vercel
- **Tailwind CSS v4** — dark mode via `@variant dark (&:is(.dark *))` in `globals.css` (not the `darkMode` config option)
- **Framer Motion** — per-section animation with `whileInView` + `viewport={{ once: true }}`
- **next-themes** — `ThemeProvider` wraps the layout (`defaultTheme="dark"`); `useTheme()` is only consumed in `Navbar.tsx`
- **`eve/react`** (`useEveAgent`) — powers the chat widget, pointed cross-origin at the separately-deployed agent

## Design system

Tokens live in `app/globals.css` under `@theme`, all in OKLCH: `surface`/`surface-alt` (+ `-dark` variants), `text`/`text-soft`/`text-faint` (+ `-dark`), `border` (+ `-dark`), and `primary`/`primary-hi`/`primary-ink` (the brand blue accent). There are also `grad-a..d` tokens for a decorative conic-gradient blob (`.gradient-orb` in `globals.css`) used sparingly as a background accent — **never as gradient text**, that's an explicit anti-pattern for this design. Typography is DM Sans throughout (`.display`/`.display-sm` utility classes for headlines, `.eyebrow` for small caps labels).

`text-faint`, `primary` and the `.dark .text-primary` override in `globals.css` are tuned to ≥4.5:1 contrast — check contrast before changing them. `Hero.tsx` intentionally has no entrance animation (an `opacity: 0` start cost 3.7 s of Speed Index).

Components pull from these tokens (`bg-surface`, `text-text-soft`, `border-border`, etc.) rather than hardcoded colors — when adding a new section, match the existing token names instead of introducing new ones.

## Architecture

`app/layout.tsx` — root metadata (title/description kept ≤160 chars, OG, Twitter Card; no `keywords` meta — Google ignores it), `ThemeProvider`, global `StructuredData` (`ProfessionalService` schema, `sameAs`/`hasMap` → Google Business Profile + Facebook) and `ChatWidget` (mounted on every page).

`app/page.tsx` — homepage, orchestrates: `FAQStructuredData → Navbar → Hero → Ejemplos → Expertise → Software → Dominios → Metodologia → Resenas → FAQ → Footer`. `Ejemplos` shows screenshots from `public/ejemplos/<slug>.jpg` (copied from `../tuweb-video/public/shots/`); `Resenas` renders `app/lib/resenas.ts` (verbatim Google reviews only) and hides itself while the list is empty. Section-end CTAs use `CtaWhatsApp.tsx`; the closing CTA (with the three guarantees) lives in `Footer.tsx`, so it shows on every page.

`app/components/` — one `"use client"` component per section (Framer Motion + theme both require client). `ChatWidget.tsx` (just the floating button) lazy-loads `ChatPanel.tsx` via `next/dynamic` on first open/hover, so `eve/react` is not in the initial bundle; the panel stays mounted after first open so the conversation survives closing it. The chat is the exception worth understanding on its own: it talks to the `tuweb-agente` deployment over HTTP, and includes a `linkify()` helper that turns the agent's markdown-style links (`[label](url)`) into real anchors, since the agent is instructed to hand back a WhatsApp link that must render as clickable. Every URL passes through `safeUrl()` first: any WhatsApp link that isn't to our number becomes `WHATSAPP_DIRECT`, because the model sometimes invents WhatsApp links (see `../CLAUDE.md`, "Agent behavior gotchas"). `Navbar.tsx` renders nav links only from `md:` up; below that, a hamburger button toggles a dropdown panel with the same `links` array — keep both the desktop `hidden md:flex` and the mobile button's `md:hidden` on matching breakpoints (a `sm:`/`md:` mismatch here previously made the WhatsApp CTA disappear entirely between 640–767px).

`app/lib/` — content as data, decoupled from rendering, each with a `get*BySlug`/`getRelated*` helper:
- `posts.ts` — blog articles (used by `app/blog/page.tsx` + `app/blog/[slug]/page.tsx`). Paragraphs support inline `[label](url)` links (relative → `<Link>`, absolute → new tab), and any product name from `products.ts` is auto-linked to its `/software/[slug]` page. Content strings starting with `## ` / `### ` render as h2 / h3. When revising an existing article, set `updated` (ISO date) — it feeds `dateModified`, the sitemap `lastmod` and the "Actualizado el" label; `seoTitle` overrides the `<title>` when `title` + brand exceeds ~60 chars
- `products.ts` — the four in-house products (used by `Software.tsx` on the homepage, `app/software/[slug]/page.tsx`, and `app/nosotros/page.tsx`). Optional `faqs` (rendered as a `<details>` FAQ section) and `guide` (a `posts.ts` slug shown as "Guía relacionada") on `/software/[slug]`
- `faqs.ts` — FAQ entries (used by both `FAQ.tsx` for rendering and `FAQStructuredData.tsx` for the matching JSON-LD, so the two never drift apart)

Static routes beyond the homepage: `/blog`, `/blog/[slug]`, `/servicios`, `/nosotros`, `/software/[slug]` (one static page per product via `generateStaticParams`). Each has its own `generateMetadata`/`metadata` export with a unique title+description, and product/article pages carry their own JSON-LD (`SoftwareApplication`, `BlogPosting`) in addition to the site-wide `ProfessionalService` schema.

Unlike posts/products/faqs, the service list on `/servicios` is a plain array defined inline in `app/servicios/page.tsx` (no `lib/services.ts`) — adding a service there means editing that file directly, and the section heading ("Seis formas de trabajar con nosotros") is a hand-written number that must be bumped in the same edit.

`app/sitemap.ts` — lists every route above explicitly (home, servicios, nosotros, blog index, each post, each product). `lastModified` is a manually-bumped `SITE_LAST_UPDATED` constant for pages without their own date, **not** `new Date()` — that was a real bug (made `lastmod` meaningless to crawlers) fixed during an SEO pass; don't reintroduce it.

`public/tarjeta/` — the digital business card (static HTML, own README). Served at `/tarjeta` (QR), `/tarjeta/nfc` (written to NFC chips) and `/tarjeta/wa` ("Compartir" button) via rewrites in `next.config.ts`; all canonical to `/tarjeta`, separate paths only so Vercel Web Analytics can count each channel. Uses the official logo/colors of the site.

`app/robots.ts` — generates `/robots.txt` pointing at the sitemap. Also fixed during the same SEO pass (the route previously 404'd because no file existed).

`public/` — logos (`logo-dark.png`, `logo-light.png`, transparent PNGs generated with Python + Pillow, not editable SVGs — regenerate with `InstrumentSans-Bold/Regular.ttf` + `Jura-Light.ttf` from `~/.claude/skills/canvas-design/canvas-fonts/` if needed), OG image, favicons.

## Products (`app/lib/products.ts`)

Products the agency built as bespoke client work and later turned into standalone offerings, each linking out to a real public landing page (`demoUrl`, optional — omit it when there is none) plus its own internal page here (`/software/[slug]`). `/nosotros` and the homepage's `Software.tsx` both render this array directly, so adding an entry here is enough to surface it everywhere — no other file needs manual updates:

| Product | Slug | For |
|---|---|---|
| RestaurantSmart | `restaurantsmart` | Restaurants |
| MecaSoft (antes TallerSmart) | `tallersmart` | Auto/autogas repair shops |
| CopilotoSmart | `copilotosmart` | Independent rideshare drivers |
| BarberiaSmart | `barberiasmart` | Barbershops |
| ControlWash | `controlwash` (old `/software/aquashine` 301-redirects here) | Car wash / lavaderos de autos |
| FacturacionSmart | `facturacionsmart` | Electronic invoicing direct to SUNAT (UBL 2.1, no third-party facturador) |
| AvisaPago (antes YaLlegó; redirect desde /software/yallego) | `avisapago` | Bodegas/comercios: Android app that announces Yape/Plin payments by voice (demoUrl = GitHub Pages download page) |
| BodegaSmart | `bodegasmart` | Bodegas: mobile POS + inventory PWA (no public demo — `demoUrl` omitted, so the demo button is hidden) |
| Tienda Online | `tienda-online` | Online store for social-media sellers; never link the client store (Adaris); its demo will be /demos/tienda-online |
| Qolque | `qolque` | Personal finance **Android app** (Kotlin, project `../../Qolque_android`): reads Yape/Plin/bank notifications and logs income/expenses automatically; fixed payments, debts, budgets, savings goals; data stays on the phone, backup to the user's Google Drive. Demo = qolque-landing.vercel.app (the source of truth for claims). The older web app (qolque-web, last updated 2026-09) is abandoned — don't claim receipt scanning, AI assistant, shared expenses or daily projection |

The origin story ("nació como el sistema a medida de...") is real and consistent across the product page, `/nosotros`, and the homepage card — keep new copy consistent with it rather than inventing new claims about these products. When adding a new product, fetch and read its real `demoUrl` landing page first (features, framing, exact claims) rather than inventing plausible-sounding functionality.

## WhatsApp CTA

Number: `+51 921 773 497`. All CTA buttons link to **`/whatsapp`** (not `wa.me` directly): `app/whatsapp/page.tsx` is a `noindex` bridge page that redirects to WhatsApp after ~1 s, so each click is a measurable page view — it's the "cotización" conversion page in Google Ads. New CTAs must use `"/whatsapp"`. The direct URL lives in `app/lib/whatsapp.ts` (`WHATSAPP_DIRECT`):
```
https://wa.me/51921773497?text=Hola%2C%20me%20gustar%C3%ADa%20agendar%20una%20consultor%C3%ADa%20t%C3%A9cnica%20con%20el%20equipo%20de%20tuweb-accesible.com
```

## SEO

- Google Search Console property is verified and active (meta tag in `layout.tsx`); sitemap is submitted and processes correctly.
- Every route needs a unique, ≤160-char meta description and a title under ~60 chars — check both before adding a page.
- A page-level `openGraph` replaces the layout's entirely, so every route spreads `socialMeta({ title, description, path })` from `app/lib/seo.ts` (OG + Twitter with image/siteName/locale). Without it, shares show the homepage's title. Same file has `ORGANIZATION` (brand for author/publisher/creator) and `breadcrumbSchema()`; product FAQs also emit `FAQPage` JSON-LD.
- When adding content that should be schema-eligible (a new FAQ-like section, a new content type), prefer generating JSON-LD from the same data source the component renders from (see `faqs.ts` pattern) instead of hand-duplicating it.
