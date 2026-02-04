import { z } from 'zod';

export const ProjectSchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string()
});

export const ProjectCreateSchema = z.object({
  name: z.string().min(1),
  slug: z.string().min(1)
});

export const ProjectUpdateSchema = z.object({
  name: z.string().min(1).optional(),
  slug: z.string().min(1).optional()
});

export const SiteSchema = z.object({
  id: z.string(),
  projectId: z.string(),
  name: z.string(),
  domain: z.string()
});

export const SiteCreateSchema = z.object({
  projectId: z.string(),
  name: z.string().min(1),
  domain: z.string().min(1)
});

export const SiteUpdateSchema = z.object({
  name: z.string().min(1).optional(),
  domain: z.string().min(1).optional()
});

export const EnvironmentSchema = z.object({
  id: z.string(),
  siteId: z.string(),
  name: z.string(),
  slug: z.string()
});

export const EnvironmentCreateSchema = z.object({
  siteId: z.string(),
  name: z.string().min(1),
  slug: z.string().min(1)
});

export const EnvironmentUpdateSchema = z.object({
  name: z.string().min(1).optional(),
  slug: z.string().min(1).optional()
});
