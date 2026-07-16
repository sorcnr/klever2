import { getCliClient } from 'sanity/cli'

const client = getCliClient()

const patches = [
  { id: 'post-trend-2026', slug: 'kurumsal-personel-giyiminde-2026-trendleri' },
  { id: 'post-hotel-uniforms', slug: 'otel-uniformalarinda-konfor-ve-siklik-dengesi' },
  { id: 'post-fabric-quality', slug: 'kumas-seciminde-kaliteyi-belirleyen-faktorler' },
  { id: 'post-school-uniforms', slug: 'okul-uniformasi-tasariminda-yeni-nesil-yaklasimlar' }
]

async function run() {
  for (const patch of patches) {
    try {
      await client.patch(patch.id).set({
        slug: { _type: 'slug', current: patch.slug }
      }).commit()
      console.log(`Successfully patched ${patch.id}`)
    } catch (err) {
      console.error(`Failed to patch ${patch.id}:`, err.message)
    }
  }
}

run()
