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

if (!SANITY_API_TOKEN) {
  console.error('Hata: SANITY_API_TOKEN .env dosyasında bulunamadı!');
  process.exit(1);
}

const productVariations = [
  {
    sanityId: 'product-51080295', // Rouge Bistro Apron
    title: 'Rouge Bistro Apron',
    variations: [
      {
        _key: 'var_full_bib',
        id: 'full-bib',
        name: 'Full Bib Apron',
        nameTr: 'Tam Boy Önlük (Askılı)',
        imageUrl: 'https://cdn.sanity.io/images/bsdd39m4/production/c1ec45ae22eedb6e3aed81a2d9d42e5d8439772c-1122x1402.png',
      },
      {
        _key: 'var_waist',
        id: 'waist',
        name: 'Waist Apron',
        nameTr: 'Belden Bağlama Önlük',
        imageUrl: 'https://cdn.sanity.io/images/bsdd39m4/production/496d2da3bc0f4615da49cb41cea72dd25ad151b0-1122x1402.png',
      },
    ],
  },
  {
    sanityId: 'product-51080297', // Savoy Service Apron
    title: 'Savoy Service Apron',
    variations: [
      {
        _key: 'var_full_bib',
        id: 'full-bib',
        name: 'Full Bib Apron',
        nameTr: 'Tam Boy Önlük (Askılı)',
        imageUrl: 'https://cdn.sanity.io/images/bsdd39m4/production/cac93b9dfca05360d2610d86a5beda2f80b44fab-1222x1287.png',
      },
      {
        _key: 'var_waist',
        id: 'waist',
        name: 'Waist Apron',
        nameTr: 'Belden Bağlama Önlük',
        imageUrl: 'https://cdn.sanity.io/images/bsdd39m4/production/0bcee44ab290586fdee51a2e58ec4577c378e77c-1146x1372.png',
      },
    ],
  },
  {
    sanityId: 'product-51080298', // Sumi Collection Apron
    title: 'Sumi Collection Apron',
    variations: [
      {
        _key: 'var_full_bib',
        id: 'full-bib',
        name: 'Full Bib Apron',
        nameTr: 'Tam Boy Önlük (Askılı)',
        imageUrl: 'https://cdn.sanity.io/images/bsdd39m4/production/c4a0227e102560fed9c36d5a698095125d43a0de-1122x1402.png',
      },
      {
        _key: 'var_waist',
        id: 'waist',
        name: 'Waist Apron',
        nameTr: 'Belden Bağlama Önlük',
        imageUrl: 'https://cdn.sanity.io/images/bsdd39m4/production/14fa09f7c025f55bccb613d1f418756b5fa52dfb-1122x1402.png',
      },
    ],
  },
];

async function updateSanityVariations() {
  console.log('🚀 Sanity servis önlükleri varyasyon güncellemeleri başlıyor...');

  const mutations = productVariations.map((item) => ({
    patch: {
      id: item.sanityId,
      set: {
        variations: item.variations,
      },
    },
  }));

  const mutateUrl = `https://${SANITY_PROJECT_ID}.api.sanity.io/v2023-05-03/data/mutate/${SANITY_DATASET}`;
  const res = await fetch(mutateUrl, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${SANITY_API_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ mutations }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Sanity Mutate Error [${res.status}]: ${err}`);
  }

  const result = await res.json();
  console.log('✅ Sanity varyasyon mutasyonu başarılı:', result);
}

updateSanityVariations().catch((err) => {
  console.error('❌ Hata:', err);
  process.exit(1);
});
