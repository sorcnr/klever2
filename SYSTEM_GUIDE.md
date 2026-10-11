# Klever Textile — System Architecture & Agent Guide

> **Target Audience:** Future AI Agents, Engineers, and Maintainers.  
> **Purpose:** This document provides a complete, authoritative architectural blueprint and operational playbook for the Klever Textile e-commerce and showcase platform. Any agent joining this project should read this guide first to understand the patterns, contracts, and guardrails of the codebase.

---

## 1. Executive Overview & Brand Philosophy

Klever Textile is a high-end luxury hospitality and corporate textile manufacturing brand specializing in chef and service aprons, five-star hotel linens, spa robes, and bespoke corporate uniforms.

- **Design Philosophy:** Governed by the **"Charcoal Edge"** concept defined in `DESIGN.md`.
  - **Void / Primary Dark:** `#111110` / `#1C1C1A`
  - **Surface / Elevation:** `#2A2A26` / `#3A3A34`
  - **Gold Accents:** `#C4A96A` (Primary gold), `#F0D898` (Light hover gold)
  - **Typography:** Serif (`Georgia, "Times New Roman"`) for headlines and editorial titles; Sans-serif (`Inter, system-ui`) for UI and telemetry.
- **Core User Persona:** Purchasing directors of 5-star hotels, executive chefs, luxury restaurant managers, and corporate buyers.
- **Tone:** Authoritative, refined, minimal, high-contrast B2B luxury.

---

## 2. High-Level System Architecture

```
                       ┌───────────────────────────────────────────────┐
                       │                   Client UI                   │
                       │   React 18 + Vite + Tailwind + Generouted    │
                       └───────┬───────────────────────────────┬───────┘
                               │                               │
             Direct Sanity CDN │                               │ Checkout / Webhook
                 GROQ Queries  │                               │ REST Proxy
                               ▼                               ▼
               ┌───────────────────────────────┐  ┌──────────────────────────────┐
               │         Sanity.io CMS         │  │     Express API / Server     │
               │   Dataset: production         │  │     Node.js (dist/server)    │
               │   Project: bsdd39m4           │  └──────────────┬───────────────┘
               └───────────────┬───────────────┘                 │
                               │                                 │ Shopier SDK
                               │ (Offline Fallback)              │ HMAC Webhooks
                               ▼                                 ▼
               ┌───────────────────────────────┐  ┌──────────────────────────────┐
               │    src/data/shopProducts.ts   │  │         Shopier API          │
               │    Local High-Res Fallbacks   │  │   3D Secure Payment Engine   │
               └───────────────────────────────┘  └──────────────────────────────┘
```

The system is organized into four main layers:
1. **Frontend Presentation Layer:** Single Page Application (SPA) built with React 18, Vite, TypeScript, Tailwind CSS, and Framer Motion.
2. **Content & Editorial Layer (Sanity CMS):** Headless CMS containing product documents, blog posts, stories, and media assets.
3. **Resilience & Fallback Layer:** Hardened local fallback catalog (`src/data/shopProducts.ts`) ensuring zero-downtime if Sanity API is unreachable or rate-limited.
4. **Checkout & Payment Engine (Shopier):** Express backend server proxying checkout sessions, verifying HMAC-SHA256 signatures, and handling payment webhooks.

---

## 3. Tech Stack & Key Libraries

| Layer | Technology | Key Details & Packages |
|---|---|---|
| **Build & Tooling** | Vite 4 + TypeScript 5 | Lightning-fast HMR, strict type checking, ESBuild server bundling |
| **Routing** | `@generouted/react-router` | File-system-based routing convention inside `src/pages` |
| **Styling** | Tailwind CSS 3 | Custom Charcoal Edge color tokens (`klever-*`) and luxury typography |
| **Motion & Gestures** | `framer-motion` | Micro-interactions, page transitions, mobile swipe gestures |
| **Internationalization** | `react-i18next` + `i18next` | 6 live locales: Turkish (`tr`), English (`en`), German (`de`), Spanish (`es`), Russian (`ru`), Arabic (`ar`) |
| **Content Management** | `@sanity/client` + `@sanity/image-url` | GROQ queries, PortableText rendering, on-the-fly image transformations |
| **Payment Gateway** | `@nopeion/shopier` | Shopier API integration with 3D Secure and HMAC webhook security |
| **Backend Server** | Express 4 (Node 24) | API proxy in `server/server.ts`, compiled to `dist/server.mjs` |

