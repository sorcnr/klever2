import { createClient } from '@sanity/client';
import fs from 'fs';

const client = createClient({
  projectId: process.env.SANITY_PROJECT_ID || 'bsdd39m4',
  dataset: process.env.SANITY_DATASET || 'production',
  token: process.env.SANITY_API_TOKEN,
  apiVersion: '2023-05-03',
  useCdn: false,
});

function key() {
  return Math.random().toString(36).substring(2, 11);
}

async function uploadImage(filePath, filename) {
  console.log(`📤 Uploading image asset: ${filename} from ${filePath}`);
  const stream = fs.createReadStream(filePath);
  const asset = await client.assets.upload('image', stream, {
    filename,
    contentType: 'image/jpeg',
  });
  console.log(`✅ Asset uploaded: ${asset._id}`);
  return asset;
}

async function main() {
  console.log('🚀 Uploading new 16:9 landscape web cover images to Sanity...');

  const cover1Path =
    '/Users/burcakyarin/.gemini/antigravity/brain/4d8e89a7-bb9a-47e6-beed-5ae2fbe8fd12/hospitality_design_atelier_1789986261138.jpg';
  const cover2Path =
    '/Users/burcakyarin/.gemini/antigravity/brain/4d8e89a7-bb9a-47e6-beed-5ae2fbe8fd12/hospitality_uniform_performance_1789986311744.jpg';

  const newCover1 = await uploadImage(cover1Path, 'hospitality-uniform-design-decisions-cover-16x9.jpg');
  const newCover2 = await uploadImage(cover2Path, 'hospitality-uniform-design-beauty-performance-cover-16x9.jpg');

  // Existing original LinkedIn image assets
  const originalAsset1Id = 'image-96bf656e95498aef5e6fa6d1cb949a0acf1403ac-1672x941-png';
  const originalAsset2Id = 'image-5b20fdc4daf8ebdc900ff257d2f47324d48c71f6-1054x1492-png';

  // 1. Update Article 1
  console.log('🔄 Fetching and updating Article 1...');
  const post1 = await client.fetch('*[_type == "post" && _id == "post-hospitality-uniform-design-decisions"][0]');

  if (!post1) {
    throw new Error('Article 1 post not found in Sanity!');
  }

  // Find index where "Connecting Brand Identity, Staff Performance, and Guest Experience" starts
  const body1 = [...post1.body];
  // Remove any existing inline image to avoid duplication
  const filteredBody1 = body1.filter((b) => b._type !== 'image');

  const insertIdx1 = filteredBody1.findIndex(
    (b) => b.style === 'h2' && b.children?.some((c) => c.text?.includes('Connecting Brand Identity'))
  );

  const inlineImageBlock1 = {
    _type: 'image',
    _key: `inline_img_${key()}`,
    asset: {
      _type: 'reference',
      _ref: originalAsset1Id,
    },
    alt: 'Hospitality Uniform Design Framework: Where brand identity, staff performance and guest experience meet',
    caption: 'Original LinkedIn Infographic: Strategic triad uniting brand identity, ergonomic function, and guest perception.',
  };

  if (insertIdx1 !== -1) {
    filteredBody1.splice(insertIdx1, 0, inlineImageBlock1);
  } else {
    filteredBody1.push(inlineImageBlock1);
  }

  const updatedPost1 = {
    ...post1,
    mainImage: {
      _type: 'image',
      asset: {
        _type: 'reference',
        _ref: newCover1._id,
      },
      alt: 'Luxury hospitality uniform design atelier with bespoke mannequin and textile swatches',
      caption: 'Bespoke hospitality uniform atelier: balancing architectural aesthetics with ergonomic tailoring.',
    },
    seo: {
      ...post1.seo,
      ogImage: {
        _type: 'image',
        asset: {
          _type: 'reference',
          _ref: newCover1._id,
        },
      },
    },
    body: filteredBody1,
  };

  await client.createOrReplace(updatedPost1);
  console.log('✅ Article 1 updated with new 16:9 mainImage and original infographic in body!');

  // 2. Update Article 2
  console.log('🔄 Fetching and updating Article 2...');
  const post2 = await client.fetch('*[_type == "post" && _id == "post-hospitality-uniform-design-beauty-performance"][0]');

  if (!post2) {
    throw new Error('Article 2 post not found in Sanity!');
  }

  const body2 = [...post2.body];
  const filteredBody2 = body2.filter((b) => b._type !== 'image');

  const insertIdx2 = filteredBody2.findIndex(
    (b) => b.style === 'h2' && b.children?.some((c) => c.text?.includes('The Operational Lifecycle'))
  );

  const inlineImageBlock2 = {
    _type: 'image',
    _key: `inline_img_${key()}`,
    asset: {
      _type: 'reference',
      _ref: originalAsset2Id,
    },
    alt: 'A Beautiful Uniform Must Also Perform - Editorial hospitality staff attire by Klever Textile',
    caption: 'Original LinkedIn Editorial: Architectural uniform design engineered for climate, movement, and hotel operations.',
  };

  if (insertIdx2 !== -1) {
    filteredBody2.splice(insertIdx2, 0, inlineImageBlock2);
  } else {
    filteredBody2.push(inlineImageBlock2);
  }

  const updatedPost2 = {
    ...post2,
    mainImage: {
      _type: 'image',
      asset: {
        _type: 'reference',
        _ref: newCover2._id,
      },
      alt: 'Architectural luxury hospitality hostess uniform in minimalist hotel lobby',
      caption: 'A beautiful uniform must also perform: tailored staff attire designed for luxury hotel operations.',
    },
    seo: {
      ...post2.seo,
      ogImage: {
        _type: 'image',
        asset: {
          _type: 'reference',
          _ref: newCover2._id,
        },
      },
    },
    body: filteredBody2,
  };

  await client.createOrReplace(updatedPost2);
  console.log('✅ Article 2 updated with new 16:9 mainImage and original editorial in body!');

  console.log('🎉 Successfully updated both articles in Sanity!');
}

main().catch((err) => {
  console.error('❌ Failed to update articles:', err);
  process.exit(1);
});
