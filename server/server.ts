import express, { Request, Response } from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { createShopierCheckoutSession, handleShopierWebhook } from './shopierService';
import type { CartItem, BuyerInfo } from './types';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());

// Health check endpoint
app.get('/api/shopier/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Shopier Checkout endpoint
app.post('/api/shopier/checkout', express.json(), async (req: Request, res: Response) => {
  try {
    const { cart, buyer, totalAmount } = req.body as {
      cart: CartItem[];
      buyer: BuyerInfo;
      totalAmount: number;
    };
    console.log('[Shopier API - Prod] Checkout request for total:', totalAmount);
    const result = await createShopierCheckoutSession(cart, buyer, totalAmount);
    res.json(result);
  } catch (error: unknown) {
    const err = error as Error;
    console.error('[Shopier API - Prod] Checkout error:', err);
    res.status(500).json({ error: err.message });
  }
});

// Shopier Webhook endpoint (reads raw body for HMAC signature verification)
app.post('/api/shopier/webhook', express.raw({ type: 'application/json' }), async (req: Request, res: Response) => {
  try {
    const rawBody = req.body ? req.body.toString('utf8') : '';
    const signature = req.headers['shopier-signature'] as string | undefined;
    const result = await handleShopierWebhook(rawBody, signature);

    res.status(result.status || 200).json(result);
  } catch (error: unknown) {
    const err = error as Error;
    console.error('[Shopier API - Prod] Webhook error:', err);
    res.status(500).json({ error: err.message });
  }
});

// Serve frontend static build if dist exists
const distPath = path.join(rootDir, 'dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get('*', (_req: Request, res: Response) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.listen(port, () => {
  console.log(`\n🚀 Klever Production Server running on port ${port}`);
  console.log(`📡 Shopier Webhook: http://localhost:${port}/api/shopier/webhook\n`);
});
