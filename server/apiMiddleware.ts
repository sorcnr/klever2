import type { Plugin, ViteDevServer } from 'vite';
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

export function shopierApiPlugin(): Plugin {
  return {
    name: 'shopier-api-plugin',
    configureServer(server: ViteDevServer) {
      server.middlewares.use(async (req, res, next) => {
        // Only handle /api/shopier and /api/admin requests
        if (!req.url?.startsWith('/api/shopier') && !req.url?.startsWith('/api/admin')) {
          return next();
        }

        // Helper to read JSON body from request stream
        const readBody = async <T = unknown>(): Promise<T> => {
          return new Promise((resolve) => {
            let body = '';
            req.on('data', (chunk) => (body += chunk));
            req.on('end', () => {
              try {
                resolve(JSON.parse(body) as T);
              } catch {
                resolve({} as T);
              }
            });
          });
        };

        const parsedUrl = new URL(req.url, 'http://localhost');
        const urlPath = parsedUrl.pathname;
        const method = req.method?.toUpperCase();

        const sendJson = (data: unknown, statusCode = 200) => {
          res.statusCode = statusCode;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(data));
        };

        // -------------------------------------------------------------
        // ADMIN ORDERS API
        // -------------------------------------------------------------
        if (urlPath === '/api/admin/orders' && method === 'GET') {
          const search = parsedUrl.searchParams.get('q');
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
          return sendJson(orders);
        }

        if (urlPath === '/api/admin/orders' && method === 'POST') {
          try {
            const body = await readBody<Partial<Order>>();
            const created = createOrder(body);
            return sendJson(created, 201);
          } catch (err: any) {
            return sendJson({ error: err.message }, 500);
          }
        }

        // Specific order routes (/api/admin/orders/:id)
        if (urlPath.startsWith('/api/admin/orders/') && urlPath.split('/').length === 5) {
          const orderId = decodeURIComponent(urlPath.split('/')[4]);

          if (method === 'GET') {
            const order = getOrderById(orderId);
            if (!order) return sendJson({ error: 'Order not found' }, 404);
            return sendJson(order);
          }

          if (method === 'PUT' || method === 'PATCH') {
            try {
              const body = await readBody<Partial<Order>>();
              const updated = updateOrder(orderId, body);
              if (!updated) return sendJson({ error: 'Order not found' }, 404);
              return sendJson(updated);
            } catch (err: any) {
              return sendJson({ error: err.message }, 500);
            }
          }

          if (method === 'DELETE') {
            const ok = deleteOrder(orderId);
            return sendJson({ success: ok }, ok ? 200 : 404);
          }
        }

        // Stats endpoint
        if (urlPath === '/api/admin/stats' && method === 'GET') {
          const stats = getAdminStats();
          return sendJson(stats);
        }

        // -------------------------------------------------------------
        // ADMIN PRODUCTS API
        // -------------------------------------------------------------
        if (urlPath === '/api/admin/products' && method === 'GET') {
          const products = readCustomProducts();
          return sendJson(products);
        }

        if (urlPath === '/api/admin/products' && method === 'POST') {
          try {
            const body = await readBody<any>();
            const products = readCustomProducts();
            const id = body._id || `product-custom-${Date.now()}`;
            const newProduct = { ...body, _id: id };
            products.unshift(newProduct);
            writeCustomProducts(products);
            return sendJson(newProduct, 201);
          } catch (err: any) {
            return sendJson({ error: err.message }, 500);
          }
        }

        if (urlPath.startsWith('/api/admin/products/') && urlPath.split('/').length === 5) {
          const prodId = decodeURIComponent(urlPath.split('/')[4]);

          if (method === 'PUT' || method === 'PATCH') {
            try {
              const body = await readBody<any>();
              const products = readCustomProducts();
              const idx = products.findIndex((p) => p._id === prodId || p.shopierId === prodId);
              if (idx === -1) {
                // Insert as new custom product override
                const created = { ...body, _id: prodId };
                products.unshift(created);
                writeCustomProducts(products);
                return sendJson(created);
              }
              products[idx] = { ...products[idx], ...body, _id: prodId };
              writeCustomProducts(products);
              return sendJson(products[idx]);
            } catch (err: any) {
              return sendJson({ error: err.message }, 500);
            }
          }

          if (method === 'DELETE') {
            const products = readCustomProducts();
            const filtered = products.filter((p) => p._id !== prodId && p.shopierId !== prodId);
            writeCustomProducts(filtered);
            return sendJson({ success: true });
          }
        }

        // -------------------------------------------------------------
        // SHOPIER CHECKOUT & WEBHOOK API
        // -------------------------------------------------------------
        if (urlPath === '/api/shopier/checkout' && method === 'POST') {
          try {
            const body = await readBody<{ cart: CartItem[]; buyer: BuyerInfo; totalAmount: number }>();
            const { cart, buyer, totalAmount } = body;
            console.log('[Shopier API] Processing checkout request for total:', totalAmount);
            const result = await createShopierCheckoutSession(cart, buyer, totalAmount);

            // Also persist this order in our local database so admin sees it!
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

            return sendJson(result);
          } catch (e: unknown) {
            const err = e as Error;
            console.error('[Shopier API] Checkout error:', err);
            return sendJson({ error: err.message }, 500);
          }
        }

        if (urlPath === '/api/shopier/webhook' && method === 'POST') {
          try {
            let rawBody = '';
            req.on('data', (chunk) => (rawBody += chunk));
            await new Promise((resolve) => req.on('end', resolve));

            const signature = req.headers['shopier-signature'] as string | undefined;
            const result = await handleShopierWebhook(rawBody, signature);

            return sendJson(result, result.status || 200);
          } catch (e: unknown) {
            const err = e as Error;
            console.error('[Shopier Webhook API] Error:', err);
            return sendJson({ error: err.message }, 500);
          }
        }

        if (urlPath === '/api/shopier/health') {
          return sendJson({ status: 'ok', time: new Date().toISOString() });
        }

        next();
      });
    },
  };
}
