import { z } from 'zod';
export const PACKAGES = {
  '30min':  { name: 'SEO Quick Call',          duration: '30 minutes', minutes: 30,  priceCents: 2000 },
  '1hour':  { name: 'SEO Strategy Session',    duration: '1 hour',     minutes: 60,  priceCents: 3500 },
  '2hours': { name: 'SEO Deep Dive Consultation', duration: '2 hours', minutes: 120, priceCents: 6500 },
} as const;
export type PackageKey = keyof typeof PACKAGES;

export const bookingSchema = z.object({
  fullName: z.string().min(2).max(100),
  email: z.string().email().max(200),
  websiteUrl: z.string().url().max(300),
  businessType: z.string().min(2).max(120),
  mainProblem: z.string().min(10).max(2000),
  preferredDate: z.string().min(1),
  preferredTime: z.string().min(1),
  packageType: z.enum(['30min', '1hour', '2hours']),
  subscribeNewsletter: z.boolean().optional(),
  newsletterConsent: z.boolean().optional(),
});
export type BookingInput = z.infer<typeof bookingSchema>;

export const newsletterSchema = z.object({
  email: z.string().email(),
  consent: z.boolean(),
  source: z.string().optional(),
});

export const blogPostSchema = z.object({
  title: z.string().min(3),
  slug: z.string().min(3).regex(/^[a-z0-9-]+$/),
  excerpt: z.string().min(10),
  content: z.string().min(20),
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
  featuredImage: z.string().url().optional().or(z.literal('')),
  category: z.string().min(1),
  tags: z.array(z.string()).default([]),
  author: z.string().default('WebsiteSEOPro'),
  status: z.enum(['draft', 'published']).default('draft'),
});
