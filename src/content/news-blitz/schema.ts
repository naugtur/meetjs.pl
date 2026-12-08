import { z } from 'zod';

export const newsLangSchema = z.enum(['en', 'pl']);
export type NewsLang = z.infer<typeof newsLangSchema>;

export const newsAccentSchema = z.enum(['lime', 'teal', 'amber', 'coral']);
export type NewsAccent = z.infer<typeof newsAccentSchema>;

export const localizedTextSchema = z.object({
  en: z.string().min(1),
  pl: z.string().min(1),
});
export type LocalizedText = z.infer<typeof localizedTextSchema>;

export const newsSourceSchema = z.object({
  label: z.string().min(1),
  url: z.string().url(),
});
export type NewsSource = z.infer<typeof newsSourceSchema>;

export const newsStatSchema = z.object({
  value: z.string().min(1),
  label: localizedTextSchema,
  accent: newsAccentSchema.optional(),
});
export type NewsStat = z.infer<typeof newsStatSchema>;

export const newsCardSchema = z.object({
  title: localizedTextSchema,
  body: localizedTextSchema.optional(),
  bullets: z.array(localizedTextSchema).optional(),
  code: z.string().optional(),
  stats: z.array(newsStatSchema).optional(),
  sources: z.array(newsSourceSchema).optional(),
  accent: newsAccentSchema.optional(),
  soundDemo: z.boolean().optional(),
});
export type NewsCard = z.infer<typeof newsCardSchema>;

export const newsTopicSchema = z.object({
  id: z
    .string()
    .min(1)
    .regex(/^[a-z0-9-]+$/),
  category: localizedTextSchema,
  accent: newsAccentSchema,
  title: localizedTextSchema,
  lead: localizedTextSchema.optional(),
  paceSeconds: z.number().int().min(15).max(300),
  speakerNotes: z.object({
    en: z.array(z.string().min(1)).min(1),
    pl: z.array(z.string().min(1)).min(1),
  }),
  cardsLayout: z.enum(['2-col', '3-col', 'asymmetric']).optional(),
  cards: z.array(newsCardSchema).optional(),
  stats: z.array(newsStatSchema).optional(),
  bullets: z.array(localizedTextSchema).optional(),
  code: z.string().optional(),
  callout: localizedTextSchema.optional(),
  sources: z.array(newsSourceSchema).optional(),
});
export type NewsTopic = z.infer<typeof newsTopicSchema>;

export const newsNewsletterGroupSchema = z.object({
  title: localizedTextSchema,
  accent: newsAccentSchema,
  items: z.array(
    z.object({
      name: z.string().min(1),
      description: localizedTextSchema,
      url: z.string().url(),
      shortUrl: z.string().min(1),
    }),
  ),
});
export type NewsNewsletterGroup = z.infer<typeof newsNewsletterGroupSchema>;

export const newsDiscussionQuestionSchema = z.object({
  title: localizedTextSchema,
  question: localizedTextSchema,
  accent: newsAccentSchema,
});
export type NewsDiscussionQuestion = z.infer<
  typeof newsDiscussionQuestionSchema
>;

export const newsIssueSchema = z.object({
  slug: z
    .string()
    .min(1)
    .regex(/^[a-z0-9-]+$/),
  publishedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  defaultEvent: z.string().min(1),
  defaultCity: z.string().min(1),
  festiveLogo: z.boolean().optional(),
  title: localizedTextSchema,
  subtitle: localizedTextSchema,
  description: localizedTextSchema,
  topics: z.array(newsTopicSchema).min(1),
  newsletterGroups: z.array(newsNewsletterGroupSchema).min(1),
  discussionQuestions: z.array(newsDiscussionQuestionSchema).min(1),
});
export type NewsIssue = z.infer<typeof newsIssueSchema>;

export interface CustomCitySlide {
  title: string;
  bullets: string[];
}

export interface DeckCustomization {
  lang: NewsLang;
  city: string;
  event: string;
  dateLabel: string;
  selectedTopicIds: string[];
  includeNewsletters: boolean;
  includeDiscussion: boolean;
  customSlide?: CustomCitySlide | null;
}
