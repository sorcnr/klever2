import { createClient } from '@sanity/client';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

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
  // spans: array of { text, marks?: string[], href?: string }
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

async function uploadImage(filePath, filename) {
  console.log(`📤 Uploading image asset: ${filename} from ${filePath}`);
  const stream = fs.createReadStream(filePath);
  const asset = await client.assets.upload('image', stream, {
    filename,
    contentType: 'image/png',
  });
  console.log(`✅ Asset uploaded: ${asset._id}`);
  return asset;
}

async function main() {
  console.log('🚀 Starting article and author publish to Sanity...');

  // 1. Author: Burçak Yarın
  console.log('👤 Processing author: Burçak Yarın...');
  const avatarPath = path.join(rootDir, 'src', 'img', 'burcak-avatar.jpg');
  let authorImageAssetId = null;

  if (fs.existsSync(avatarPath)) {
    const avatarStream = fs.createReadStream(avatarPath);
    const avatarAsset = await client.assets.upload('image', avatarStream, {
      filename: 'burcak-yarin-avatar.jpg',
      contentType: 'image/jpeg',
    });
    authorImageAssetId = avatarAsset._id;
  }

  const authorDoc = {
    _id: 'author-burcak-yarin',
    _type: 'author',
    name: 'Burçak Yarın',
    slug: {
      _type: 'slug',
      current: 'burcak-yarin',
    },
    bio: [
      makeBlock(
        'Founder & CEO at Klever Textile. Hospitality uniform designer specializing in bespoke staff attire for luxury hotels, resorts, and fine-dining restaurants across the Mediterranean and Middle East.'
      ),
    ],
    ...(authorImageAssetId && {
      image: {
        _type: 'image',
        asset: {
          _type: 'reference',
          _ref: authorImageAssetId,
        },
      },
    }),
  };

  await client.createOrReplace(authorDoc);
  console.log('✅ Author document created/updated: author-burcak-yarin');

  // 2. Upload Article Images
  const img1Path = '/tmp/img1.png';
  const img2Path = '/tmp/img2.png';

  const asset1 = await uploadImage(img1Path, 'hospitality-uniform-design-decisions-klever.png');
  const asset2 = await uploadImage(img2Path, 'hospitality-uniform-design-beauty-and-performance.png');

  // 3. Prepare Article 1: The Logic Behind Every Hospitality Uniform Design Decision
  console.log('📝 Assembling Article 1: The Logic Behind Every Hospitality Uniform Design Decision...');
  const article1Body = [
    makeBlock(
      'A successful hospitality uniform is not designed only to look elegant. It must support staff movement, respond to the climate, reflect the property’s brand identity, and maintain its appearance throughout demanding daily operations.'
    ),
    makeBlock(
      'In hotels, resorts, and restaurants, seemingly small uniform details directly influence staff comfort, service speed, workplace safety, and the guest’s perception of the brand. Professional hospitality uniform design brings together aesthetics, operational requirements, and guest experience.'
    ),
    makeBlock('Below are five essential design decisions that must be considered when developing uniforms for hospitality teams.'),

    makeHeading('1. Why Not Every Linen Fabric Is Suitable for Hot Climates', 'h2'),
    makeBlock(
      'Linen is commonly associated with summer and warm-weather apparel due to its natural breathability and textured organic feel. However, not every linen fabric performs equally well in a luxury hospitality environment.'
    ),
    makeBlock(
      'Heavy linen constructions can trap body heat, feel uncomfortably stiff during long shifts, and wrinkle excessively within minutes of wear. For luxury hotels and resorts in warm destinations such as Dubai, Abu Dhabi, the Mediterranean, and the wider Middle East, fabric selection must balance crisp visual structure with thermal regulation.'
    ),
    makeBullet('determines whether the weave drapes effortlessly or traps heat.', 'Fabric Weight (GSM):'),
    makeBullet('open-pore weaves allow continuous air circulation during movement.', 'Air Permeability:'),
    makeBullet('preventing the crumpled look after hours of seated or active service.', 'Crease Resistance:'),
    makeBullet('drawing perspiration away from the skin in humid resort settings.', 'Moisture Management:'),
    makeBullet('withstanding high-temperature industrial laundry cycles without shrinking.', 'Laundering Durability:'),
    makeBlock(
      'High-grade blends containing long-staple linen, combed cotton, and technical viscose frequently deliver the ideal equilibrium—providing the natural elegance of linen with the resilience and soft touch required for five-star service operations.'
    ),

    makeHeading('2. How Pocket Placement Directly Affects Service Ergonomics', 'h2'),
    makeBlock(
      'Pocket placement is one of the most underestimated elements in hotel and restaurant uniform design. Service staff continuously carry essentials such as order tablets, payment terminals, pens, keycards, and service tools.'
    ),
    makeBlock(
      'When pockets are placed too low, staff must bend or interrupt fluid service posture to access their equipment. When pockets are too high, narrow, or shallow, items create unsightly bulges that ruin the uniform’s silhouette and risk falling out while serving guests.'
    ),
    makeBullet('accommodating natural reach without awkward bending.', 'Natural Hand Position:'),
    makeBullet('shaping compartments around real service tools rather than arbitrary dimensions.', 'Tool-Specific Geometry:'),
    makeBullet('distributing weight evenly across the waist or hips to prevent strain.', 'Weight Distribution:'),
    makeBullet('reinforcing corners with bartack stitching to prevent tearing during high-turnover shifts.', 'Structural Reinforcement:'),
    makeBlockquote('In operational uniform design, a pocket is never merely a decorative trim—it is an integral tool in the employee’s working system.'),

    makeHeading('3. Why Chef Aprons Must Not Extend Far Below the Knee', 'h2'),
    makeBlock(
      'Chef aprons must guarantee safety and cleanliness without impeding physical movement. Aprons that drape far below the knee restrict rapid walking, squatting, and direction changes in active commercial kitchens. They also touch wet floors and kitchen stations more frequently, compromising hygiene.'
    ),
    makeBlock(
      'For commercial culinary teams, a knee-length or slightly above-knee silhouette provides the optimal balance between splash protection, mobility, and heat dissipation. Furthermore, apron requirements differ across kitchen departments: pastry chefs working in temperature-controlled ateliers need different protective coverage than line cooks managing open flames.'
    ),

    makeHeading('4. Which Departments Face Greater Risks with Light-Colored Uniforms?', 'h2'),
    makeBlock(
      'Pale, cream, and off-white uniforms evoke sophisticated resort luxury, light, and serenity. However, their deployment across high-contact hospitality departments requires extreme caution.'
    ),
    makeBlock(
      'Food and beverage service, housekeeping, and culinary teams face relentless exposure to red wine, coffee, cleaning solvents, and food stains. Unless paired with specialized fluorocarbon-free stain-repellent finishes, light garments quickly accumulate visible wear.'
    ),
    makeBlock(
      'A strategic color architecture assigns immaculate light neutrals to front-of-house, guest relations, reception, and wellness spa staff, while providing darker, tone-matched, or micro-patterned garments to active operations teams.'
    ),

    makeHeading('5. Why Metal Hardware Should Be Used with Restraint in Luxury Projects', 'h2'),
    makeBlock(
      'Metallic buttons, heavy brass buckles, and decorative zippers are frequently introduced to signal luxury. Yet in operational practice, excessive metal hardware can backfire.'
    ),
    makeBullet('retaining intense heat when outdoor staff work under direct sunlight.', 'Heat Conductivity:'),
    makeBullet('producing distracting clicking noises against counters, trays, and cutlery.', 'Acoustic Disruption:'),
    makeBullet('scratching guest luggage, luxury furniture, or vehicle leather in valet services.', 'Surface Abrasion:'),
    makeBullet('damaging other delicate textiles inside industrial laundry tumblers.', 'Laundry Hazards:'),
    makeBlock(
      'Contemporary luxury hospitality design embraces understated refinement. Clean tailoring, concealed closures, and premium fabric drape convey high status far more effectively than superfluous hardware.'
    ),

    makeHeading('Connecting Brand Identity, Staff Performance, and Guest Experience', 'h2'),
    makeBlock(
      'The strongest hospitality uniform collections thrive at the intersection of three pillars: Brand Identity (reflecting hotel architecture and interior aesthetics), Staff Performance (ensuring ergonomic ease and thermal comfort), and Guest Experience (instilling trust and visual harmony).'
    ),
    makeBlock(
      'When uniform development begins with holistic property analysis rather than hasty fabric buying, the resulting collection enhances staff pride and elevates the guest’s journey from arrival to departure.'
    ),

    makeHeading('Bespoke Hospitality Uniform Design by Burçak Yarın', 'h2'),
    makeParagraphWithLinks([
      { text: 'At Klever Textile, founder and uniform designer ' },
      { text: 'Burçak Yarın', marks: ['strong'] },
      { text: ' develops complete bespoke apparel collections for luxury hotels, resorts, and Michelin-starred restaurants. Explore our curated ' },
      { text: 'Klever bespoke uniform collections', href: 'https://www.klevertextile.com/#products', marks: ['strong'] },
      { text: ', inspect our ' },
      { text: 'luxury hotel and resort portfolio', href: 'https://www.klevertextile.com/#ref', marks: ['strong'] },
      { text: ', or learn about our ' },
      { text: 'design atelier and production heritage', href: 'https://www.klevertextile.com/#info', marks: ['strong'] },
      { text: ' in Türkiye.' },
    ]),
    makeParagraphWithLinks([
      { text: 'Planning an upcoming hotel opening or collection redesign? ' },
      { text: 'Contact our hospitality uniform design studio', href: 'https://www.klevertextile.com/#contact', marks: ['strong'] },
      { text: ' to discuss tailoring a collection built around your property’s brand, climate, and operational standards.' },
    ]),
  ];

  const post1 = {
    _id: 'post-hospitality-uniform-design-decisions',
    _type: 'post',
    title: 'The Logic Behind Every Hospitality Uniform Design Decision',
    slug: {
      _type: 'slug',
      current: 'hospitality-uniform-design-decisions',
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
        _ref: asset1._id,
      },
      alt: 'Strategic hospitality uniform design and bespoke hotel staff attire by Burçak Yarın for Klever Textile',
      caption: 'Strategic uniform design balances aesthetic luxury with day-long operational functionality.',
    },
    seo: {
      _type: 'seo',
      metaTitle: 'Hospitality Uniform Design: 5 Strategic Decisions | Klever',
      metaDescription:
        'Explore 5 essential hospitality uniform design decisions—from climate-smart linen blends to pocket ergonomics—balancing luxury aesthetics and staff movement.',
      metaKeywords: [
        'hospitality uniform design',
        'luxury hotel uniforms',
        'hotel staff attire',
        'linen uniform fabrics',
        'chef apron design',
        'pocket ergonomics',
        'Burçak Yarın',
        'Klever Textile',
      ],
      ogImage: {
        _type: 'image',
        asset: {
          _type: 'reference',
          _ref: asset1._id,
        },
      },
    },
    body: article1Body,
  };

  await client.createOrReplace(post1);
  console.log('✅ Article 1 created/updated: post-hospitality-uniform-design-decisions');

  // 4. Prepare Article 2: Hospitality Uniform Design: Where Beauty Meets Performance
  console.log('📝 Assembling Article 2: Hospitality Uniform Design: Where Beauty Meets Performance...');
  const article2Body = [
    makeBlock(
      'A hospitality uniform can look exceptional on a presentation board and still fall short during active service. In luxury hotels, resorts, and restaurants, visual impact sets the tone: a uniform communicates the character and caliber of the property before staff utter a single word.'
    ),
    makeBlock(
      'However, appearance is only one dimension of successful hospitality attire. A uniform must also respond to the climate, support repeated movement, remain comfortable throughout grueling shifts, and withstand commercial laundering.'
    ),
    makeBlockquote('The strongest hospitality uniforms do not force properties to choose between beauty and performance. They bring both together effortlessly.'),

    makeHeading('Hospitality Uniforms Are Part of the Complete Guest Experience', 'h2'),
    makeBlock(
      'Guests do not experience a luxury brand solely through architecture, curated interiors, or branding collateral. They experience it through the people representing the property.'
    ),
    makeBlock(
      'The silhouette of a concierge, the tailoring of a sommelier, and the breathable textures worn by beachside team members all establish the property’s ambiance. Thoughtfully designed apparel builds visual harmony between staff, architecture, and interior design.'
    ),
    makeBlock(
      'For this reason, hotel uniforms cannot be treated as off-the-rack commodities selected at the final stage of opening. They are integral to the guest experience from day one.'
    ),

    makeHeading('Why Visual Impact Alone Is Never Enough', 'h2'),
    makeBlock(
      'A garment may photograph beautifully during initial fittings but fail during an eight-hour shift. This occurs when decisions are driven by static mood boards rather than service realities. Before commissioning a uniform collection, key operational questions must be answered:'
    ),
    makeBullet('How many hours will staff continuously wear each garment?', 'Shift Duration:'),
    makeBullet('What repetitive bending, reaching, and carrying are required?', 'Biomechanical Movement:'),
    makeBullet('Will teams transition between air conditioning and outdoor heat?', 'Microclimates:'),
    makeBullet('How will fibers withstand daily 60°C+ industrial wash cycles?', 'Laundering Endurance:'),
    makeBullet('Are pockets ergonomically mapped to POS terminals and keys?', 'Utility Integration:'),
    makeBullet('Can patterns scale gracefully across global size ranges?', 'Pattern Grading:'),
    makeBullet('Can replenishment garments be ordered seamlessly 18 months post-launch?', 'Supply Chain Continuity:'),

    makeHeading('Designing for Real Departmental Operations', 'h2'),
    makeBlock(
      'Each hospitality department possesses unique physical demands. A monolithic, single-fabric approach inevitably leads to operational friction.'
    ),
    makeHeading('Restaurant and Service Uniforms', 'h3'),
    makeBlock(
      'Waiters and sommeliers repeatedly reach, twist, carry heavy trays, and move between bustling kitchens and refined dining rooms. Garments must incorporate gussets and flex zones around the shoulders and back. Pockets must support bill holders, order devices, and wine openers without sagging or distorting the jacket lines.'
    ),
    makeHeading('Front Office and Concierge Uniforms', 'h3'),
    makeBlock(
      'Front desk teams and hostesses spend long hours on their feet welcoming guests. While their attire demands sharp structural tailoring, garments must never feel constricting around the waist, collar, or armholes. High-twist stretch wool and crease-resistant cottons maintain a pristine silhouette from morning check-in to late night.'
    ),
    makeHeading('Chef and Kitchen Brigade Uniforms', 'h3'),
    makeBlock(
      'Commercial kitchens generate intense heat, steam, and splatter hazards. Chef coats must feature strategically placed ventilation panels, lightweight breathable cottons, and heat-resistant fastenings. Superfluous trims that trap grease or complicate sterilization have no place in a professional kitchen.'
    ),
    makeHeading('Beach and Resort Uniforms', 'h3'),
    makeBlock(
      'Outdoor teams endure direct sunlight, high humidity, and sea breezes. Heavy unbreathable fabrics quickly become damp and transparent. High-performance resort collections utilize fast-drying, UV-shielded linen and cotton blends that look casual yet impeccably tailored.'
    ),

    makeHeading('Climate-Conscious Uniform Engineering for Warm Destinations', 'h2'),
    makeBlock(
      'Climate is never a secondary consideration—it dictates the entire garment specification. Properties in Dubai, Abu Dhabi, Doha, and the Mediterranean require tailored garments with unlined construction, moisture-wicking pocketing, and open-weave structures that allow continuous air circulation.'
    ),
    makeBlock(
      'Two fabrics labeled "linen blend" can perform completely differently depending on weave density, yarn twist, finishing treatments, and weight. Sourcing must always be tailored to the exact microclimate of the hotel.'
    ),

    makeHeading('Translating Architecture and Interiors into Wearable Identity', 'h2'),
    makeBlock(
      'Functionality does not mean settling for boring or generic uniforms. Bespoke uniform design translates the hotel’s architectural geometry and interior materials into refined sartorial details—such as lapel cuts inspired by facade angles, color palettes drawn from local stone, and textures that echo custom upholstery.'
    ),

    makeHeading('The Operational Lifecycle: Replenishment & Supply Chain Consistency', 'h2'),
    makeBlock(
      'A hospitality uniform program does not end at delivery. High turnover, seasonal staffing, and sizing variations require ongoing support. Klever Textile provides comprehensive supply chain management: permanent pattern archives, rapid repeat production in Türkiye, strict color-batch consistency, and international logistics.'
    ),

    makeHeading('Bespoke Hospitality Uniform Design by Klever Textile', 'h2'),
    makeParagraphWithLinks([
      { text: 'Klever Textile develops custom uniform collections for luxury hotels, resorts, restaurants, and beach clubs worldwide. Discover our specialized ' },
      { text: 'custom hospitality uniform design', href: 'https://www.klevertextile.com/#products', marks: ['strong'] },
      { text: ' services, view our ' },
      { text: 'hotel and resort uniform collections', href: 'https://www.klevertextile.com/#ref', marks: ['strong'] },
      { text: ', and explore our ' },
      { text: 'uniform production and delivery', href: 'https://www.klevertextile.com/#info', marks: ['strong'] },
      { text: ' capabilities.' },
    ]),
    makeParagraphWithLinks([
      { text: 'Planning a new luxury property or refreshing your brand identity? ' },
      { text: 'Contact Klever Textile', href: 'https://www.klevertextile.com/#contact', marks: ['strong'] },
      { text: ' to schedule a design consultation with our founder and creative team.' },
    ]),
  ];

  const post2 = {
    _id: 'post-hospitality-uniform-design-beauty-performance',
    _type: 'post',
    title: 'Hospitality Uniform Design: Where Beauty Meets Performance',
    slug: {
      _type: 'slug',
      current: 'hospitality-uniform-design-beauty-performance',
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
        _ref: asset2._id,
      },
      alt: 'Minimal futuristic hospitality uniform designed for climate, movement and hotel operations by Klever Textile',
      caption: 'Great uniform design supports climate, movement and operations.',
    },
    seo: {
      _type: 'seo',
      metaTitle: 'Hospitality Uniform Design: Beauty Meets Performance | Klever',
      metaDescription:
        'Discover how effective hospitality uniform design combines brand identity, climate, movement and operational performance for hotels, resorts and restaurants.',
      metaKeywords: [
        'Hospitality uniform design',
        'Hotel uniform design',
        'Luxury hospitality uniforms',
        'Custom hotel uniforms',
        'Resort uniform design',
        'Restaurant uniform design',
        'Functional staff uniforms',
        'Hospitality uniform manufacturer',
        'Bespoke hospitality uniforms',
        'Burçak Yarın',
      ],
      ogImage: {
        _type: 'image',
        asset: {
          _type: 'reference',
          _ref: asset2._id,
        },
      },
    },
    body: article2Body,
  };

  await client.createOrReplace(post2);
  console.log('✅ Article 2 created/updated: post-hospitality-uniform-design-beauty-performance');

  console.log('🎉 All assets, author, and articles successfully published to Sanity!');
}

main().catch((err) => {
  console.error('❌ Failed to publish to Sanity:', err);
  process.exit(1);
});
