import assert from 'assert';
import crypto from 'crypto';
import { 
  getValidShopierMediaUrl, 
  verifyShopierSignature, 
  handleShopierWebhook 
} from '../dist/shopierService.mjs';

async function runTests() {
  console.log('🧪 Starting Shopier Service Characterization Tests...\n');

  // Test 1: getValidShopierMediaUrl
  console.log('▶ Test 1: Media URL Resolution');
  const apronItem = { title: 'Özel Şef Önlüğü', category: 'kitchen' };
  const hotelItem = { title: 'Lüks Nevresim Takımı', category: 'hotel' };
  const spaItem = { title: 'Bornoz Seti', category: 'spa' };
  const corporateItem = { title: 'Personel Ceketi', category: 'corporate' };
  const directCdnItem = { imageUrl: 'https://cdn.shopier.app/pictures_large/custom_test_123.png' };
  const localhostItem = { imageUrl: 'http://localhost:5173/src/img/test.png' };

  assert(getValidShopierMediaUrl(apronItem).includes('cdn.shopier.app'), 'Apron should return CDN image');
  assert(getValidShopierMediaUrl(hotelItem).includes('5a2bd32748c581e77f0216da0033c9fa'), 'Hotel item maps to hotel CDN image');
  assert(getValidShopierMediaUrl(spaItem).includes('290931b3e94aa85385b0c1f655799f8d'), 'Spa item maps to spa CDN image');
  assert(getValidShopierMediaUrl(corporateItem).includes('47b48dc7-40b6-4fb2-98a6-3112af70b74d'), 'Corporate item maps to corporate CDN image');
  assert.strictEqual(getValidShopierMediaUrl(directCdnItem), directCdnItem.imageUrl, 'Direct CDN URLs must be preserved');
  assert(!getValidShopierMediaUrl(localhostItem).includes('localhost'), 'Localhost URLs must be mapped to fallback CDN');
  console.log('  ✅ Media URL Resolution passed.');

  // Test 2: verifyShopierSignature
  console.log('▶ Test 2: Webhook HMAC-SHA256 Signature Verification');
  const fakeSecret = 'test_secret_key_12345';
  process.env.SHOPIER_WEBHOOK_SECRET = fakeSecret;

  const testPayload = JSON.stringify({ event: 'order.created', data: { id: 999 } });
  const validSignature = crypto.createHmac('sha256', fakeSecret).update(testPayload).digest('hex');
  const invalidSignature = 'invalid_tampered_signature_hex';

  assert.strictEqual(verifyShopierSignature(testPayload, validSignature), true, 'Valid signature should pass');
  assert.strictEqual(verifyShopierSignature(testPayload, invalidSignature), false, 'Invalid signature should fail');
  assert.strictEqual(verifyShopierSignature(testPayload, undefined), false, 'Missing signature should fail when secret is set');
  console.log('  ✅ Signature verification passed.');

  // Test 3: handleShopierWebhook
  console.log('▶ Test 3: Webhook Event Handling');
  
  // 3a. Invalid signature handling
  const rejectedResult = await handleShopierWebhook(testPayload, invalidSignature);
  assert.strictEqual(rejectedResult.ok, false);
  assert.strictEqual(rejectedResult.status, 401);

  // 3b. Valid order.created event
  const orderResult = await handleShopierWebhook(testPayload, validSignature);
  assert.strictEqual(orderResult.ok, true);
  assert.strictEqual(orderResult.event, 'order.created');
  assert.strictEqual(orderResult.orderId, 999);

  // 3c. Invalid JSON payload
  const malformedPayload = '{ broken_json: true ';
  const malformedSig = crypto.createHmac('sha256', fakeSecret).update(malformedPayload).digest('hex');
  const jsonErrorResult = await handleShopierWebhook(malformedPayload, malformedSig);
  assert.strictEqual(jsonErrorResult.ok, false);
  assert.strictEqual(jsonErrorResult.status, 400);

  console.log('  ✅ Webhook Event Handling passed.');

  console.log('\n🎉 ALL 3 TEST SUITES PASSED GREEN (Characterization confirmed)');
}

runTests().catch((err) => {
  console.error('\n❌ Characterization Test Failure:', err);
  process.exit(1);
});
