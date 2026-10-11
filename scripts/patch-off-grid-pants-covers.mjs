import fs from 'fs';
import path from 'path';

const envPath = path.resolve(process.cwd(), '.env');
const envContent = fs.readFileSync(envPath, 'utf8');

function getEnvVal(key) {
  const match = envContent.match(new RegExp(`${key}\\s*=\\s*["']?([^"'\\r\\n]+)["']?`));
  return match ? match[1].trim() : process.env[key];
}

const SANITY_API_TOKEN = getEnvVal('SANITY_API_TOKEN');
const SANITY_PROJECT_ID = getEnvVal('SANITY_PROJECT_ID') || 'bsdd39m4';
const SANITY_DATASET = getEnvVal('SANITY_DATASET') || 'production';
const SANITY_API_VERSION = '2023-05-03';

if (!SANITY_API_TOKEN) {
  console.error('❌ SANITY_API_TOKEN not found in .env!');
  process.exit(1);
}

function makeSanityImages(assetIds) {
  return assetIds.map((id, idx) => ({
    _key: `img_${idx}_${id.slice(-6)}`,
    _type: 'image',
    asset: {
      _type: 'reference',
      _ref: id,
    },
  }));
}

async function main() {
  console.log('🔄 Patching OFF GRID Cargo Pants covers on Sanity CMS...');

  const sanityMutateUrl = `https://${SANITY_PROJECT_ID}.api.sanity.io/v${SANITY_API_VERSION}/data/mutate/${SANITY_DATASET}`;

  // 1. Women Cargo Pants (product-53010109)
  // Cover: model-portrait.png (7ac314fba8005d7368f8c2ad477ea7809d8e967a)
  const womenPantsAssetIds = [
    'image-7ac314fba8005d7368f8c2ad477ea7809d8e967a-1122x1402-png',
    'image-5d6c84b3e997a7570ea5feab8677fead24a7fdb1-1122x1402-png',
    'image-8eb2dbcdc9e6b7de3e2be35f87dbc611e66a56f9-1122x1402-png',
    'image-657849f4e16c05920972cf94c8e680f80c482f6c-1122x1402-png',
  ];
  const womenPantsCoverUrl = 'https://cdn.sanity.io/images/bsdd39m4/production/7ac314fba8005d7368f8c2ad477ea7809d8e967a-1122x1402.png';

  // 2. Men Cargo Pants (product-53010110)
  // Cover: studio-front.png / Modern Olive and Black Utility Uniform.png (a33c7f7c025b4851a8179b0ed57abfcc2fad0ab7)
  const menPantsAssetIds = [
    'image-a33c7f7c025b4851a8179b0ed57abfcc2fad0ab7-1122x1402-png',
    'image-5d6c84b3e997a7570ea5feab8677fead24a7fdb1-1122x1402-png',
    'image-fb6b90517ae5ebf1aba0cddea1e496d6eb64f762-1151x1367-png',
    'image-223b6973de10bcd22c0feefadb917d84c095fca0-1122x1402-png',
    'image-8eb2dbcdc9e6b7de3e2be35f87dbc611e66a56f9-1122x1402-png',
    'image-66e4f9fb64d303bbed0322f7c28566b08adf825e-1122x1402-png',
    'image-ce49bd8e8872c8e99ea94baf5a7b8474ba923e6c-1122x1402-png',
    'image-5a7287c3abe86d8c2de58654cd47c2f17f7eaa76-1122x1402-png',
  ];
  const menPantsCoverUrl = 'https://cdn.sanity.io/images/bsdd39m4/production/a33c7f7c025b4851a8179b0ed57abfcc2fad0ab7-1122x1402.png';

  const mutations = [
    {
      patch: {
        id: 'product-53010109',
        set: {
          imageUrl: womenPantsCoverUrl,
          images: makeSanityImages(womenPantsAssetIds),
          variations: [
            {
              _key: 'var_women',
              id: 'women',
              name: "Women's Fit",
              nameTr: 'Kadın Kalıp',
              imageUrl: womenPantsCoverUrl,
            },
            {
              _key: 'var_men',
              id: 'men',
              name: "Men's Fit",
              nameTr: 'Erkek Kalıp',
              imageUrl: menPantsCoverUrl,
            }
          ]
        }
      }
    },
    {
      patch: {
        id: 'product-53010110',
        set: {
          imageUrl: menPantsCoverUrl,
          images: makeSanityImages(menPantsAssetIds),
          variations: [
            {
              _key: 'var_women',
              id: 'women',
              name: "Women's Fit",
              nameTr: 'Kadın Kalıp',
              imageUrl: womenPantsCoverUrl,
            },
            {
              _key: 'var_men',
              id: 'men',
              name: "Men's Fit",
              nameTr: 'Erkek Kalıp',
              imageUrl: menPantsCoverUrl,
            }
          ]
        }
      }
    }
  ];

  console.log('📡 Sending mutations to Sanity...');
  const res = await fetch(sanityMutateUrl, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${SANITY_API_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ mutations }),
  });

  if (!res.ok) {
    const errText = await res.text();
    console.error('❌ Failed to mutate Sanity:', errText);
    process.exit(1);
  }

  const result = await res.json();
  console.log('✅ Successfully updated Sanity CMS products with distinct cover photos:', result);
}

main().catch((err) => {
  console.error('Fatal:', err);
  process.exit(1);
});
