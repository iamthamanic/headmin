import { createHmac, timingSafeEqual } from 'crypto';
import type { CmsConnector } from '@headmin/contracts';

export const storyblokConnector: CmsConnector = {
  provider: 'STORYBLOK',

  async testConnection({ credentials }) {
    const token = credentials.token || credentials.apiToken;
    if (!token) {
      return { ok: false, details: 'Missing token in credentials.' };
    }

    const url = `https://api.storyblok.com/v2/cdn/spaces/me?token=${encodeURIComponent(token)}`;
    const res = await fetch(url);
    if (!res.ok) {
      return { ok: false, details: await res.text() };
    }

    return { ok: true };
  },

  async introspect({ credentials }) {
    const token = credentials.token || credentials.apiToken;
    return {
      contentTypes: [],
      sampleSlugs: [],
      raw: {
        note: 'TODO: implement Storyblok introspection with official docs',
        tokenPresent: Boolean(token)
      }
    };
  },

  async resolveBySlug({ slug, locale, credentials }) {
    const token = credentials.token || credentials.apiToken;
    if (!token) {
      return { raw: { error: 'Missing token in credentials.' } };
    }

    const url = new URL(`https://api.storyblok.com/v2/cdn/stories/${slug}`);
    url.searchParams.set('token', token);
    if (locale) {
      url.searchParams.set('language', locale);
    }

    const res = await fetch(url.toString());
    if (!res.ok) {
      return { raw: { error: await res.text(), status: res.status } };
    }

    const data = await res.json();
    const story = data.story || {};

    return {
      page: {
        slug: story.full_slug || slug,
        locale,
        seo: story.content?.seo || {},
        blocks: story.content?.body || []
      },
      raw: data
    };
  },

  async verifyWebhook({ rawBody, headers, secret }) {
    if (!secret) {
      return { ok: false, reason: 'Missing webhook secret.' };
    }
    const signature = headers['x-storyblok-signature'];
    if (!signature) {
      return { ok: false, reason: 'Missing x-storyblok-signature header.' };
    }

    const expected = createHmac('sha256', secret).update(rawBody).digest('hex');
    try {
      const ok = timingSafeEqual(Buffer.from(signature), Buffer.from(expected));
      return { ok, reason: ok ? undefined : 'Signature mismatch.' };
    } catch {
      return { ok: false, reason: 'Signature mismatch.' };
    }
  },

  async translateWebhook({ body }) {
    const events = [] as import('@headmin/contracts').EventEnvelope[];
    const now = new Date().toISOString();

    const event = body?.event || body?.action;
    const story = body?.story || {};
    const slug = story.full_slug || story.slug;

    if (event === 'story_published') {
      events.push({
        id: `evt_${Date.now()}`,
        type: 'content.published',
        ts: now,
        source: 'storyblok',
        payload: { slug, raw: body }
      });
    }

    if (event === 'story_saved' || event === 'story_unpublished') {
      events.push({
        id: `evt_${Date.now()}_upd`,
        type: 'content.updated',
        ts: now,
        source: 'storyblok',
        payload: { slug, raw: body }
      });
    }

    if (body?.comment) {
      events.push({
        id: `evt_${Date.now()}_comment`,
        type: 'comment.created',
        ts: now,
        source: 'storyblok',
        payload: { comment: body.comment, raw: body }
      });
    }

    return events;
  }
};
