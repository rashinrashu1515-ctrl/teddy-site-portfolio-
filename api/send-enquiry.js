import { handleEnquiryRequest } from './_lib/enquiryService.js';

export default async function handler(req, res) {
  const ip =
    String(req.headers['x-forwarded-for'] || '')
      .split(',')[0]
      .trim() ||
    req.socket?.remoteAddress ||
    'unknown';

  const result = await handleEnquiryRequest({
    method: req.method,
    headers: req.headers,
    ip,
    rawBody: req.body,
    env: process.env,
    allowLocalFallback: false,
  });

  for (const [key, value] of Object.entries(result.headers)) {
    res.setHeader(key, value);
  }
  if (result.status === 204) {
    return res.status(204).end();
  }
  return res.status(result.status).json(result.body);
}
