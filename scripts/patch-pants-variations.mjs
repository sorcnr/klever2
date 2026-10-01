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

async function patchPantsVariations() {
  const sanityMutateUrl = `https://${SANITY_PROJECT_ID}.api.sanity.io/v${SANITY_API_VERSION}/data/mutate/${SANITY_DATASET}`;

  const variations = [
    {
      _key: 'var_women',
      id: 'women',
      name: "Women's Fit",
      nameTr: 'Kadın Kalıp',
      imageUrl: 'https://cdn.sanity.io/images/bsdd39m4/production/8e082051b4610208736418681a5a36afb3a0ad4a-1312x1199.png',
    },
    {
      _key: 'var_men',
      id: 'men',
      name: "Men's Fit",
      nameTr: 'Erkek Kalıp',
      imageUrl: 'https://cdn.sanity.io/images/bsdd39m4/production/7f72388809c9fd8150e6d18f648771a4e2fbed4e-1151x1367.png',
    },
  ];

  const patchMutation = {
    mutations: [
      {
        patch: {
          id: 'product-53010106',
          set: {
            variations: variations,
          },
        },
      },
    ],
  };

  const res = await fetch(sanityMutateUrl, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${SANITY_API_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(patchMutation),
  });

  if (!res.ok) {
    const err = await res.text();
    console.error('❌ Failed to patch Sanity:', err);
    process.exit(1);
  }

  const result = await res.json();
  console.log('✅ Successfully patched product-53010106 on Sanity CMS with variations:', result);
}

patchPantsVariations().catch((err) => {
  console.error('Fatal:', err);
  process.exit(1);
});
