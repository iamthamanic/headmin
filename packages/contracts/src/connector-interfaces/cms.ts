import { z } from 'zod';
import { CmsProviderSchema, CmsIntrospectResultSchema, CmsResolveResultSchema } from '../dto/cms';

export type CmsProvider = z.infer<typeof CmsProviderSchema>;
export type CmsIntrospectResult = z.infer<typeof CmsIntrospectResultSchema>;
export type CmsResolveResult = z.infer<typeof CmsResolveResultSchema>;

export type CmsConnectorTestInput = {
  credentials: Record<string, any>;
};

export type CmsConnectorIntrospectInput = {
  credentials: Record<string, any>;
};

export type CmsResolveBySlugInput = {
  slug: string;
  locale?: string;
  credentials: Record<string, any>;
};

export type WebhookVerifyInput = {
  rawBody: Buffer;
  headers: Record<string, string | undefined>;
  secret?: string;
};

export type WebhookVerifyResult = {
  ok: boolean;
  reason?: string;
};

export type WebhookTranslateInput = {
  body: any;
};

export interface CmsConnector {
  provider: CmsProvider;
  testConnection(input: CmsConnectorTestInput): Promise<{ ok: boolean; details?: string }>
  introspect(input: CmsConnectorIntrospectInput): Promise<CmsIntrospectResult>
  resolveBySlug(input: CmsResolveBySlugInput): Promise<CmsResolveResult>
  verifyWebhook(input: WebhookVerifyInput): Promise<WebhookVerifyResult>
  translateWebhook(input: WebhookTranslateInput): Promise<import('../events').EventEnvelope[]>
}
