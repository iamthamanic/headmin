import { z } from 'zod';

export const FormCreateSchema = z.object({
  projectId: z.string(),
  name: z.string().min(1),
  schemaJson: z.any().optional()
});

export const FormUpdateSchema = z.object({
  name: z.string().min(1).optional(),
  schemaJson: z.any().optional()
});

export const FormPublishSchema = z.object({
  id: z.string()
});

export const FormRuntimeResponseSchema = z.object({
  formId: z.string(),
  versionId: z.string(),
  schemaJson: z.any()
});

export const FormSubmissionSchema = z.object({
  dataJson: z.any(),
  sourceUrl: z.string().optional()
});
