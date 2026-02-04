import { describe, it, expect } from 'vitest';
import { storyblokConnector } from '../src/storyblokConnector';

describe('storyblok connector', () => {
  it('exposes required methods', () => {
    expect(storyblokConnector.provider).toBe('STORYBLOK');
    expect(typeof storyblokConnector.testConnection).toBe('function');
    expect(typeof storyblokConnector.introspect).toBe('function');
    expect(typeof storyblokConnector.resolveBySlug).toBe('function');
    expect(typeof storyblokConnector.verifyWebhook).toBe('function');
    expect(typeof storyblokConnector.translateWebhook).toBe('function');
  });
});
