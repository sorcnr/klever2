import fs from 'fs';
import path from 'path';

// Read SHOPIER_PAT from .env
function getPat() {
  if (process.env.SHOPIER_PAT) return process.env.SHOPIER_PAT;
  const envPath = path.resolve(process.cwd(), '.env');
  if (fs.existsSync(envPath)) {
    const content = fs.readFileSync(envPath, 'utf8');
    const match = content.match(/SHOPIER_PAT\s*=\s*([^\r\n]+)/);
    if (match) return match[1].trim();
  }
  throw new Error('SHOPIER_PAT not found in .env or environment');
}

const pat = getPat();
const action = process.argv[2] || 'list';

async function listWebhooks() {
  const res = await fetch('https://api.shopier.com/v1/webhooks', {
    headers: {
      'Authorization': `Bearer ${pat}`,
      'Accept': 'application/json',
    },
  });
  if (!res.ok) {
    console.error('List error:', res.status, await res.text());
    return [];
  }
  const webhooks = await res.json();
  console.log(`\n📋 Kayıtlı Shopier Webhook Sayısı: ${webhooks.length}`);
  console.table(webhooks);
  return webhooks;
}

async function registerWebhook(url) {
  if (!url || !url.startsWith('https://')) {
    console.error('❌ Hata: Webhook URL https:// ile başlamalıdır.');
    console.log('Kullanım: node scripts/manage-shopier-webhooks.mjs register https://domaininiz.com/api/shopier/webhook');
    return;
  }

  const events = ['product.created', 'product.updated', 'order.created'];
  console.log(`\n🚀 Webhook kaydediliyor -> ${url}`);

  const registered = [];
  for (const event of events) {
    try {
      const res = await fetch('https://api.shopier.com/v1/webhooks', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${pat}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({ event, url }),
      });

      if (res.ok) {
        const data = await res.json();
        console.log(`✅ [${event}] kaydedildi. ID: ${data.id}`);
        registered.push(data);
      } else {
        const err = await res.text();
        console.warn(`⚠️ [${event}] kaydedilemedi:`, res.status, err);
      }
    } catch (e) {
      console.error(`❌ [${event}] hatası:`, e.message);
    }
  }

  if (registered.length > 0 && registered[0].token) {
    console.log(`\n🔑 Webhook Gizli Anahtarı (SHOPIER_WEBHOOK_SECRET):`);
    console.log(`\x1b[32m${registered[0].token}\x1b[0m`);
    console.log('\n💡 Bu token\'ı .env dosyanıza SHOPIER_WEBHOOK_SECRET=... olarak ekleyebilirsiniz.\n');
  }
}

async function deleteWebhook(id) {
  if (!id) {
    console.error('❌ Hata: Silinecek webhook ID belirtilmedi veya "all" yazılmadı.');
    return;
  }

  if (id === 'all') {
    const webhooks = await listWebhooks();
    for (const wh of webhooks) {
      const res = await fetch(`https://api.shopier.com/v1/webhooks/${wh.id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${pat}`,
          'Accept': 'application/json',
        },
      });
      console.log(`Silindi: ${wh.id} (${wh.event}) -> Durum: ${res.status}`);
    }
    console.log('Tüm webhooklar temizlendi.');
    return;
  }

  const res = await fetch(`https://api.shopier.com/v1/webhooks/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${pat}`,
      'Accept': 'application/json',
    },
  });
  console.log(`Silindi: ${id} -> Durum: ${res.status}`);
}

async function main() {
  if (action === 'list') {
    await listWebhooks();
  } else if (action === 'register') {
    const url = process.argv[3];
    await registerWebhook(url);
  } else if (action === 'delete') {
    const id = process.argv[3];
    await deleteWebhook(id);
  } else {
    console.log('Kullanım:');
    console.log('  node scripts/manage-shopier-webhooks.mjs list');
    console.log('  node scripts/manage-shopier-webhooks.mjs register <https://url>');
    console.log('  node scripts/manage-shopier-webhooks.mjs delete <id|all>');
  }
}

main().catch(console.error);
