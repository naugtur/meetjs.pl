import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  formatIssueDate,
  getNewsIssue,
  type DeckCustomization,
  type NewsLang,
} from '@/content/news-blitz';
import { NewsSlideDeck } from '@/components/NewsBlitz/NewsSlideDeck';
import { getLanguage } from '@/tolgee/language';

function pickFirst(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const issue = getNewsIssue(slug);
  if (!issue) {
    return { title: 'Slides Not Found | meet.js' };
  }
  return {
    title: `${issue.title.en} — Slides (${issue.publishedAt}) | meet.js`,
    description: issue.subtitle.en,
    robots: { index: false, follow: true },
  };
}

export default async function NewsSlidesPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { slug } = await params;
  const issue = getNewsIssue(slug);
  if (!issue) {
    notFound();
  }

  const query = await searchParams;
  const siteLocale = await getLanguage();

  const rawLang = pickFirst(query.lang);
  const lang: NewsLang =
    rawLang === 'pl' || rawLang === 'en'
      ? rawLang
      : siteLocale === 'pl'
        ? 'pl'
        : 'en';

  const city = pickFirst(query.city)?.trim() || issue.defaultCity;
  const event = pickFirst(query.event)?.trim() || issue.defaultEvent;
  const dateLabel =
    pickFirst(query.date)?.trim() || formatIssueDate(issue.publishedAt, lang);

  const rawTopics = pickFirst(query.topics);
  const selectedTopicIds = rawTopics
    ? rawTopics
        .split(',')
        .map((id) => id.trim())
        .filter(Boolean)
    : issue.topics.map((t) => t.id);

  const includeNewsletters = pickFirst(query.newsletters) !== '0';
  const includeDiscussion = pickFirst(query.discussion) !== '0';
  const isPresenter = pickFirst(query.presenter) !== undefined;

  const customTitle = pickFirst(query.customTitle)?.trim();
  const customPoints = pickFirst(query.customPoints)
    ?.split('|')
    .map((p) => p.trim())
    .filter(Boolean);

  const customization: DeckCustomization = {
    lang,
    city,
    event,
    dateLabel,
    selectedTopicIds,
    includeNewsletters,
    includeDiscussion,
    customSlide: customTitle
      ? { title: customTitle, bullets: customPoints ?? [] }
      : null,
  };

  return (
    <NewsSlideDeck
      issue={issue}
      customization={customization}
      isPresenter={isPresenter}
    />
  );
}