---

## 4. Directory Structure & File Map

```
klever2/
├── DESIGN.md                   # Brand visual specification (Charcoal Edge)
├── SYSTEM_GUIDE.md             # THIS FILE (Architecture & Agent Playbook)
├── public/                     # Static assets, sitemap.xml, robots.txt
├── server/                     # Backend proxy & Shopier integration
│   ├── server.ts               # Express server entry point (Health, Checkout, Webhook)
│   ├── shopierService.ts       # Shopier API client, HMAC signature validation
│   └── types.ts                # Server-side TypeScript interfaces
├── src/
│   ├── assets/                 # Client static images, icons, logos
│   ├── components/
│   │   ├── layout/             # Header, Navbar, Footer, MobileNav
│   │   ├── shop/               # E-commerce components
│   │   │   ├── ProductCard.tsx     # Standardized 3-column product card
│   │   │   ├── ProductGallery.tsx  # Mobile swipeable gallery + Fullscreen Lightbox
│   │   │   ├── CartDrawer.tsx      # Slide-out shopping cart drawer
│   │   │   └── ...
│   │   └── ui/                 # Reusable UI widgets (buttons, badges, modals)
│   ├── context/
│   │   ├── CartContext.tsx     # Global cart state, localStorage persistence, MoQ enforcement
│   │   └── ThemeContext.tsx    # Dark/light mode theme management
│   ├── data/
│   │   └── shopProducts.ts     # Offline fallback products & Shopier ID mappings
│   ├── lib/
│   │   └── sanity.ts           # Sanity client config, GROQ helper, image URL builder
│   ├── pages/                  # Generouted file-based routes
│   │   ├── index.tsx           # Home landing page
│   │   ├── about.tsx           # Brand story & atelier
│   │   ├── contact.tsx         # Contact & quotation inquiry
│   │   ├── blog/               # Editorial articles & guides
│   │   └── shop/
│   │       ├── index.tsx       # Main Catalog page (2-tier filter bar, 3-column grid)
│   │       ├── [id].tsx        # Product detail page (by slug, _id, or shopierId)
│   │       ├── checkout.tsx    # Checkout initiation page
│   │       ├── success.tsx     # Shopier payment return success page
│   │       └── cancel.tsx      # Payment cancellation return page
│   ├── translations/           # 6 language translation bundles
│   │   ├── tr/global.json
│   │   ├── en/global.json
│   │   ├── de/global.json
│   │   ├── es/global.json
│   │   ├── ru/global.json
│   │   └── ar/global.json
│   ├── types/                  # Shared TypeScript interfaces (`shop.ts`, etc.)
│   └── utils/
│       ├── productImages.ts    # Robust multi-source image resolution pipeline
│       └── ...
├── studio/                     # Sanity Studio CMS schemas
│   └── schemas/
│       ├── product.ts          # Sanity product schema
│       └── post.ts             # Blog post schema
├── scripts/                    # Maintenance & automation scripts
│   ├── generate-sitemap.mjs    # Generates public/sitemap.xml before build
│   └── ...
└── tests/
    └── shopierService.test.mjs # Characterization tests for Shopier webhook & media
```

---

## 5. Core E-Commerce & Product System

### 5.1 The Product Catalog (13 Aprons + 7 Luxury Chef Jackets + 3 Chef Trousers = 23 Standalone Products)
Per client requirements, all aprons, chef jackets, and trousers are **individual, standalone products** rather than grouped products with style drop-downs. Each product has its own Sanity document and Shopier item ID.

