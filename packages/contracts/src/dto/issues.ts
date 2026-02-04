import { z } from 'zod';

export const IssueCreateSchema = z.object({
  projectId: z.string(),
  title: z.string().min(1),
  source: z.string().optional(),
  cmsRefId: z.string().optional(),
  component: z.string().optional(),
  field: z.string().optional(),
  confidence: z.number().min(0).max(1).optional()
});

export const IssueUpdateSchema = z.object({
  status: z.enum(['OPEN', 'IN_PROGRESS', 'RESOLVED']).optional(),
  title: z.string().min(1).optional(),
  component: z.string().optional(),
  field: z.string().optional(),
  confidence: z.number().min(0).max(1).optional()
});

export const IssueCommentCreateSchema = z.object({
  body: z.string().min(1)
});
