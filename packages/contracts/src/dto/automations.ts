import { z } from 'zod';

export const AutomationCreateSchema = z.object({
  projectId: z.string(),
  name: z.string().min(1),
  triggerEvent: z.string().min(1),
  actionType: z.enum(['WEBHOOK', 'NOTIFY', 'REVALIDATE', 'PURGE']),
  actionConfigJson: z.any()
});

export const AutomationEnableSchema = z.object({
  enabled: z.boolean()
});

export const AutomationTestRunSchema = z.object({
  samplePayload: z.any().optional()
});
