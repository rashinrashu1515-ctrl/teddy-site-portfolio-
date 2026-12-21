import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { handleEnquiryRequest } from './api/_lib/enquiryService.js';

const MAX_BODY_BYTES = 64 * 1024;

/**
 * Local dev middleware mounting the exact same /api/send-enquiry handler
 * (and backwards-compatible /api/enquiry alias).
 * - When GMAIL_USER & GMAIL_APP_PASSWORD are set in .env, sends real Gmail
 *   notifications + customer acknowledgement emails immediately.
 * - Otherwise validates, rate-limits, deduplicates, stores locally in
 *   data/enquiries.json, and saves HTML previews to data/last-*-email.html.
 */
function localEnquiryApiPlugin(env) {
  const mergedEnv = { ...process.env, ...env };

  const mountHandler = (req, res) => {
    let rawBody = '';
    let aborted = false;

    req.on('data', (chunk) => {
      rawBody += chunk.toString();
      if (Buffer.byteLength(rawBody, 'utf8') > MAX_BODY_BYTES) {
        aborted = true;
        res.statusCode = 413;
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(JSON.stringify({ ok: false, error: 'Request payload is too large.' }));
        req.destroy();
      }
    });

    req.on('end', async () => {
      if (aborted) return;
      const ip =
        String(req.headers['x-forwarded-for'] || '')
          .split(',')[0]
          .trim() ||
        req.socket?.remoteAddress ||
        '127.0.0.1';

      const result = await handleEnquiryRequest({
        method: req.method,
        headers: req.headers,
        ip,
        rawBody,
        env: mergedEnv,
        allowLocalFallback: true,
      });

      res.statusCode = result.status;
      for (const [key, value] of Object.entries(result.headers)) {
        res.setHeader(key, value);
      }
      if (result.status === 204) {
        res.end();
        return;
      }
      res.end(JSON.stringify(result.body));
    });
  };

  return {
    name: 'tech-by-teddy-local-enquiry-api',
    configureServer(server) {
      server.middlewares.use('/api/send-enquiry', mountHandler);
      server.middlewares.use('/api/enquiry', mountHandler);
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react(), localEnquiryApiPlugin(env)],
    server: {
      watch: {
        ignored: ['**/data/**'],
      },
    },
    build: {
      outDir: 'dist',
      sourcemap: false,
    },
  };
});
