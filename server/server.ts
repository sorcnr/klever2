import express, { Request, Response } from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { createShopierCheckoutSession, handleShopierWebhook } from './shopierService';
import {
  readOrders,
  getOrderById,
  createOrder,
  updateOrder,
  deleteOrder,
  getAdminStats,
  readCustomProducts,
  writeCustomProducts,
} from './db';
import type { CartItem, BuyerInfo } from './types';
import type { Order } from '../src/types/shop';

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

// -------------------------------------------------------------
// ADMIN ORDERS API
// -------------------------------------------------------------
app.get('/api/admin/orders', (_req: Request, res: Response) => {
  const search = _req.query.q as string | undefined;
  let orders = readOrders();
  if (search) {
    const q = search.toLowerCase();
    orders = orders.filter(
      (o) =>
        o.id.toLowerCase().includes(q) ||
        o.buyer.firstName.toLowerCase().includes(q) ||
        o.buyer.lastName.toLowerCase().includes(q) ||
        (o.buyer.companyName && o.buyer.companyName.toLowerCase().includes(q)) ||
        (o.trackingNumber && o.trackingNumber.toLowerCase().includes(q))
    );
  }
  res.json(orders);
});

app.post('/api/admin/orders', express.json(), (req: Request, res: Response) => {
  try {
    const orderData = req.body as Partial<Order>;
    const created = createOrder(orderData);
    res.status(201).json(created);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/admin/orders/:id', (req: Request, res: Response) => {
  const order = getOrderById(req.params.id);
  if (!order) return res.status(404).json({ error: 'Order not found' });
  res.json(order);
});

app.put('/api/admin/orders/:id', express.json(), (req: Request, res: Response) => {
  try {
    const updated = updateOrder(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'Order not found' });
    res.json(updated);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/admin/orders/:id', (req: Request, res: Response) => {
  const ok = deleteOrder(req.params.id);
  res.status(ok ? 200 : 404).json({ success: ok });
});

app.get('/api/admin/stats', (_req: Request, res: Response) => {
  const stats = getAdminStats();
  res.json(stats);
});

// -------------------------------------------------------------
// ADMIN PRODUCTS API
// -------------------------------------------------------------
app.get('/api/admin/products', (_req: Request, res: Response) => {
  const products = readCustomProducts();
  res.json(products);
});

app.post('/api/admin/products', express.json(), (req: Request, res: Response) => {
  try {
    const products = readCustomProducts();
    const id = req.body._id || `product-custom-${Date.now()}`;
    const newProduct = { ...req.body, _id: id };
    products.unshift(newProduct);
    writeCustomProducts(products);
    res.status(201).json(newProduct);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/admin/products/:id', express.json(), (req: Request, res: Response) => {
  try {
    const prodId = req.params.id;
    const products = readCustomProducts();
    const idx = products.findIndex((p) => p._id === prodId || p.shopierId === prodId);
    if (idx === -1) {
      const created = { ...req.body, _id: prodId };
      products.unshift(created);
      writeCustomProducts(products);
      return res.json(created);
    }
    products[idx] = { ...products[idx], ...req.body, _id: prodId };
    writeCustomProducts(products);
    res.json(products[idx]);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/admin/products/:id', (req: Request, res: Response) => {
  const prodId = req.params.id;
  const products = readCustomProducts();
  const filtered = products.filter((p) => p._id !== prodId && p.shopierId !== prodId);
  writeCustomProducts(filtered);
  res.json({ success: true });
});

// -------------------------------------------------------------
// SHOPIER CHECKOUT & WEBHOOK
// -------------------------------------------------------------
app.post('/api/shopier/checkout', express.json(), async (req: Request, res: Response) => {
  try {
    const { cart, buyer, totalAmount } = req.body as {
      cart: CartItem[];
      buyer: BuyerInfo;
      totalAmount: number;
    };
    console.log('[Shopier API - Prod] Checkout request for total:', totalAmount);
    const result = await createShopierCheckoutSession(cart, buyer, totalAmount);

    if (result.orderId) {
      createOrder({
        id: result.orderId,
        buyer: {
          firstName: buyer.firstName,
          lastName: buyer.lastName,
          email: buyer.email,
          phone: buyer.phone,
          city: buyer.city,
          district: buyer.district,
          address: buyer.address,
          postcode: buyer.postcode,
          orderNote: buyer.orderNote,
          companyName: buyer.companyName,
          taxNumber: buyer.taxNumber,
        },
        items: (cart || []).map((c) => ({
          id: c.id,
          productId: c.productId,
          title: c.title,
          price: c.price,
          quantity: c.quantity,
          imageUrl: c.imageUrl,
          variation: c.variation?.name || c.variant?.style,
          size: c.variant?.size,
          color: c.variant?.color,
        })),
        subtotal: totalAmount,
        totalAmount,
        status: 'pending',
        paymentMethod: 'Shopier Güvenli Ödeme',
        paymentStatus: 'pending',
      });
    }

    res.json(result);
  } catch (error: unknown) {
    const err = error as Error;
    console.error('[Shopier API - Prod] Checkout error:', err);
    res.status(500).json({ error: err.message });
  }
});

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
  // Direct handler for /shop/:id to serve prerendered product HTML or dynamic OG fallback
  app.get('/shop/:id', (req: Request, res: Response) => {
    const id = req.params.id;
    const staticDir = path.join(distPath, 'shop', id, 'index.html');
    if (fs.existsSync(staticDir)) {
      return res.sendFile(staticDir);
    }
    const staticFile = path.join(distPath, 'shop', `${id}.html`);
    if (fs.existsSync(staticFile)) {
      return res.sendFile(staticFile);
    }

    // Dynamic fallback for custom products in db
    const customProds = readCustomProducts();
    const found = customProds.find(
      (p: any) => p._id === id || p.shopierId === id || (p.slug && p.slug.current === id)
    );
    if (found) {
      const template = fs.readFileSync(path.join(distPath, 'index.html'), 'utf8');
      const title = found.seo?.metaTitle || `${found.title} — Klever Textile`;
      const desc = found.seo?.metaDescription || (found.description || '').slice(0, 160);
      const img = found.imageUrl || 'https://www.klevertextile.com/og-image.png';
      const url = `https://www.klevertextile.com/shop/${found.slug?.current || id}`;

      const html = template
        .replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`)
        .replace(/<meta\s+property=["']og:title["'][\s\S]*?>/i, `<meta property="og:title" content="${title}" />`)
        .replace(/<meta\s+property=["']og:description["'][\s\S]*?>/i, `<meta property="og:description" content="${desc}" />`)
        .replace(/<meta\s+property=["']og:image["'][\s\S]*?>/i, `<meta property="og:image" content="${img}" />`)
        .replace(/<meta\s+property=["']og:url["'][\s\S]*?>/i, `<meta property="og:url" content="${url}" />`)
        .replace(/<meta\s+name=["']twitter:title["'][\s\S]*?>/i, `<meta name="twitter:title" content="${title}" />`)
        .replace(/<meta\s+name=["']twitter:description["'][\s\S]*?>/i, `<meta name="twitter:description" content="${desc}" />`)
        .replace(/<meta\s+name=["']twitter:image["'][\s\S]*?>/i, `<meta name="twitter:image" content="${img}" />`);
      return res.send(html);
    }

    res.sendFile(path.join(distPath, 'index.html'));
  });

  // Shop collection index handler
  app.get('/shop', (_req: Request, res: Response) => {
    const shopDir = path.join(distPath, 'shop', 'index.html');
    if (fs.existsSync(shopDir)) {
      return res.sendFile(shopDir);
    }
    const shopFile = path.join(distPath, 'shop.html');
    if (fs.existsSync(shopFile)) {
      return res.sendFile(shopFile);
    }
    res.sendFile(path.join(distPath, 'index.html'));
  });

  app.use(express.static(distPath));
  app.get('*', (_req: Request, res: Response) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.listen(port, () => {
  console.log(`\n🚀 Klever Production Server running on port ${port}`);
  console.log(`📡 Shopier Webhook: http://localhost:${port}/api/shopier/webhook`);
  console.log(`💼 Admin Orders API: http://localhost:${port}/api/admin/orders\n`);
});