#### Apron Collection (MoQ = 10 Pieces, Standart Beden / One Size Only)
| # | Product Title | Silhouette / Style | Collection Badge | Price (TRY / USD) | Shopier ID |
|---|---|---|---|---|---|
| 1 | **Savoy Chef Bib Apron** | Kitchen Bib Apron (Boyundan Askılı) | `SAVOY COLLECTION` | 3.200 ₺ / $65 | `51080291` |
| 2 | **Savoy Striped Service Bib Apron** | Service Bib (Çizgili Boyundan) | `SAVOY COLLECTION` | 3.200 ₺ / $65 | `51104233` |
| 3 | **Savoy Striped Service Waist Apron** | Service Waist (Çizgili Belden) | `SAVOY COLLECTION` | 2.700 ₺ / $55 | `51104319` |
| 4 | **Sumi Minimalist Service Bib Apron** | Two-Tone Bib (Çift Renkli Boyundan) | `SUMI COLLECTION` | 3.200 ₺ / $65 | `51104417` |
| 5 | **Sumi Minimalist Service Waist Apron** | Two-Tone Waist (Çift Renkli Belden) | `SUMI COLLECTION` | 2.700 ₺ / $55 | `51104564` |
| 6 | **Rouge Bistro Red Bib Apron** | Red Bib with Ivory Straps | `ROUGE CAFÉ COLLECTION` | 2.700 ₺ / $55 | `51104614` |
| 7 | **Rouge Bistro Ivory & Rouge Bib Apron** | Ivory Bib with Rouge Straps | `ROUGE CAFÉ COLLECTION` | 2.700 ₺ / $55 | `51104630` |
| 8 | **Rouge Bistro Contrast Bib Apron** | Two-Tone Split Bib Apron | `ROUGE CAFÉ COLLECTION` | 2.700 ₺ / $55 | `51104650` |
| 9 | **Rouge Bistro Red Waist Apron** | Red Waist Apron (Kırmızı Belden) | `ROUGE CAFÉ COLLECTION` | 2.200 ₺ / $45 | `51104659` |
| 10 | **Jardin Noir Wearable Art Waist Apron** | Botanical Waist Apron (Sanatsal Belden) | `WEARABLE ART COLLECTION` | 2.700 ₺ / $55 | `52010101` |
| 11 | **Red Labyrinth Bib Apron** | Graphic Bib Apron (Grafik Boyundan) | `WEARABLE ART COLLECTION` | 3.200 ₺ / $65 | `52010102` |
| 12 | **Red Labyrinth Waist Apron** | Graphic Waist Apron (Grafik Belden) | `WEARABLE ART COLLECTION` | 2.700 ₺ / $55 | `52010103` |
| 13 | **POP Line Chef Bib Apron** | Color-Blocked Culinary Bib Apron | `POP LINE COLLECTION` | 3.700 ₺ / $75 | `52010104` |

