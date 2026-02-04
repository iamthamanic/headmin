import { z } from 'zod';

export const TargetingRuleSchema = z.object({
  type: z.string(),
  valueJson: z.any()
});

export const IntegrationTemplateCreateSchema = z.object({
  projectId: z.string().optional(),
  name: z.string().min(1),
  providerKey: z.string().min(1),
  configSchemaJson: z.any()
});

export const IntegrationTagCreateSchema = z.object({
  projectId: z.string(),
  templateId: z.string(),
  name: z.string().min(1),
  configJson: z.any(),
  targetingRules: z.array(TargetingRuleSchema).optional()
});

export const IntegrationTagUpdateSchema = z.object({
  name: z.string().min(1).optional(),
  configJson: z.any().optional(),
  targetingRules: z.array(TargetingRuleSchema).optional()
});

export const TagReleaseItemSchema = z.object({
  tagId: z.string(),
  action: z.string()
});

export const TagReleaseCreateSchema = z.object({
  projectId: z.string(),
  name: z.string().min(1),
  items: z.array(TagReleaseItemSchema).default([])
});

export const TagReleasePublishSchema = z.object({
  id: z.string()
});
