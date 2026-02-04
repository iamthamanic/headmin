import type { CmsConnector } from '@headmin/contracts';
import type { EventEnvelope } from '@headmin/contracts';

export const strapiConnector: CmsConnector = {
  provider: 'STRAPI',

  async testConnection({ credentials }) {
    const baseUrl = (credentials.baseUrl || credentials.url || '').toString().replace(/\/$/, '');
    const token = credentials.apiToken || credentials.token || credentials.apiKey;
    if (!baseUrl) {
      return { ok: false, details: 'Missing baseUrl in credentials.' };
    }

    const headers: Record<string, string> = { Accept: 'application/json' };
    if (token) headers['Authorization'] = `Bearer ${token}`;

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
    const token = credentials.apiToken || credentials.token || credentials.apiKey;
    const headers: Record<string, string> = { Accept: 'application/json' };
    if (token) headers['Authorization'] = `Bearer ${token}`;

    try {
      const res = await fetch(`${baseUrl}/api/content-type-builder/content-types`, { headers });
      if (!res.ok) {
        const fallback = await fetch(`${baseUrl}/api`, { headers });
        if (!fallback.ok) {
          return { contentTypes: [], sampleSlugs: [], raw: { error: await res.text() } };
        }
        const data = await fallback.json();
        const contentTypes = data.contentTypes ? Object.keys(data.contentTypes) : [];
        return { contentTypes, sampleSlugs: [], raw: data };
      }
      const data = await res.json();
      const contentTypes = Array.isArray(data.data) ? data.data.map((c: any) => c.uid || c.apiID) : [];
      return { contentTypes, sampleSlugs: [], raw: data };
    } catch {
      return { contentTypes: [], sampleSlugs: [], raw: {} };
    }
  },

  async resolveBySlug({ slug, credentials }) {
    const baseUrl = (credentials.baseUrl || credentials.url || '').toString().replace(/\/$/, '');
    const token = credentials.apiToken || credentials.token || credentials.apiKey;
    const headers: Record<string, string> = { Accept: 'application/json' };
    if (token) headers['Authorization'] = `Bearer ${token}`;

    try {
      const res = await fetch(`${baseUrl}/api/pages?filters[slug][$eq]=${encodeURIComponent(slug)}`, { headers });
      if (!res.ok) {
        return { raw: { error: await res.text(), status: res.status } };
      }
      const data = await res.json();
      const page = Array.isArray(data.data) ? data.data[0] : data.data;
      return {
        page: page ? { slug, seo: page.attributes?.seo || {}, blocks: page.attributes?.blocks || [] } : undefined,
        raw: data
      };
    } catch (e) {
      return { raw: { error: (e as Error).message } };
    }
  },

  async verifyWebhook() {
    return { ok: false, reason: 'Strapi webhook verification not implemented.' };
  },

  async translateWebhook(): Promise<EventEnvelope[]> {
    return [];
  }
};
