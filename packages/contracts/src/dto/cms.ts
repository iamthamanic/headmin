import { z } from 'zod';

export const CmsProviderSchema = z.enum(['STORYBLOK', 'PAYLOAD', 'STRAPI']);

export const CmsConnectionCreateSchema = z.object({
  projectId: z.string(),
  provider: CmsProviderSchema,
  name: z.string().min(1),
  credentials: z.record(z.string(), z.any())
});

export const CmsConnectionTestSchema = z.object({
  connectionId: z.string()
});

export const CmsMappingCreateSchema = z.object({
  connectionId: z.string(),
  mappingJson: z.any()
});

export const CmsMappingPublishSchema = z.object({
  id: z.string()
});

export const CmsActivateSchema = z.object({
  connectionId: z.string(),
  mappingId: z.string()
});

export const CmsResolveBySlugQuerySchema = z.object({
  envId: z.string(),
  slug: z.string(),
  locale: z.string().optional()
});

export const CanonicalPageSchema = z.object({
  slug: z.string(),
  locale: z.string().optional(),
  seo: z.record(z.string(), z.any()).optional(),
  blocks: z.array(z.any()).default([])
});

export const CanonicalAssetSchema = z.object({
  url: z.string(),
  mime: z.string().optional(),
  meta: z.record(z.string(), z.any()).optional()
});

export const CmsResolveResultSchema = z.object({
  page: CanonicalPageSchema.optional(),
  asset: CanonicalAssetSchema.optional(),
  raw: z.any().optional()
});

export const CmsIntrospectResultSchema = z.object({
  contentTypes: z.array(z.string()).default([]),
  sampleSlugs: z.array(z.string()).default([]),
  raw: z.any().optional()
});