#### Luxury Chef Apparel Collection (MoQ = 1 Piece, XS / S / M / L / XL / XXL)
| # | Product Title | Silhouette / Fabric | Collection Badge | Price (TRY / USD) | Shopier ID |
|---|---|---|---|---|---|
| 14 | **Executive Chef Jacket – Double Crepe** | Luxury Crepe with Stand Collar | `ATELIER CHEF COLLECTION` | 9.450 ₺ / $189 | `53010101` |
| 15 | **LINEA Premium Chef Jacket** | Technical Gabardine with Underarm Mesh | `LINEA COLLECTION` | 8.450 ₺ / $169 | `53010102` |
| 16 | **Oversized Chef Jacket — Black** | Modern Gabardine Asymmetric Unisex Cut | `OVERSIZED CHEF COLLECTION` | 9.500 ₺ / $190 | `53010103` |
| 17 | **POP Utility Chef Jacket — Women** | Color-Blocked Asymmetric Cut with Underarm Mesh | `POP UTILITY COLLECTION` | 17.000 ₺ / $340 | `53010104` |
| 18 | **POP Utility Chef Jacket — Men** | Color-Blocked Asymmetric Cut with Underarm Mesh | `POP UTILITY COLLECTION` | 17.000 ₺ / $340 | `53010105` |
| 19 | **POP Utility Chef Cargo Pants** | Relaxed Utility Cargo Trousers with Jogger Cuffs | `POP UTILITY COLLECTION` | 16.000 ₺ / $320 | `53010106` |
| 20 | **OFF GRID Asymmetric Chef Jacket — Women** | Asymmetric Olive & Black Gabardine with Back Action Pleat | `OFF GRID COLLECTION` | 16.000 ₺ / $320 | `53010107` |
| 21 | **OFF GRID Asymmetric Chef Jacket — Men** | Asymmetric Olive & Black Gabardine with Back Action Pleat | `OFF GRID COLLECTION` | 16.000 ₺ / $320 | `53010108` |
| 22 | **OFF GRID Wide-Leg Cargo Chef Pants — Women** | Oversized Wide-Leg Black Gabardine with Olive Cargo Pockets | `OFF GRID COLLECTION` | 14.500 ₺ / $290 | `53010109` |
| 23 | **OFF GRID Wide-Leg Cargo Chef Pants — Men** | Oversized Wide-Leg Black Gabardine with Olive Cargo Pockets | `OFF GRID COLLECTION` | 14.500 ₺ / $290 | `53010110` |

> [!IMPORTANT]
> **Apron Size Constraint**: All aprons have only **Standart Beden (One Size)** because of their fully adjustable neck straps and generous waist ties. Garment sizes (`XS`, `S`, `M`, `L`, `XL`, `XXL`) are strictly reserved for chef jackets, cargo pants, and tailored apparel.

> [!NOTE]
> **MoQ = 10 Rule**: Minimum 10 pieces applies **strictly to aprons**. Chef apparel has `minOrder: 1` supporting single chef orders and full brigade orders.

### 5.2 Lifestyle Cover Imagery Standard
- **Lifestyle Primary Focus:** Every product's primary cover image (`imageUrl` and `images[0]`) is a high-resolution **lifestyle photograph** depicting the garment in real hospitality settings (dining room, wine bar, specialty cafe, open kitchen).
- **Secondary Assets:** Clean flat-lay studio shots on white backgrounds, technical dimension drawings, botanical artwork boards, and high-res fabric swatches occupy secondary positions (`images[1+]`) within the gallery.
- **Image Pipeline (`src/utils/productImages.ts`):** 
  - Resolves images across Sanity image asset objects (`urlFor`), Shopier media objects (`{ url, secure_url }`), external URLs, and local high-res fallback assets.
  - Guarantees that even if an image fails to load from the remote CDN, a valid fallback is always returned.

### 5.3 Pinterest-Style Masonry Layout
- **The Masonry Standard:** The catalog grid (`src/pages/shop/index.tsx`) uses a Pinterest-style CSS column masonry grid:
  ```css
  .shop-masonry-grid {
    column-count: 3;
    column-gap: 22px;
  }
  @media (max-width: 900px) { .shop-masonry-grid { column-count: 2; } }
  @media (max-width: 600px) { .shop-masonry-grid { column-count: 1; } }
  ```
- **Natural Aspect Ratio:** Cards use `.shop-masonry-item` with `break-inside: avoid;` and render the hero photo with `w-full h-auto object-cover block`, honoring the natural height and composition of each lifestyle shot without artificial letterboxing or fixed aspect ratio containers.

