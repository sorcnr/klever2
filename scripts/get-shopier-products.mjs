import fs from 'fs';
import path from 'path';

// Read .env if present
const envPath = path.resolve(process.cwd(), '.env');
let pat = process.env.SHOPIER_PAT;

if (!pat && fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  const match = envContent.match(/SHOPIER_PAT\s*=\s*["']?([^"'\r\n]+)["']?/);
  if (match) {
    pat = match[1].trim();
  }
}

if (!pat) {
  console.error('\x1b[31m%s\x1b[0m', 'HATA: SHOPIER_PAT bulunamadı!');
  console.log('\nLütfen .env dosyanıza SHOPIER_PAT anahtarınızı ekleyin:');
  console.log('\x1b[33m%s\x1b[0m', 'SHOPIER_PAT=your_personal_access_token_here\n');
  process.exit(1);
}

console.log('\x1b[36m%s\x1b[0m', `Shopier API bağlanılıyor (Token: ${pat.slice(0, 6)}...${pat.slice(-4)})...`);

async function fetchProducts() {
  try {
    const response = await fetch('https://api.shopier.com/v1/products', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${pat}`,
        'Accept': 'application/json',
        'User-Agent': 'KleverTextile/1.0',
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('\x1b[31m%s\x1b[0m', `Shopier API Hatası [${response.status} ${response.statusText}]:`);
      try {
        const errorJson = JSON.parse(errorText);
        console.error(JSON.stringify(errorJson, null, 2));
      } catch {
        console.error(errorText);
      }
      process.exit(1);
    }

    const data = await response.json();
    console.log('\x1b[32m%s\x1b[0m', `\nBaşarılı! Toplam ${Array.isArray(data) ? data.length : 0} ürün bulundu:`);
    console.log(JSON.stringify(data, null, 2));
    return data;
  } catch (err) {
    console.error('\x1b[31m%s\x1b[0m', 'İstek gönderilirken ağ hatası oluştu:', err);
    process.exit(1);
  }
}

fetchProducts();
