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
  console.log('🚀 Publishing Article 3 to Sanity CMS...');

  // 1. Upload Cover Image (16:9) and Original LinkedIn Asset
  const cover16x9Path =
    '/Users/burcakyarin/.gemini/antigravity/brain/4d8e89a7-bb9a-47e6-beed-5ae2fbe8fd12/hospitality_uniform_interior_1789988749544.jpg';
  const origLinkedInPath = '/tmp/img3_orig.png';

  const coverAsset = await uploadImage(
    cover16x9Path,
    'hospitality-uniforms-interior-design-cover-16x9.jpg',
    'image/jpeg'
  );

  const origAsset = await uploadImage(
    origLinkedInPath,
    'why-hospitality-uniforms-should-be-designed-with-the-interior-original.png',
    'image/png'
  );

  // 2. Build Structured PortableText Body
  const article3Body = [
    makeBlock(
      'The design of a space does not end at the door. It continues moving through the people inside it.'
    ),
    makeBlock(
      'When a luxury hotel or restaurant is conceived, very little is left to chance. The texture of the travertine stone, the warm grain of architectural timber, the color temperature of the concealed lighting, bespoke furniture contours, background acoustics, and curated spatial scents are meticulously harmonized to evoke a precise emotional atmosphere.'
    ),
    makeBlock(
      'And yet, one of the most visible design elements circulating through that environment for hours every day is still frequently treated as an afterthought in the final procurement phase: the staff uniform. In modern hospitality, however, a uniform is not merely workwear. It is the living, moving layer of the interior.'
    ),

    makeHeading('Hospitality Design Is No Longer Only About Visual Spectacle', 'h2'),
    makeBlock(
      'The definition of luxury is undergoing a profound evolution. Contemporary hospitality has pivoted away from gold-plated spectacle toward tactile, emotionally resonant, contextual, and experience-led environments. The current lexicon of luxury hospitality—quiet luxury, design-to-feel, hyper-local storytelling, biophilic architecture, material honesty, and sensory branding—reflects this shift.'
    ),
    makeBlock(
      'Modern guests no longer simply seek to view an opulent space; they seek to feel a sense of belonging and tranquility. In 2026, multisensory hospitality design and hyper-local materials have taken center stage. Within this refined framework, treating staff apparel as an isolated purchasing decision is no longer tenable.'
    ),

    makeHeading('If the Interior Tells One Story, the Uniform Should Not Tell Another', 'h2'),
    makeBlock(
      'Imagine a Mediterranean sanctuary resort conceived with sun-bleached limestone, earthy lime plaster, raw linen drapery, and ancient olive groves. Now place a service attendant in the center of that sanctuary wearing an off-the-rack, stiff, shiny polyester black-and-white uniform.'
    ),
    makeBlock(
      'Technically, the employee is clothed. Visually and emotionally, however, the architectural narrative is fractured. Guests experience spatial design as a unified continuum. A bespoke uniform collection cannot be created by simply placing a logo onto a standard template; it must actively interpret and reflect:'
    ),
    makeBullet('aligning garment silhouettes with structural lines and proportions.', 'Architectural Language:'),
    makeBullet('echoing tactile finishes such as raw stone, untreated wood, and woven textiles.', 'Material Palette:'),
    makeBullet('selecting dyes that maintain rich, true hues under both natural sunlight and dim evening lighting.', 'Lighting Temperature:'),
    makeBullet('ensuring garments breathe effortlessly under regional heat and humidity.', 'Climate & Micro-Environment:'),
    makeBullet('balancing unobtrusive elegance with effortless physical motion during service.', 'Service Rituals & Ergonomics:'),

    // Inline image: Original LinkedIn Graphic
    {
      _type: 'image',
      _key: `inline_img_${key()}`,
      asset: {
        _type: 'reference',
        _ref: origAsset._id,
      },
      alt: 'Why Hospitality Uniforms Should Be Designed With the Interior - Editorial infographic by Burçak Yarın for Klever Textile',
      caption: 'Original LinkedIn Editorial: "If the interior tells one story, the uniform should not tell another" — Designed to belong by Burçak Yarın.',
    },

    makeHeading('The Uniform Is the Moving Layer of the Interior', 'h2'),
    makeBlock(
      'A sculptural reception desk remains anchored in place. A lighting fixture stays mounted to the ceiling. An artwork hangs serenely on its wall. But people move. Staff glide from the arrival portico to the sunlit lobby, from indoor dining rooms to outdoor sunset terraces, and from quiet guest corridors into private suites.'
    ),
    makeBlock(
      'This fluidity makes uniforms the single most dynamic design layer within a hotel. A guest perceives the receptionist against the marble lobby backdrop; the sommelier is seen within the warm lighting of the dining room; housekeeping teams move amid bedroom linens and tactile wall finishes.'
    ),
    makeBlockquote('When designed with intention, hospitality staff do not appear to have been placed into an environment afterwards. They belong to it naturally.'),

    makeHeading('Quiet Luxury: Restraint Over Ostentation', 'h2'),
    makeBlock(
      'Quiet luxury resonates deeply in hospitality because true elegance is communicated through texture, proportion, seam geometry, and sensory drape rather than loud branding. Looking premium does not require conspicuous embroidery, shiny brass hardware, or oversized logos.'
    ),
    makeBlock(
      'Luxury is recognized in restraint: a subtly sculpted stand collar borrowed from facade contours, tonal micro-stitching, matte natural horn buttons, or the graceful drape of a high-twist wool-linen blend. Understated tailoring communicates five-star prestige far more effectively than superfluous embellishment.'
    ),

    makeHeading('Hyper-Local Storytelling: Context Without Caricature', 'h2'),
    makeBlock(
      'The era of cookie-cutter corporate hotel uniforms duplicated across every global city is ending. Hyper-localization—celebrating regional craftsmanship, native fibers, and culturally rooted motifs—has become paramount.'
    ),
    makeBlock(
      'However, there is an essential boundary: referencing regional culture does not mean creating a costume. Traditional motifs need not be crudely printed across a tunic. Instead, the geometric rhythm of regional masonry can inspire a jacket’s asymmetric cut; the earth pigments of local ceramics can define the color palette; the functional folds of traditional workwear can be abstracted into contemporary ergonomic trousers. The result is contextual, dignified, and authentic.'
    ),

    makeHeading('Biophilic Uniform Design: More Than Greenery', 'h2'),
    makeBlock(
      'Biophilic design encompasses far more than indoor foliage. It honors the human connection to nature through organic textures, air-permeable weaves, matte surfaces, and natural earth dyes. When a resort architecture is built on biophilic tenets, its uniform program must carry that philosophy forward through breathable cotton-linen textiles, relaxed tailoring, and tactile surfaces that feel soothing against the skin.'
    ),

    makeHeading('Sensory Branding Becomes Complete When People Enter the Picture', 'h2'),
    makeBlock(
      'At industry forums such as HD Expo 2026, multisensory design has taken center stage as a strategic brand pillar—weaving scent, acoustic design, lighting temperature, and physical touch into one seamless identity.'
    ),
    makeBlock(
      'Within that holistic system, the uniform is the most intimate tactile touchpoint between guest and brand. When a concierge offers assistance or a server pours wine, the brand ceases to be an abstract concept. It becomes a personal, human interaction.'
    ),

    makeHeading('Bespoke Hospitality Uniform Design by Klever Textile', 'h2'),
    makeParagraphWithLinks([
      { text: 'At Klever Textile, founder and designer ' },
      { text: 'Burçak Yarın', marks: ['strong'] },
      { text: ' engineers bespoke uniform collections that harmonize intimately with property architecture and interior design. Discover our ' },
      { text: 'custom hospitality uniform collections', href: 'https://www.klevertextile.com/#products', marks: ['strong'] },
      { text: ', inspect our ' },
      { text: 'luxury hotel and resort portfolio', href: 'https://www.klevertextile.com/#ref', marks: ['strong'] },
      { text: ', and learn about our ' },
      { text: 'atelier craftsmanship and manufacturing heritage', href: 'https://www.klevertextile.com/#info', marks: ['strong'] },
      { text: ' in Türkiye.' },
    ]),
    makeParagraphWithLinks([
      { text: 'Are you opening a new luxury property or reimagining your spatial identity? ' },
      { text: 'Contact Klever Textile', href: 'https://www.klevertextile.com/#contact', marks: ['strong'] },
      { text: ' to begin a bespoke uniform design consultation tailored to your space.' },
    ]),
  ];

  const post3 = {
    _id: 'post-hospitality-uniforms-interior-design',
    _type: 'post',
    title: 'Why Hospitality Uniforms Should Be Designed With the Interior',
    slug: {
      _type: 'slug',
      current: 'hospitality-uniforms-interior-design',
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
        _ref: 'category-trends',
      },
    ],
    mainImage: {
      _type: 'image',
      asset: {
        _type: 'reference',
        _ref: coverAsset._id,
      },
      alt: 'Luxury biophilic hotel reception and dining space where bespoke staff uniforms harmonize with travertine stone and natural oak',
      caption: 'Why hospitality uniforms should be designed with the interior: harmonizing staff attire with architecture and sensory branding.',
    },
    seo: {
      _type: 'seo',
      metaTitle: 'Hospitality Uniforms & Interior Design Harmony | Klever',
      metaDescription:
        'Discover why luxury hospitality uniforms must be designed with the interior—connecting biophilic architecture, quiet luxury, and sensory guest experiences.',
      metaKeywords: [
        'hospitality uniform design',
        'hotel interior design uniforms',
        'quiet luxury hotel uniforms',
        'biophilic uniform design',
        'sensory branding hospitality',
        'hyper-local hotel uniforms',
        'bespoke staff attire',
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
    body: article3Body,
  };

  await client.createOrReplace(post3);
  console.log('✅ Article 3 successfully created/updated in Sanity: post-hospitality-uniforms-interior-design');
}

main().catch((err) => {
  console.error('❌ Failed to publish Article 3:', err);
  process.exit(1);
});