### 5.4 Card Information Hierarchy
Each `ProductCard` follows an exact, disciplined sequence:
1. **Header Row:** Minimal Collection Tag (`text-[10px] uppercase font-mono tracking-[0.16em]`) + Minimal `Logo Nakış Opsiyonu` Badge (`text-[9px]`, amber border/tint, minimal sparkle icon).
2. **Short Editorial Title:** Maximum 2 lines (`line-clamp-2 min-h-[44px]`), stripping long SEO pipe suffixes (`| Klever Textile`).
3. **Product Type / Subcategory:** Subtle uppercase typography (e.g. `Sanatsal Servis Önlüğü`, `Grafik Servis Önlüğü`, `Mutfak & Şef Önlüğü`, `Servis Bel Önlüğü`).
4. **Price & MoQ:** High-contrast unit price (e.g. `2.700 ₺ / adet` or `$55`) paired with minimum order requirement (`Minimum sipariş: 10 adet`).
5. **B2B CTA Button:** Direct `Sipariş Ver →` button in black-gold styling that navigates straight to `/shop/:id`.

### 5.5 Apron-Specific Minimum Order Quantity (MoQ = 10) & Pricing Formula
- **Scope:** The **Minimum Order Quantity of 10 pieces applies strictly to aprons (önlükler)**. Non-apron hospitality products (hotel linens, spa robes, bedding, etc.) do NOT inherit the apron MoQ rule.
- In `src/pages/shop/[id].tsx`, the price shown is the **Unit Price (Tane Fiyatı)**.
- For aprons, the total price formula in the order panel is strictly:
  $$\text{Total} = \text{Unit Price} \times \text{Quantity} \quad (\text{Minimum } 10 \text{ adet})$$
  *(e.g., $2.700 \text{ \TL} \times 10 = 27.000 \text{ \TL}$)*.

### 5.6 Mobile Swipe Gallery (`ProductGallery.tsx`)
- On touch devices, users can swipe left or right to browse all angles of a product smoothly.
- Implemented with Framer Motion directional slide animations and native touch listeners (`onTouchStart`, `onTouchMove`, `onTouchEnd`).
- `touch-pan-y` is preserved so vertical page scrolling is never blocked.
- Includes a full-screen Lightbox modal that also supports touch swipe and keyboard arrow keys.

---

## 6. Payment & Webhook Integration (Shopier)

### 6.1 Server Architecture (`server/server.ts` & `server/shopierService.ts`)
- **Health Check:** `GET /api/shopier/health`
- **Create Session:** `POST /api/shopier/checkout`
  - Receives `cart`, `buyer`, and `totalAmount`.
  - Initializes a Shopier payment session via `@nopeion/shopier`.
  - Returns the payment URL or form HTML to the client.
- **Webhook Endpoint:** `POST /api/shopier/webhook`
  - Uses `express.raw({ type: 'application/json' })` to preserve the exact raw payload byte-for-byte.
  - Verifies the HMAC-SHA256 signature in the `Shopier-Signature` header against `process.env.SHOPIER_WEBHOOK_SECRET`.
  - Dispatches `order.created`, `order.paid`, and `order.cancelled` events.

### 6.2 Testing & Characterization
- Automated tests live in `tests/shopierService.test.mjs`.
- Run characterization tests at any time via:
  ```bash
  npm run test:shopier
  ```
- Validates:
  1. Media URL resolution (handling varied Shopier payload structures).
  2. HMAC-SHA256 signature verification (valid vs tampered signatures).
  3. Webhook event handling.

---

## 7. Internationalization (i18n) Architecture

The application supports 6 languages:
- `tr` — Türkçe (Default)
- `en` — English
- `de` — Deutsch
- `es` — Español
- `ru` — Русский
- `ar` — العربية (with RTL typography handling)

### Rules for Adding / Updating Copy:
1. **Never hardcode strings in components:** Always use `t('namespace.key')` or `<Trans />`.
2. **Synchronize all 6 files:** Whenever you add a new key in `src/translations/tr/global.json`, you **must** add the corresponding translated key in `en`, `de`, `es`, `ru`, and `ar`.
3. **Pluralization / Interpolation:** Use `{{count}}` variables (e.g. `"productsCount": "{{count}} Ürün Listeleniyor"` / `"Showing {{count}} products"`).

