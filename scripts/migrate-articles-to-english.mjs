import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

// Read SANITY_API_TOKEN from .env
const envPath = path.join(rootDir, '.env');
let sanityToken = process.env.SANITY_API_TOKEN;
if (!sanityToken && fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  const match = envContent.match(/SANITY_API_TOKEN\s*=\s*['"]?([^'"]+)['"]?/);
  if (match) sanityToken = match[1].trim();
}

if (!sanityToken) {
  console.error('❌ SANITY_API_TOKEN not found in environment or .env');
  process.exit(1);
}

const PROJECT_ID = 'bsdd39m4';
const DATASET = 'production';
const API_VERSION = '2023-05-03';
const MUTATION_URL = `https://${PROJECT_ID}.api.sanity.io/v${API_VERSION}/data/mutate/${DATASET}`;

// Helpers to construct PortableText blocks cleanly
function makeBlock(text, style = 'normal', marks = []) {
  return {
    _key: Math.random().toString(36).substring(2, 11),
    _type: 'block',
    style,
    markDefs: [],
    children: [
      {
        _key: Math.random().toString(36).substring(2, 11),
        _type: 'span',
        text,
        marks,
      },
    ],
  };
}

function makeBlockWithLink(beforeText, linkText, linkHref, afterText, style = 'normal') {
  const linkKey = 'lnk_' + Math.random().toString(36).substring(2, 8);
  return {
    _key: Math.random().toString(36).substring(2, 11),
    _type: 'block',
    style,
    markDefs: [
      {
        _key: linkKey,
        _type: 'link',
        href: linkHref,
      },
    ],
    children: [
      {
        _key: Math.random().toString(36).substring(2, 11),
        _type: 'span',
        text: beforeText,
        marks: [],
      },
      {
        _key: Math.random().toString(36).substring(2, 11),
        _type: 'span',
        text: linkText,
        marks: [linkKey, 'strong'],
      },
      {
        _key: Math.random().toString(36).substring(2, 11),
        _type: 'span',
        text: afterText,
        marks: [],
      },
    ],
  };
}

function makeBullet(text) {
  return {
    _key: Math.random().toString(36).substring(2, 11),
    _type: 'block',
    style: 'normal',
    listItem: 'bullet',
    level: 1,
    markDefs: [],
    children: [
      {
        _key: Math.random().toString(36).substring(2, 11),
        _type: 'span',
        text,
        marks: [],
      },
    ],
  };
}

function makeImageBlock(assetRef, caption, alt) {
  return {
    _key: Math.random().toString(36).substring(2, 11),
    _type: 'image',
    asset: {
      _type: 'reference',
      _ref: assetRef,
    },
    caption,
    alt,
  };
}

function makeQuote(text) {
  return makeBlock(text, 'blockquote');
}

// -------------------------------------------------------------
// ARTICLES DATA
// -------------------------------------------------------------

