import fs from 'fs';
import path from 'path';

const filePath = path.resolve(process.cwd(), 'src/data/shopProducts.ts');
let content = fs.readFileSync(filePath, 'utf8');

// 1. Update prices of 9 existing products
const priceReplacements = [
  // product-51080291 Savoy Chef Bib
  {
    target: `"price": 3700,\n      "priceUsd": 110,\n      "currency": "TRY",\n      "category": "kitchen",\n      "badge": "SAVOY COLLECTION"`,
    replacement: `"price": 3200,\n      "priceUsd": 65,\n      "currency": "TRY",\n      "category": "kitchen",\n      "badge": "SAVOY COLLECTION"`,
  },
  // product-51104233 Savoy Striped Bib
  {
    target: `"price": 3700,\n      "priceUsd": 110,\n      "currency": "TRY",\n      "category": "corporate",\n      "badge": "SAVOY COLLECTION"`,
    replacement: `"price": 3200,\n      "priceUsd": 65,\n      "currency": "TRY",\n      "category": "corporate",\n      "badge": "SAVOY COLLECTION"`,
  },
  // product-51104319 Savoy Striped Waist
  {
    target: `"price": 3700,\n      "priceUsd": 110,\n      "currency": "TRY",\n      "category": "corporate",\n      "badge": "SAVOY COLLECTION",\n      "minOrder": 10,\n      "inStock": true,\n      "stockQuantity": 100,\n      "imageUrl": "https://cdn.shopier.app/pictures_large/klevertextile_5a353c09-48dc-4651-8805-e027d343ab4d.png"`,
    replacement: `"price": 2700,\n      "priceUsd": 55,\n      "currency": "TRY",\n      "category": "corporate",\n      "badge": "SAVOY COLLECTION",\n      "minOrder": 10,\n      "inStock": true,\n      "stockQuantity": 100,\n      "imageUrl": "https://cdn.shopier.app/pictures_large/klevertextile_5a353c09-48dc-4651-8805-e027d343ab4d.png"`,
  },
  // product-51104417 Sumi Bib
  {
    target: `"price": 3700,\n      "priceUsd": 110,\n      "currency": "TRY",\n      "category": "corporate",\n      "badge": "SUMI COLLECTION",\n      "minOrder": 10,\n      "inStock": true,\n      "stockQuantity": 100,\n      "imageUrl": "https://cdn.shopier.app/pictures_large/klevertextile_46dcd86d-b6e0-4bed-a630-b313ab6c630c.png"`,
    replacement: `"price": 3200,\n      "priceUsd": 65,\n      "currency": "TRY",\n      "category": "corporate",\n      "badge": "SUMI COLLECTION",\n      "minOrder": 10,\n      "inStock": true,\n      "stockQuantity": 100,\n      "imageUrl": "https://cdn.shopier.app/pictures_large/klevertextile_46dcd86d-b6e0-4bed-a630-b313ab6c630c.png"`,
  },
  // product-51104564 Sumi Waist
  {
    target: `"price": 3700,\n      "priceUsd": 110,\n      "currency": "TRY",\n      "category": "corporate",\n      "badge": "SUMI COLLECTION",\n      "minOrder": 10,\n      "inStock": true,\n      "stockQuantity": 100,\n      "imageUrl": "https://cdn.shopier.app/pictures_large/klevertextile_1982bbb3-6e8f-4fed-b19b-41d570f0a928.png"`,
    replacement: `"price": 2700,\n      "priceUsd": 55,\n      "currency": "TRY",\n      "category": "corporate",\n      "badge": "SUMI COLLECTION",\n      "minOrder": 10,\n      "inStock": true,\n      "stockQuantity": 100,\n      "imageUrl": "https://cdn.shopier.app/pictures_large/klevertextile_1982bbb3-6e8f-4fed-b19b-41d570f0a928.png"`,
  },
  // product-51104614 Rouge Red Bib
  {
    target: `"price": 3700,\n      "priceUsd": 110,\n      "currency": "TRY",\n      "category": "corporate",\n      "badge": "ROUGE CAFÉ COLLECTION",\n      "minOrder": 10,\n      "inStock": true,\n      "stockQuantity": 100,\n      "imageUrl": "https://cdn.shopier.app/pictures_large/klevertextile_c7215aa6-2765-49f8-9ffd-73b13d133cd1.png"`,
    replacement: `"price": 2700,\n      "priceUsd": 55,\n      "currency": "TRY",\n      "category": "corporate",\n      "badge": "ROUGE CAFÉ COLLECTION",\n      "minOrder": 10,\n      "inStock": true,\n      "stockQuantity": 100,\n      "imageUrl": "https://cdn.shopier.app/pictures_large/klevertextile_c7215aa6-2765-49f8-9ffd-73b13d133cd1.png"`,
  },
  // product-51104630 Rouge Ivory Bib
  {
    target: `"price": 3700,\n      "priceUsd": 110,\n      "currency": "TRY",\n      "category": "corporate",\n      "badge": "ROUGE CAFÉ COLLECTION",\n      "minOrder": 10,\n      "inStock": true,\n      "stockQuantity": 100,\n      "imageUrl": "https://cdn.shopier.app/pictures_large/klevertextile_d2f043ae-18c5-47bd-84ab-65440820a668.png"`,
    replacement: `"price": 2700,\n      "priceUsd": 55,\n      "currency": "TRY",\n      "category": "corporate",\n      "badge": "ROUGE CAFÉ COLLECTION",\n      "minOrder": 10,\n      "inStock": true,\n      "stockQuantity": 100,\n      "imageUrl": "https://cdn.shopier.app/pictures_large/klevertextile_d2f043ae-18c5-47bd-84ab-65440820a668.png"`,
  },
  // product-51104650 Rouge Contrast Bib
  {
    target: `"price": 3700,\n      "priceUsd": 110,\n      "currency": "TRY",\n      "category": "corporate",\n      "badge": "ROUGE CAFÉ COLLECTION",\n      "minOrder": 10,\n      "inStock": true,\n      "stockQuantity": 100,\n      "imageUrl": "https://cdn.shopier.app/pictures_large/klevertextile_3c068a82-0eb4-4785-82a3-32d932adc90e.png"`,
    replacement: `"price": 2700,\n      "priceUsd": 55,\n      "currency": "TRY",\n      "category": "corporate",\n      "badge": "ROUGE CAFÉ COLLECTION",\n      "minOrder": 10,\n      "inStock": true,\n      "stockQuantity": 100,\n      "imageUrl": "https://cdn.shopier.app/pictures_large/klevertextile_3c068a82-0eb4-4785-82a3-32d932adc90e.png"`,
  },
  // product-51104659 Rouge Red Waist
  {
    target: `"price": 3700,\n      "priceUsd": 110,\n      "currency": "TRY",\n      "category": "corporate",\n      "badge": "ROUGE CAFÉ COLLECTION",\n      "minOrder": 10,\n      "inStock": true,\n      "stockQuantity": 100,\n      "imageUrl": "https://cdn.shopier.app/pictures_large/klevertextile_b4e5f4b4-2dd6-4e8f-9f29-d11d9c2b5bdd.png"`,
    replacement: `"price": 2200,\n      "priceUsd": 45,\n      "currency": "TRY",\n      "category": "corporate",\n      "badge": "ROUGE CAFÉ COLLECTION",\n      "minOrder": 10,\n      "inStock": true,\n      "stockQuantity": 100,\n      "imageUrl": "https://cdn.shopier.app/pictures_large/klevertextile_b4e5f4b4-2dd6-4e8f-9f29-d11d9c2b5bdd.png"`,
  },
];

