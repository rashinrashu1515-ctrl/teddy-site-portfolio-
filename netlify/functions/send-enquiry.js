import { handleEnquiryRequest } from '../../api/_lib/enquiryService.js';

export async function handler(event) {
  const ip =
    String(
      event.headers?.['x-nf-client-connection-ip'] ||
        event.headers?.['x-forwarded-for'] ||
        ''
    )
      .split(',')[0]
      .trim() || 'unknown';

  const result = await handleEnquiryRequest({
    method: event.httpMethod,
    headers: event.headers || {},
    ip,
    rawBody: event.body || '{}',
    env: process.env,
    allowLocalFallback: false,
  });

  return {
    statusCode: result.status,
    headers: result.headers,
    body: result.body === null ? '' : JSON.stringify(result.body),
  };
}
