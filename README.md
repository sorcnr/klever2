# Klever Textile — Web & E-Commerce Platform

> **Luxury Hospitality & Corporate Textile Manufacturing**  
> Official web platform, editorial showcase, and B2B catalog for Klever Textile.

---

## 📖 Essential Documentation

Before making any modifications to this repository, please review the dedicated documentation:

- **[SYSTEM_GUIDE.md](./SYSTEM_GUIDE.md)**: **Architecture & Agent Playbook** — Core tech stack, Sanity CMS & Shopier payment flows, 9 standalone product models, 3-column grid invariant, waist apron visual scaling, i18n rules, and critical developer guardrails.
- **[DESIGN.md](./DESIGN.md)**: **Design Specification (Charcoal Edge)** — Color palette, typography scale, spacing tokens, and B2B luxury aesthetic guidelines.

---

## 🚀 Quick Start

### Prerequisites
- Node.js `24.x` (see `.nvmrc`)
- npm `9.x+`

### Installation
```bash
npm install
```

### Development
```bash
# Start Vite development server
npm run dev

# Run Shopier webhook & media characterization tests
npm run test:shopier
```

### Production Build
```bash
# Generates sitemap, validates types, builds client Vite bundle, and compiles server with esbuild
npm run build

# Start production server
npm run start
```

---

## 🛠️ Tech Stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, Framer Motion
- **Routing:** `@generouted/react-router` (file-based routing in `src/pages`)
- **i18n:** `react-i18next` (TR, EN, DE, ES, RU, AR)
- **CMS:** Sanity.io (`bsdd39m4`, dataset `production`)
- **Payments:** Shopier 3D Secure API & HMAC-SHA256 Webhook proxy
- **Server:** Node.js Express (`server/server.ts` $\rightarrow$ `dist/server.mjs`)
