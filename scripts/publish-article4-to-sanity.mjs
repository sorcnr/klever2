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

function makeBlock(text, style = 'normal', marks = [], markDefs = []) {
  return {
    _key: key(),
    _type: 'block',
    style,
    markDefs,
    children: [
      {
        _key: key(),
        _type: 'span',
        marks,
        text,
      },
    ],
  };
}

function makeHeading(text, style = 'h2') {
  return {
    _key: key(),
    _type: 'block',
    style,
    markDefs: [],
    children: [
      {
        _key: key(),
        _type: 'span',
        marks: [],
        text,
      },
    ],
  };
}

function makeBullet(text, boldPrefix = '') {
  const children = [];
  if (boldPrefix) {
    children.push({
      _key: key(),
      _type: 'span',
      marks: ['strong'],
      text: boldPrefix,
    });
  }
  children.push({
    _key: key(),
    _type: 'span',
    marks: [],
    text: boldPrefix ? ` ${text}` : text,
  });

  return {
    _key: key(),
    _type: 'block',
    style: 'normal',
    listItem: 'bullet',
    level: 1,
    markDefs: [],
    children,
  };
}

function makeBlockquote(text) {
  return {
    _key: key(),
    _type: 'block',
    style: 'blockquote',
    markDefs: [],
    children: [
      {
        _key: key(),
        _type: 'span',
        marks: [],
        text: `“${text.replace(/^["“]|["”]$/g, '')}”`,
      },
    ],
  };
}

function makeParagraphWithLinks(spans) {
  const markDefs = [];
  const children = [];

  for (const item of spans) {
    const itemMarks = [...(item.marks || [])];
    if (item.href) {
      const linkKey = `lnk_${key()}`;
      markDefs.push({
        _key: linkKey,
        _type: 'link',
        href: item.href,
      });
      itemMarks.push(linkKey);
    }
    children.push({
      _key: key(),
      _type: 'span',
      marks: itemMarks,
      text: item.text,
    });
  }

  return {
    _key: key(),
    _type: 'block',
    style: 'normal',
    markDefs,
    children,
  };
}

async function uploadImage(filePath, filename, contentType = 'image/jpeg') {
  console.log(`📤 Uploading image asset: ${filename} from ${filePath}`);
  const stream = fs.createReadStream(filePath);
  const asset = await client.assets.upload('image', stream, {
    filename,
    contentType,
  });
  console.log(`✅ Asset uploaded: ${asset._id}`);
  return asset;
}