const articles = [
  {
    id: 'post-fabric-quality',
    title: 'Key Factors Defining Fabric Quality in Professional Workwear & Luxury Uniforms',
    slug: 'key-factors-defining-fabric-quality-workwear',
    oldSlug: 'kumas-seciminde-kaliteyi-belirleyen-faktorler',
    publishedAt: '2026-07-16T03:52:00Z',
    mainImageAssetRef: 'image-f5b14c8a01660894b1db95af2d3e2d1e68ead76f-1376x768-jpg',
    seo: {
      metaTitle: 'Fabric Quality in Luxury Uniforms: Technical Guide | Klever',
      metaDescription:
        'Discover the key criteria for selecting premium workwear fabrics: natural vs synthetic fiber balances, GSM weights, Martindale rub tests, and industrial durability.',
      metaKeywords: [
        'workwear fabric quality',
        'luxury uniform textiles',
        'GSM fabric weight',
        'Martindale rub test',
        'hotel uniform materials',
        'bespoke tailoring fabrics',
        'Klever Textile',
      ],
    },
    body: [
      makeBlock(
        'In corporate and hospitality apparel, fabric is not simply the surface material—it represents the operational foundation of the entire garment. Unlike retail fashion pieces that might be worn once or twice a week, professional uniforms undergo relentless daily wear, friction, physical strain, and repetitive high-temperature industrial laundering.',
        'normal'
      ),
      makeBlock(
        'Choosing the right fabric requires understanding both the aesthetic language of luxury and the rigorous science of textile performance. A uniform that looks immaculate in the fitting room will quickly lose its prestige if the fabric wrinkles within thirty minutes of a shift, pills under arm friction, or fades after three washes.',
        'normal'
      ),

      makeBlock('1. Natural vs. Synthetic Fibers: Finding the Optimum Blend Ratio', 'h2'),
      makeBlock(
        'A frequent misconception in luxury uniform procurement is that 100% natural fibers—such as pure combed cotton or pure virgin wool—are inherently superior for all work environments. While pure natural fibers offer unmatched tactile softness and natural skin breathability, they lack the tensile resilience and shape memory needed for demanding operational duty.',
        'normal'
      ),
      makeBlock(
        'The highest performing uniform textiles rely on engineered hybrid blends:',
        'normal'
      ),
      makeBullet(
        'Cotton-Rich Poly Blends (60/40 or 65/35): The standard for five-star hospitality shirts and service tunics. Long-staple combed cotton sits on the inner face for skin comfort and moisture absorption, while high-tenacity polyester filaments provide structural strength and crease resistance.'
      ),
      makeBullet(
        'Wool-Viscose Blends (50/50 or 70/30): Unrivaled drape and architectural structure for executive blazers, front-office jackets, and concierge suiting. Adding high-grade viscose imparts a subtle sheen and fluid motion.'
      ),
      makeBullet(
        'Elastane Integration (2% to 4% Spandex): Essential for modern ergonomic mobility. Even a minimal percentage of elastane prevents elbow bagging and back constriction during prolonged seated work or dynamic hotel shifts.'
      ),

      makeImageBlock(
        'image-3f6d620571efdf92e58afa55488c39ea483663f3-1408x768-jpg',
        'Artisanal tailoring meets technical textile engineering in Klever atelier.',
        'Artisan tailor measuring luxury fabric with measuring tape'
      ),

      makeBlock('2. Understanding GSM (Grams per Square Meter) and Weave Types', 'h2'),
      makeBlock(
        'Fabric weight (GSM) determines whether a garment provides thermal insulation or lightweight breathability. Matching GSM precisely to climate conditions and workplace zones is crucial:',
        'normal'
      ),
      makeBullet('Lightweight (115 – 145 GSM): Ideal for luxury shirting, indoor front-office blouses, and high-heat kitchen line coats.'),
      makeBullet('Mid-weight (180 – 240 GSM): The workhorse range for hospitality vests, housekeeping tunics, aprons, and seasonal trousers.'),
      makeBullet('Heavyweight (260 – 350+ GSM): Tailored suits, heavy chef aprons, security jackets, and autumn outerwear.'),

      makeBlock(
        'Beyond weight, the weave structure dictates texture and performance. While plain poplin weave delivers crisp, sleek formal shirting, twill and herringbone weaves reflect light with greater luxury while hiding minor creases and stains throughout long operational shifts.',
        'normal'
      ),

      makeBlock('3. Industrial Laundering Endurance & Colorfastness Standards', 'h2'),
      makeBlock(
        'Consumer clothing is typically washed at 30°C to 40°C with gentle domestic detergents. Commercial hotel uniforms, by contrast, frequently enter industrial tunnel washers at 60°C to 75°C with heavy alkali detergents and sanitizing agents.',
        'normal'
      ),
      makeBlock(
        'At Klever Textile, every batch of uniform textile is evaluated against ISO 105 colorfastness standards for perspiration, wet rubbing, and industrial laundering. Furthermore, fabrics undergo Martindale abrasion testing, ensuring they withstand over 40,000 to 60,000 friction cycles without thread breakage or surface pilling.',
        'normal'
      ),

      makeQuote(
        '“A truly luxurious uniform does not just look exceptional on day one; its true hallmark is looking just as crisp, structured, and vibrant on day three hundred.”'
      ),

      makeBlock('4. Sustainable Fiber Innovations & Certifications', 'h2'),
      makeBlock(
        'Global hospitality groups and leading enterprises increasingly demand third-party verified sustainability credentials. Klever utilizes OEKO-TEX Standard 100 certified non-toxic dye chemistries and GOTS-certified organic cottons, ensuring that garments are hypoallergenic for wearers while minimizing ecological footprints.',
        'normal'
      ),

      makeBlockWithLink(
        'To learn more about our materials or request tailored fabric swatches for your property, explore our curated ',
        'Klever Product Collections',
        'https://www.klevertextile.com/#products',
        ' or get in touch with our master tailoring studio directly.'
      ),
    ],
  },

  {
    id: 'post-hotel-uniforms',
    title: 'Balancing Luxury Elegance and Ergonomic Comfort in Hotel Uniforms',
    slug: 'luxury-hotel-uniforms-elegance-comfort-balance',
    oldSlug: 'otel-uniformalarinda-konfor-ve-siklik-dengesi',
    publishedAt: '2026-07-16T03:52:00Z',
    mainImageAssetRef: 'image-b3a9fe433d53e87e2551b47fe4a7b9a0211b00f0-1376x768-jpg',
    seo: {
      metaTitle: 'Luxury Hotel Uniforms: Balancing Elegance & Comfort | Klever',
      metaDescription:
        'Explore how world-class hotels design staff uniforms that balance visual grandeur with ergonomic freedom for concierges, front-of-house, and housekeeping teams.',
      metaKeywords: [
        'luxury hotel uniforms',
        'hospitality staff attire',
        'hotel front desk apparel',
        'ergonomic workwear',
        'resort staff clothing',
        'bespoke hotel uniforms',
        'Klever Textile',
      ],
    },
    body: [
      makeBlock(
        'The moment an international guest steps across the threshold of a five-star hotel, their perception of luxury is formed within seconds. Long before they taste the welcome drink or admire the architectural foyer, their gaze meets the door attendant, the concierge, and the front desk receptionist.',
        'normal'
      ),
      makeBlock(
        'In the world of ultra-luxury hospitality, uniforms are not merely clothing—they are the living extension of the property’s architectural concept and brand story. Yet, hotel staff work grueling 8-to-12 hour shifts, continuously moving, reaching, bending, and carrying. If a uniform sacrifices physical comfort for visual grandeur, the employee’s fatigue and discomfort will immediately reflect in their service posture and guest interactions.',
        'normal'
      ),

      makeBlock('1. Architectural Tailoring: Harmonizing Apparel with Interior Spaces', 'h2'),
      makeBlock(
        'Uniform design in a world-class resort or heritage palace hotel must never exist in a stylistic vacuum. The silhouettes, color palettes, lapel geometry, and metal hardware of the uniforms must directly complement the interior architecture.',
        'normal'
      ),
      makeBullet('Heritage & Palace Hotels: Rich charcoal, deep olive, and gold-trimmed double-breasted jackets with structured shoulders honor tradition without feeling dated.'),
      makeBullet('Minimalist Modern Resorts: Clean Mandarin collars, seamless hidden plackets, and natural sandy beige, stone, or terracotta palettes reflecting organic landscapes.'),
      makeBullet('Urban Boutique Properties: Sharp contemporary two-piece suits with relaxed tailoring, allowing staff to exude confident, approachable sophistication.'),

      makeImageBlock(
        'image-04890b535485b3a7996c90cca33cf9ae2e64f9df-1408x768-jpg',
        'Bespoke uniform lines crafted for iconic international hospitality brands.',
        'Luxury hotel staff uniforms in luxury lobby setting'
      ),

      makeBlock('2. Departmental Ergonomics: Different Needs for Different Roles', 'h2'),
      makeBlock(
        'One of the most frequent design failures in hospitality procurement is imposing a rigid single fabric or cut across all departments. Each hotel team requires specialized biomechanical ergonomics:',
        'normal'
      ),
      makeBullet(
        'Front-of-House & Concierge: Demands impeccable structure and drape. Trousers must resist creasing during seated counter shifts, and jackets require armhole gussets that prevent the hem from riding up when greeting guests.'
      ),
      makeBullet(
        'Food & Beverage (Servers & Sommeliers): Requires maximum shoulder mobility for carrying trays and presenting wine. Breathable stretch-twill vests and stain-repellent coatings protect against liquid accidents.'
      ),
      makeBullet(
        'Housekeeping & Spa Specialists: Prioritizes active stretch, moisture-wicking technology, and anti-static properties. Split side seams and soft knit panels allow unrestricted bending and reaching.'
      ),

      makeBlock('3. The Psychology of Staff Pride and Guest Perception', 'h2'),
      makeBlock(
        'Numerous hospitality studies demonstrate that when team members feel confident and physically comfortable in their work attire, their genuine warmth, posture, and proactive service levels rise dramatically. A bespoke uniform communicates to the employee that their contribution is valued by ownership.',
        'normal'
      ),

      makeQuote(
        '“A hotel employee who feels elegantly dressed naturally stands taller, smiles more effortlessly, and embodies the spirit of hospitality with authentic pride.”'
      ),

      makeBlock('4. Tailoring for the Middle East & Mediterranean Climates', 'h2'),
      makeBlock(
        'Hotels operating in regions like Dubai, Abu Dhabi, Doha, and the Mediterranean coastline face extreme thermal transitions between intense outdoor heat and heavily air-conditioned indoor foyers. Klever specializes in dual-climate layering systems using ultra-breathable tropical-weight wools and moisture-wicking microfibers.',
        'normal'
      ),

      makeBlockWithLink(
        'Browse our specialized bespoke hotel uniform concepts in the ',
        'Klever Dubai & Luxury Hospitality Catalogue (PDF)',
        'https://www.klevertextile.com/dubai-uniform.pdf',
        ' or contact our styling directors for a comprehensive property consultation.'
      ),
    ],
  },

  {
    id: 'post-school-uniforms',
    title: 'Next-Generation Approaches to Contemporary School Uniform Design',
    slug: 'next-generation-school-uniform-design',
    oldSlug: 'okul-uniformasi-tasariminda-yeni-nesil-yaklasimlar',
    publishedAt: '2026-07-16T03:52:00Z',
    mainImageAssetRef: 'image-dfd14875d8ba6c4dc492d76dd390e535ebe80220-1376x768-jpg',
    seo: {
      metaTitle: 'Modern School Uniform Design: Comfort, Style & Identity | Klever',
      metaDescription:
        'How modern private academies and international schools are transitioning to dynamic, ergonomic, and sustainable school uniforms that foster student pride.',
      metaKeywords: [
        'school uniform design',
        'modern student apparel',
        'sustainable school uniforms',
        'private academy dress code',
        'hypoallergenic children clothing',
        'international school uniforms',
        'Klever Textile',
      ],
    },
    body: [
      makeBlock(
        'For decades, traditional school uniform philosophy was characterized by rigid uniformity: stiff collars, heavy polyester blazers, itchy synthetic trousers, and unyielding pleats. Rather than encouraging a positive educational atmosphere, these antiquated designs often restricted physical play, caused sensory discomfort, and led students to disassociate from their institutional identity.',
        'normal'
      ),
      makeBlock(
        'Today, progressive international schools, private colleges, and prep academies are reimagining the student uniform from the ground up. The modern perspective views student clothing as an active enabler of focus, movement, social equality, and institutional pride.',
        'normal'
      ),

      makeBlock('1. Prioritizing Student Well-Being & Skin Health', 'h2'),
      makeBlock(
        'Children and adolescents spend upwards of eight hours daily in their uniforms, often alternating between focused classroom study, laboratory experiments, sports, and playground activity. Using cheap synthetic materials traps sweat, triggers skin eczema, and creates sensory distractions for young minds.',
        'normal'
      ),
      makeBullet('100% Combed Compact Cotton: For daily polos and undershirts, providing soft hypoallergenic contact with sensitive skin.'),
      makeBullet('Four-Way Stretch Knits: French terry sweatshirts and soft-stretch chinos replace rigid flannel trousers, supporting natural athletic posture.'),
      makeBullet('Flatlock Seams & Tagless Collars: Eliminating friction points around the neck and waist that commonly irritate sensory-sensitive students.'),

      makeImageBlock(
        'image-535137f7c1f400c0d0da954d00c463ab31196cd1-1408x768-jpg',
        'Modern, active student collections blending collegiate heritage with athletic comfort.',
        'Contemporary school uniform design for international schools'
      ),

      makeBlock('2. Blending Heritage with Modern Athleisure Aesthetics', 'h2'),
      makeBlock(
        'A successful school uniform must strike a delicate balance: it must look disciplined and prestigious to parents and board members, while looking contemporary and wearable to students themselves.',
        'normal'
      ),
      makeBlock(
        'By integrating subtle athletic styling—such as tailored bomber jackets, structured half-zip pullovers, and streamlined jogger-chinos—schools achieve a clean, cohesive look that students genuinely enjoy wearing even after the final bell rings.',
        'normal'
      ),

      makeBlock('3. Playground Durability and Parental Value', 'h2'),
      makeBlock(
        'Parents measure uniform quality by longevity: does the garment survive daily grass stains, bicycle rides, and twenty weekly wash cycles without shrinking or fraying? Klever implements reinforced knee panels, anti-pilling yarn treatments, and high-tensile bar-tack stitching at stress points, dramatically extending uniform lifespans and reducing replacement costs for families.',
        'normal'
      ),

      makeQuote(
        '“When a uniform bridges the gap between academic prestige and youthful athletic vitality, students wear their school crest not as an obligation, but as a badge of belonging.”'
      ),

      makeBlock('4. Circular Materials and School Brand Customization', 'h2'),
      makeBlock(
        'Educational institutions have an inherent duty to lead by example in sustainability. Klever provides full school wardrobe programs featuring recycled polyester fleece, organic cottons, and take-back recycling programs.',
        'normal'
      ),

      makeBlockWithLink(
        'Discover our custom academy design capabilities or request an institutional sample pack through our ',
        'Klever Corporate & Academic Contact Portal',
        'https://www.klevertextile.com/#contact',
        ' to elevate your school’s visual identity.'
      ),
    ],
  },

  {
    id: 'post-trend-2026',
    title: 'Corporate Staff Apparel: 2026 Key Trends & Sustainable Innovations',
    slug: 'corporate-staff-apparel-trends-2026',
    oldSlug: 'kurumsal-personel-giyiminde-2026-trendleri',
    publishedAt: '2026-07-16T03:52:00Z',
    mainImageAssetRef: 'image-106e545ee5e3da7d9abd1111e5d623c0c8836311-1376x768-jpg',
    seo: {
      metaTitle: 'Corporate Apparel Trends 2026: Modern Workwear | Klever',
      metaDescription:
        'Discover the defining corporate apparel trends for 2026: smart stain-resistant fabrics, circular recycled fibers, gender-inclusive cuts, and quiet luxury tailoring.',
      metaKeywords: [
        'corporate apparel trends 2026',
        'corporate uniform fashion',
        'sustainable corporate wear',
        'quiet luxury uniforms',
        'smart textile workwear',
        'modern corporate workwear',
        'Klever Textile',
      ],
    },
    body: [
      makeBlock(
        'The definition of the modern workplace has permanently evolved. The post-pandemic shift toward hybrid work, flexible headquarters, and authentic company cultures has rendered traditional corporate dress codes obsolete. Yet in business, the power of a first impression remains absolute.',
        'normal'
      ),
      makeBlock(
        'In 2026, leading global enterprises are rejecting both the stiff formality of generic dark suits and the untidy casualness of unbranded street attire. In their place emerges a sophisticated new aesthetic: curated corporate apparel grounded in quiet luxury, advanced functional textiles, and circular sustainability.',
        'normal'
      ),

      makeBlock('1. The Rise of "Quiet Luxury" in Corporate Uniforming', 'h2'),
      makeBlock(
        'Loud corporate branding—such as oversized chest logos or high-contrast corporate colors plastered across shirts—is rapidly declining. Forward-thinking companies are adopting the "quiet luxury" philosophy pioneered by high-end fashion houses:',
        'normal'
      ),
      makeBullet('Micro-Embossed Branding: Tone-on-tone embroidery, etched horn or metal buttons, and discreet inner cuff accents.'),
      makeBullet('Elevated Color Palettes: Shifting from flat black or stark royal blue to sophisticated nuances like espresso brown, dark taupe, slate navy, and warm graphite.'),
      makeBullet('Unstructured Tailoring: Soft shoulder jackets and unlined blazers that provide sharp silhouettes without rigid padding or internal stiffness.'),

      makeImageBlock(
        'image-71304328f451ed51d37d711b4bcde75244484f8b-1408x768-jpg',
        'Contemporary executive workwear designed for progressive global corporate headquarters.',
        'Modern corporate staff apparel and executive styling in modern office'
      ),

      makeBlock('2. Smart Functional Finishes for Daily Resilience', 'h2'),
      makeBlock(
        'Employees in 2026 expect their professional workwear to possess the performance attributes of premium athletic wear. Modern textile engineering now integrates invisible functional finishes directly into natural fiber blends:',
        'normal'
      ),
      makeBullet('Fluorocarbon-Free Hydrophobic Coatings: Coffee and water spills bead up on the surface and wipe off cleanly without penetrating the weave.'),
      makeBullet('Molecular Wrinkle Memory: Fibers naturally relax and smooth out under human body heat, eliminating the need for daily steam ironing during business travel.'),
      makeBullet('Silver-Ion Antimicrobial Treatments: Prevents bacterial growth and odor buildup throughout intense multi-hour shifts.'),

      makeBlock('3. Circular Sustainability: Carbon Accountability in Staff Wardrobes', 'h2'),
      makeBlock(
        'Sustainability reports (ESG) are now an essential boardroom priority. Procuring corporate clothing produced under questionable environmental standards poses serious reputational risks for top-tier brands.',
        'normal'
      ),
      makeBlock(
        'Klever Textile partners with forward-thinking enterprises to implement closed-loop uniform programs. By utilizing recycled polyethylene terephthalate (rPET) blended with regenerative wool and certified organic cottons, we help corporate clients actively reduce their operational Scope 3 carbon emissions.',
        'normal'
      ),

      makeQuote(
        '“In 2026, your corporate staff uniform is not just an expense line item—it is one of your company’s most visible, tangible statements of brand prestige, environmental ethics, and employee appreciation.”'
      ),

      makeBlock('4. Inclusive Tailoring and Adaptive Sizing', 'h2'),
      makeBlock(
        'Modern corporate workforces represent diverse body types, gender expressions, and cultural backgrounds. Standardized, boxy "one-size-fits-many" sizing charts are being replaced by modular sizing architectures that ensure every team member feels confident, respected, and impeccably tailored.',
        'normal'
      ),

      makeBlockWithLink(
        'Explore our ready-to-order tailored garments in the ',
        'Klever Online Boutique',
        'https://www.klevertextile.com/shop',
        ' or book an executive brand consultation with our design studio.'
      ),
    ],
  },
];

