# Klever Textile — Agent Working Rules & Guidelines

> Refer to [SYSTEM_GUIDE.md](./SYSTEM_GUIDE.md) for the complete system architecture, catalog data model, and API reference.

## 1. Product Catalog Invariants
- **Standalone Products Only**: All 12 aprons are individual standalone products (`product-<id>`). Never group them into variant drop-downs.
- **Pinterest-Style Masonry Layout**: The `/shop` catalog grid uses `.shop-masonry-grid` with natural image aspect ratios (`w-full h-auto object-cover block`). Do not force fixed aspect ratio containers (`aspect-[4/5]`) or letterboxing padding.
- **Lifestyle Cover Photo Standard**: Primary cover images (`images[0]` / `imageUrl`) MUST be high-quality lifestyle photos showing the garment in real hospitality settings. Flat studio shots, technical dimension diagrams, and artwork boards belong in secondary gallery positions.
- **MoQ = 10 Strictly for Aprons**: The 10-piece minimum order quantity applies only to aprons (`önlükler`). Non-apron hospitality textiles (hotel linens, robes, napkins, etc.) do not inherit this rule.
- **Commercial Currency Benchmark**:
  - $45 USD = 2.200 ₺
  - $55 USD = 2.700 ₺
  - $65 USD = 3.200 ₺
  - (Step ratio: $10 USD difference = 500 ₺). Always keep Sanity and `src/data/shopProducts.ts` in sync.
- **Catalog Ingestion Filter**: Strictly ignore any collections marked as "hazır değil".
- **B2B Terminology**: Use "Logo Nakış Opsiyonu" (EN: *Logo Embroidery Option*), NEVER "Logo Nakışlı".
- **CMS Overlay Precedence**: In `productService.ts`, never allow live CMS data to shallow-spread and wipe out codebase-curated photography (`imageUrl` / `images`). Curated visual order in `fallbackProducts` takes precedence unless CMS explicitly provides new verified lifestyle shots.

## 2. Verification Before Completion
Always run:
```bash
npm run test:shopier
npm run build
```
