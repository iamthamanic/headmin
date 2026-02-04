import type { CmsConnector } from '@headmin/contracts';
import type { EventEnvelope } from '@headmin/contracts';

export const payloadConnector: CmsConnector = {
  provider: 'PAYLOAD',

  async testConnection({ credentials }) {
    const baseUrl = (credentials.baseUrl || credentials.url || '').toString().replace(/\/$/, '');
    const apiKey = credentials.apiKey || credentials.token;
    if (!baseUrl) {
      return { ok: false, details: 'Missing baseUrl in credentials.' };
    }

    const headers: Record<string, string> = { Accept: 'application/json' };
    if (apiKey) headers['Authorization'] = `Bearer ${apiKey}`;

    try {
      const res = await fetch(`${baseUrl}/api`, { method: 'GET', headers });
      if (!res.ok) {
        return { ok: false, details: await res.text() };
      }
      return { ok: true };
    } catch (e) {
      return { ok: false, details: (e as Error).message };
    }
  },

  async introspect({ credentials }) {
    const baseUrl = (credentials.baseUrl || credentials.url || '').toString().replace(/\/$/, '');
    const apiKey = credentials.apiKey || credentials.token;
    const headers: Record<string, string> = { Accept: 'application/json' };
    if (apiKey) headers['Authorization'] = `Bearer ${apiKey}`;

    try {
      const res = await fetch(`${baseUrl}/api`, { headers });
      if (!res.ok) {
        return { contentTypes: [], sampleSlugs: [], raw: { error: await res.text() } };
      }
      const data = await res.json();
      const contentTypes: string[] = data.collections ? Object.keys(data.collections) : [];
      return { contentTypes, sampleSlugs: [], raw: data };
    } catch {
      return { contentTypes: [], sampleSlugs: [], raw: {} };
    }
  },

  async resolveBySlug({ slug, credentials }) {
    const baseUrl = (credentials.baseUrl || credentials.url || '').toString().replace(/\/$/, '');
    const apiKey = credentials.apiKey || credentials.token;
    const headers: Record<string, string> = { Accept: 'application/json' };
    if (apiKey) headers['Authorization'] = `Bearer ${apiKey}`;

    try {
      const res = await fetch(`${baseUrl}/api/pages/${encodeURIComponent(slug)}`, { headers });
      if (!res.ok) {
        return { raw: { error: await res.text(), status: res.status } };
      }
      const data = await res.json();
      return {
        page: { slug, seo: data.meta || {}, blocks: data.layout || [] },
        raw: data
      };
    } catch (e) {
      return { raw: { error: (e as Error).message } };
    }
  },

  async verifyWebhook() {
    return { ok: false, reason: 'Payload webhook verification not implemented.' };
  },

  async translateWebhook(): Promise<EventEnvelope[]> {
    return [];
  }
};