async function main() {
  console.log('🚀 Publishing Article 4 to Sanity CMS...');

  // 1. Upload Cover Image (16:9) and Original LinkedIn Asset
  const cover16x9Path =
    '/Users/burcakyarin/.gemini/antigravity/brain/4d8e89a7-bb9a-47e6-beed-5ae2fbe8fd12/housekeeping_uniform_design_1790179259118.jpg';
  const origLinkedInPath = '/tmp/img4_orig.png';

  const coverAsset = await uploadImage(
    cover16x9Path,
    'luxury-hotel-housekeeping-uniform-design-cover-16x9.jpg',
    'image/jpeg'
  );

  const origAsset = await uploadImage(
    origLinkedInPath,
    'the-most-overlooked-uniform-in-hospitality-housekeeping-original.png',
    'image/png'
  );

  // 2. Build Structured PortableText Body
  const article4Body = [
    makeBlock(
      'When hospitality uniforms are discussed, attention usually gravitated first toward the public-facing departments: front desk reception, guest relations, signature dining rooms, executive chefs, and concierge bell teams.'
    ),
    makeBlock(
      'Housekeeping often enters the conversation as an afterthought. And that remains one of the most widespread miscalculations in luxury hospitality uniform design.'
    ),
    makeBlock(
      'While housekeeping teams may operate outside the immediate guest spotlight, they represent the most physically active, operationally critical department within any hotel or resort. Their attire must perform continuously through repetitive bending, reaching, lifting, kneeling, corridor navigation, and shifting micro-climates throughout grueling 8-hour shifts.'
    ),
    makeBlock(
      'For this reason, a housekeeping uniform should never be treated as a generic catalog tunic and trousers. It is a piece of mission-critical working equipment.'
    ),

    makeHeading('The Department That Moves the Most Deserves Better Design', 'h2'),
    makeBlock(
      'A housekeeping uniform must accommodate biomechanical movements entirely distinct from those of a static front office receptionist or restaurant sommelier. Staff repeatedly stretch upward to make king-sized beds, squat to clean low bathroom vanities, push heavy linen carts, and transition across stairs and service corridors.'
    ),
    makeBlock(
      'Under these intensive physical demands, flawed garment construction becomes instantly apparent. A tunic that appears sleek on a static mannequin can chafe, ride up, or rip at the armscye after hundreds of daily reaches.'
    ),
    makeBullet('ensuring zero shoulder tension or binding during upward reaching.', 'Armhole & Sleeve Pitch:'),
    makeBullet('providing discreet coverage when bending or kneeling beside low furnishings.', 'Back Hemline & Side Slits:'),
    makeBullet('incorporating high-recovery mechanical stretch fibers that bounce back without sagging.', 'Textile Elasticity:'),
    makeBullet('flat-felled seams that eliminate skin friction during humid, high-activity shifts.', 'Frictionless Seam Mapping:'),

    makeHeading('Fabric Performance Must Precede Appearance', 'h2'),
    makeBlock(
      'Housekeeping garments undergo far more rigorous and frequent washing cycles than front-of-house suiting. This reality demands an uncompromising textile specification.'
    ),
    makeBlock(
      'Fabrics must maintain crisp dimensional stability, colorfastness, and surface smooth texture across continuous 60°C to 75°C industrial wash and sanitization cycles. They must actively resist creasing, shed stains with ease, and dry quickly without trapping perspiration.'
    ),
    makeBlock(
      'Furthermore, breathability is paramount. Housekeeping professionals constantly transition between climate-controlled guest suites, warm service corridors, steamy laundry bays, service elevators, and open-air resort balconies. The fabric must breathe effortlessly across these contrasting thermal environments.'
    ),
    makeBlockquote('A beautiful fabric that cannot survive the operational cycle is not a luxury fabric. It is simply the wrong fabric.'),

    // Inline image: Original LinkedIn Graphic
    {
      _type: 'image',
      _key: `inline_img_${key()}`,
      asset: {
        _type: 'reference',
        _ref: origAsset._id,
      },
      alt: 'The Most Overlooked Uniform in Hospitality: Housekeeping - Article editorial graphic by Burçak Yarın for Klever Textile',
      caption: 'Original LinkedIn Editorial: "Why housekeeping uniforms deserve more attention — and how thoughtful design makes a real difference" by Burçak Yarın.',
    },

    makeHeading('Pockets Are Not Decoration: Utility-First Ergonomics', 'h2'),
    makeBlock(
      'Few tailoring details reveal the chasm between superficial fashion and authentic operational uniform design as sharply as pocket engineering.'
    ),
    makeBlock(
      'Housekeeping staff require instant access to master keycards, guest amenity cards, pens, inspection tablets, clean microfiber gloves, and compact service tools. However, haphazardly stitching bulky exterior pockets onto a tunic is rarely the solution.'
    ),
    makeBullet('positioned precisely at natural finger-drop level to prevent awkward torso bending.', 'Natural Entry Angle:'),
    makeBullet('reinforced with interior bartacks and double-needle stitching to prevent seam blowout.', 'Reinforced Load Distribution:'),
    makeBullet('engineered to keep electronic devices upright and snug against the hip rather than swinging.', 'Device-Specific Depth:'),
    makeBlock(
      'When pockets are thoughtfully integrated, staff work faster and with greater dignity, without unsightly bulging that compromises the garment’s tailored silhouette.'
    ),

    makeHeading('Housekeeping Must Still Belong to the Architecture', 'h2'),
    makeBlock(
      'Functionality does not require settling for drab, institutional scrubs. The housekeeping brigade is an inseparable component of the hotel’s visual narrative. When a guest encounters a room attendant in a corridor, that brief interaction should reinforce five-star luxury.'
    ),
    makeBlock(
      'A sun-washed coastal resort calls for soft mineral tones, breathable stone-washed linens, and gentle drapery. A sleek metropolitan business hotel benefits from crisp architectural lines, concealed plackets, and muted taupe or charcoal palettes. A boutique heritage palace can incorporate subtle regional micro-details or tonal piping inspired by historic masonry.'
    ),
    makeBlock(
      'The objective is never to create theatrical costumes, but to ensure that the hardworking team feels proud, respected, and visually unified with the property’s architectural essence.'
    ),

    makeHeading('Quiet Luxury Must Include the Back of House', 'h2'),
    makeBlock(
      'Luxury hospitality brands frequently pride themselves on holistic brand storytelling and meticulous attention to detail. Yet authentic design consistency cannot stop at the reception desk.'
    ),
    makeBlock(
      'A five-star property cannot credibly claim a seamless luxury guest journey if its housekeeping teams are relegated to cheap, scratchy polyester catalog apparel. Thoughtful design in the back of house directly improves staff morale, reduces employee turnover, and guarantees that the brand looks polished from every angle.'
    ),

    makeHeading('Bespoke Hospitality Uniform Design by Klever Textile', 'h2'),
    makeParagraphWithLinks([
      { text: 'At Klever Textile, founder and designer ' },
      { text: 'Burçak Yarın', marks: ['strong'] },
      { text: ' develops complete departmental uniform collections through an integrated 7-stage workflow: Analysis → Movement Mapping → Concept → Fabric Engineering → Prototyping → On-Site Operational Testing → Full Production Rollout. Explore our ' },
      { text: 'Klever bespoke housekeeping & hospitality collections', href: 'https://www.klevertextile.com/#products', marks: ['strong'] },
      { text: ', inspect our ' },
      { text: 'luxury hotel and resort portfolio', href: 'https://www.klevertextile.com/#ref', marks: ['strong'] },
      { text: ', or learn about our ' },
      { text: 'atelier production and testing methodology', href: 'https://www.klevertextile.com/#info', marks: ['strong'] },
      { text: ' in Türkiye.' },
    ]),
    makeParagraphWithLinks([
      { text: 'Ready to elevate your property’s operational staff apparel? ' },
      { text: 'Contact Klever Textile', href: 'https://www.klevertextile.com/#contact', marks: ['strong'] },
      { text: ' to begin a bespoke uniform consultation centered around your team’s movement, climate, and architectural identity.' },
    ]),
  ];

  const post4 = {
    _id: 'post-luxury-hotel-housekeeping-uniform-design',
    _type: 'post',
    title: 'The Most Overlooked Uniform in Hospitality: Housekeeping',
    slug: {
      _type: 'slug',
      current: 'luxury-hotel-housekeeping-uniform-design',
    },
    publishedAt: new Date().toISOString(),
    author: {
      _type: 'reference',
      _ref: 'author-burcak-yarin',
    },
    categories: [
      {
        _key: key(),
        _type: 'reference',
        _ref: 'category-sector',
      },
      {
        _key: key(),
        _type: 'reference',
        _ref: 'category-fabric',
      },
    ],
    mainImage: {
      _type: 'image',
      asset: {
        _type: 'reference',
        _ref: coverAsset._id,
      },
      alt: 'Luxury hotel housekeeping professional in tailored ergonomic tunic in sunlit bedroom suite',
      caption: 'Thoughtful housekeeping uniform design: uniting ergonomic movement, wash durability, and quiet luxury.',
    },
    seo: {
      _type: 'seo',
      metaTitle: 'Housekeeping Uniform Design: Movement & Durability | Klever',
      metaDescription:
        'Discover why luxury hotel housekeeping uniforms demand ergonomic movement mapping, high-wash durability, and architectural design alignment.',
      metaKeywords: [
        'housekeeping uniform design',
        'luxury hotel housekeeping uniforms',
        'hotel housekeeping attire',
        'ergonomic housekeeping uniforms',
        'durable workwear hospitality',
        'movement mapping uniform design',
        'hotel housekeeping tunics',
        'Burçak Yarın',
        'Klever Textile',
      ],
      ogImage: {
        _type: 'image',
        asset: {
          _type: 'reference',
          _ref: coverAsset._id,
        },
      },
    },
    body: article4Body,
  };

  await client.createOrReplace(post4);
  console.log('✅ Article 4 successfully created/updated in Sanity: post-luxury-hotel-housekeeping-uniform-design');
}

main().catch((err) => {
  console.error('❌ Failed to publish Article 4:', err);
  process.exit(1);
});