// -------------------------------------------------------------
// EXECUTE MUTATIONS
// -------------------------------------------------------------

async function runMigration() {
  console.log('🚀 Starting Sanity Articles & Categories English Migration...');

  // 1. Update Categories
  const categoryMutations = [
    {
      patch: {
        id: 'category-fabric',
        set: { title: 'Fabric & Material Science' },
      },
    },
    {
      patch: {
        id: 'category-sector',
        set: { title: 'Hospitality & Sector Insights' },
      },
    },
    {
      patch: {
        id: 'category-trends',
        set: { title: 'Corporate Trends & Innovation' },
      },
    },
    {
      patch: {
        id: 'author-klever-team',
        set: { name: 'Klever Design Studio' },
      },
    },
  ];

  console.log('📝 Updating Categories and Author in Sanity...');
  const catRes = await fetch(MUTATION_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${sanityToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ mutations: categoryMutations }),
  });

  if (!catRes.ok) {
    const err = await catRes.text();
    console.error('❌ Failed to update categories:', err);
  } else {
    console.log('✅ Categories and Author successfully updated to English!');
  }

  // 2. Update Articles
  console.log('📝 Updating 4 Articles with rich English content and SEO parameters...');
  const articleMutations = articles.map((art) => ({
    patch: {
      id: art.id,
      set: {
        title: art.title,
        slug: { _type: 'slug', current: art.slug },
        publishedAt: art.publishedAt,
        mainImage: {
          _type: 'image',
          asset: {
            _type: 'reference',
            _ref: art.mainImageAssetRef,
          },
        },
        seo: {
          _type: 'seo',
          metaTitle: art.seo.metaTitle,
          metaDescription: art.seo.metaDescription,
          metaKeywords: art.seo.metaKeywords,
        },
        body: art.body,
      },
    },
  }));

  const artRes = await fetch(MUTATION_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${sanityToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ mutations: articleMutations }),
  });

  if (!artRes.ok) {
    const err = await artRes.text();
    console.error('❌ Failed to update articles:', err);
    process.exit(1);
  }

  console.log('🎉 All 4 articles successfully migrated to deep, authoritative English in Sanity!');

  // 3. Update vercel.json with 301 Permanent Redirects for old Turkish URLs
  console.log('🔄 Configuring 301 redirects in vercel.json to preserve SEO link equity...');
  const vercelJsonPath = path.join(rootDir, 'vercel.json');
  const vercelConfig = JSON.parse(fs.readFileSync(vercelJsonPath, 'utf8'));

  const redirects = articles.map((art) => ({
    source: `/blog/${art.oldSlug}`,
    destination: `/blog/${art.slug}`,
    permanent: true,
  }));

  vercelConfig.redirects = redirects;
  fs.writeFileSync(vercelJsonPath, JSON.stringify(vercelConfig, null, 2), 'utf8');
  console.log('✅ 301 Permanent Redirects configured in vercel.json!');

  console.log('\n✨ Migration Complete!');
}

runMigration().catch((err) => {
  console.error('Fatal error during migration:', err);
  process.exit(1);
});
