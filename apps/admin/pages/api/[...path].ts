/**
 * Proxy-API-Route: leitet alle /api/* Anfragen an die Backend-API (Port 4000) weiter.
 * Damit funktioniert der Login auch ohne CORS und mit stabiler Weiterleitung.
 */

import type { NextApiRequest, NextApiResponse } from 'next';

const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export const config = {
  api: {
    bodyParser: false
  }
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const path = (req.query.path as string[]) || [];
  const targetPath = path.length ? path.join('/') : '';
  const targetUrl = targetPath ? `${BACKEND_URL}/${targetPath}` : BACKEND_URL;

  const headers: Record<string, string> = { 'content-type': 'application/json' };
  const skipHeaders = ['host', 'connection', 'content-length'];
  Object.entries(req.headers).forEach(([key, value]) => {
    if (value && typeof value === 'string' && !skipHeaders.includes(key.toLowerCase())) {
      headers[key] = value;
    }
  });

  try {
    const rawBody = req.method !== 'GET' && req.method !== 'HEAD' ? await getRawBody(req) : undefined;
    const body: BodyInit | undefined = rawBody && rawBody.length > 0 ? (rawBody as unknown as BodyInit) : undefined;
    const backendRes = await fetch(targetUrl, {
      method: req.method || 'GET',
      headers,
      body
    });

    const contentType = backendRes.headers.get('content-type') || '';
    const data = contentType.includes('application/json')
      ? await backendRes.json()
      : await backendRes.text();

    res.status(backendRes.status);
    backendRes.headers.forEach((value, key) => {
      if (!['transfer-encoding'].includes(key.toLowerCase())) {
        res.setHeader(key, value);
      }
    });
    if (typeof data === 'object') {
      res.json(data);
    } else {
      res.send(data);
    }
  } catch (err) {
    console.error('[api proxy]', targetUrl, err);
    res.status(502).json({
      error: 'Backend nicht erreichbar',
      details: 'Stelle sicher, dass die API unter ' + BACKEND_URL + ' läuft (z. B. pnpm dev im Ordner apps/api).'
    });
  }
}

function getRawBody(req: NextApiRequest): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}