for (const { target, replacement } of priceReplacements) {
  if (!content.includes(target)) {
    console.error(`Could not find target block:\n${target}`);
    process.exit(1);
  }
  content = content.replace(target, replacement);
}

// 2. Read created products data
const sanityCreated = JSON.parse(
  fs.readFileSync(path.resolve(process.cwd(), 'scratch/created_products_sanity.json'), 'utf8')
);

// Format 3 new products as TS objects
const newProductsFormatted = sanityCreated.map((p) => {
  return `  {
      "_id": ${JSON.stringify(p._id)},
      "title": ${JSON.stringify(p.title)},
      "slug": {
          "current": ${JSON.stringify(p.slug.current)}
      },
      "shopierId": ${JSON.stringify(p.shopierId)},
      "shopierUrl": ${JSON.stringify(p.shopierUrl)},
      "price": ${p.price},
      "priceUsd": ${p.priceUsd},
      "currency": ${JSON.stringify(p.currency)},
      "category": ${JSON.stringify(p.category)},
      "badge": ${JSON.stringify(p.badge)},
      "minOrder": ${p.minOrder},
      "inStock": ${p.inStock},
      "stockQuantity": ${p.stockQuantity},
      "imageUrl": ${JSON.stringify(p.imageUrl)},
      "images": ${JSON.stringify(p.rawImages, null, 10).replace(/\n/g, '\n      ')},
      "description": ${JSON.stringify(p.description)},
      "specs": ${JSON.stringify(p.specs, null, 10).replace(/\n/g, '\n      ')},
      "seo": ${JSON.stringify(p.seo, null, 10).replace(/\n/g, '\n      ')},
      "customizable": ${p.customizable}
  }`;
}).join(',\n');

// Replace the end of the array `\n];\n` with `,\n${newProductsFormatted}\n];\n`
const endOfArray = /\n\];\s*$/;
if (!endOfArray.test(content)) {
  console.error('Could not find end of fallbackProducts array');
  process.exit(1);
}

content = content.replace(endOfArray, `,\n${newProductsFormatted}\n];\n`);

fs.writeFileSync(filePath, content, 'utf8');
console.log('✅ Successfully updated src/data/shopProducts.ts with 12 products and new prices!');
