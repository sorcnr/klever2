import type { Plugin, ViteDevServer } from 'vite';
import { createShopierCheckoutSession, handleShopierWebhook } from './shopierService';
import type { CartItem, BuyerInfo } from './types';

export function shopierApiPlugin(): Plugin {
  return {
    name: 'shopier-api-plugin',
    configureServer(server: ViteDevServer) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url?.startsWith('/api/shopier')) {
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

        const urlPath = req.url?.split('?')[0];

        if (urlPath === '/api/shopier/checkout' && req.method === 'POST') {
          try {
            const body = await readBody<{ cart: CartItem[]; buyer: BuyerInfo; totalAmount: number }>();
            const { cart, buyer, totalAmount } = body;
            console.log('[Shopier API] Processing checkout request for total:', totalAmount);
            const result = await createShopierCheckoutSession(cart, buyer, totalAmount);
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(result));
          } catch (e: unknown) {
            const err = e as Error;
            console.error('[Shopier API] Checkout error:', err);
            res.statusCode = 500;
            res.end(JSON.stringify({ error: err.message }));
          }
          return;
        }

        if (urlPath === '/api/shopier/webhook' && req.method === 'POST') {
          try {
            let rawBody = '';
            req.on('data', (chunk) => (rawBody += chunk));
            await new Promise((resolve) => req.on('end', resolve));

            const signature = req.headers['shopier-signature'] as string | undefined;
            const result = await handleShopierWebhook(rawBody, signature);

            res.statusCode = result.status || 200;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(result));
          } catch (e: unknown) {
            const err = e as Error;
            console.error('[Shopier Webhook API] Error:', err);
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: err.message }));
          }
          return;
        }

        if (req.url === '/api/shopier/health') {
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ status: 'ok', time: new Date().toISOString() }));
          return;
        }

        next();
      });
    },
  };
}