---

## 8. Build & Deployment Lifecycle

### 8.1 Build Command Chain
The `npm run build` script executes four sequential steps:
```bash
node scripts/generate-sitemap.mjs && tsc && vite build && npm run build:server
```
1. `generate-sitemap.mjs`: Fetches live slugs from Sanity CMS and writes `public/sitemap.xml` with priority and alternate hreflang tags.
2. `tsc`: Validates TypeScript across all files.
3. `vite build`: Minifies and bundles client-side React code into `dist/`.
4. `npm run build:server`: Uses `esbuild` to bundle `server/server.ts` and `server/shopierService.ts` into `dist/server.mjs`.

### 8.2 Environment Variables

| Variable | Description | Where It's Used |
|---|---|---|
| `VITE_SANITY_PROJECT_ID` | Sanity Project ID (`bsdd39m4`) | Client CMS queries |
| `VITE_SANITY_DATASET` | Sanity Dataset (`production`) | Client CMS queries |
| `SANITY_API_TOKEN` | Sanity write/management token | Build sitemap & migration scripts |
| `SHOPIER_API_KEY` | Shopier merchant API key | Backend proxy checkout |
| `SHOPIER_API_SECRET` | Shopier API secret | Backend proxy checkout |
| `SHOPIER_WEBHOOK_SECRET` | HMAC signature secret | Webhook verification |
| `VITE_PUBLIC_URL` | Base public URL (`https://klevertextile.com`) | Sitemap, SEO, return URLs |

---

## 9. Critical Invariants & Rules for Future Agents (Do's and Don'ts)

### ⛔ NEVER DO:
- **Do NOT combine products into variants:** The client explicitly decided against variant drop-downs for aprons. Keep all 23 products as separate standalone entries.
- **Do NOT obscure apron visuals:** Never place floating tags, stickers, or badges that overlap the neckline, straps, or body of the apron image.
- **Do NOT force rigid grid boxes on catalog cards:** The catalog uses a Pinterest-style CSS column masonry (`.shop-masonry-grid`) with natural image aspect ratios (`w-full h-auto object-cover block`). Do not force artificial fixed aspect ratios (`aspect-[4/5]`) or letterboxing padding.
- **Do NOT use flat studio shots as primary covers:** Primary cover photos (`images[0]` / `imageUrl`) must be lifestyle photos showing the garment worn in context. Flat studio shots belong in secondary gallery positions.
- **Do NOT apply MoQ = 10 to non-apron categories:** The 10-piece minimum order quantity rule applies strictly to aprons (önlükler).
- **Do NOT hardcode UI text:** Every text change must go through `src/translations/*/global.json`.
- **Do NOT import "hazır değil" folders:** When ingesting assets from client drives/docs, strictly ignore any collections marked as "hazır değil".

### ✅ ALWAYS DO:
- **Run verification commands before submitting work:**
  ```bash
  npm run test:shopier
  npm run build
  ```
- **Maintain Fallback Integrity:** When updating product titles, images, or Shopier IDs in Sanity, update `src/data/shopProducts.ts` in sync so offline fallbacks never drift.
- **Respect Commercial Exchange Benchmarks:**
  - $45 USD = 2.200 ₺
  - $55 USD = 2.700 ₺
  - $65 USD = 3.200 ₺
  - $75 USD = 3.700 ₺
  - $169 USD = 8.450 ₺
  - $189 USD = 9.450 ₺
  - $190 USD = 9.500 ₺
  - $290 USD = 14.500 ₺
  - $320 USD = 16.000 ₺
  - $340 USD = 17.000 ₺
  - (Step ratio: $10 USD difference = 500 ₺, ~50 ₺ / $1 USD).
- **Use "Logo Nakış Opsiyonu":** Never use "Logo Nakışlı" (With Logo).
- **Keep SEO meta tags accurate:** Ensure `public/sitemap.xml` is regenerated and product slugs remain stable.
