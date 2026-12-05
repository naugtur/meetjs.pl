import { newsIssue20261201 } from './editions/2026-12-01';
import {
  newsIssueSchema,
  type DeckCustomization,
  type NewsIssue,
  type NewsLang,
  type NewsTopic,
} from './schema';

export * from './schema';

const RAW_ISSUES: NewsIssue[] = [newsIssue20261201];

export const NEWS_ISSUES: NewsIssue[] = RAW_ISSUES.map((issue) =>
  newsIssueSchema.parse(issue),
).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

export function getNewsIssue(slug: string): NewsIssue | undefined {
  return NEWS_ISSUES.find((issue) => issue.slug === slug);
}

export function getLatestNewsIssue(): NewsIssue {
  return NEWS_ISSUES[0];
}

export function filterIssueTopics(
  issue: NewsIssue,
  selectedTopicIds?: string[] | null,
): NewsTopic[] {
  if (!selectedTopicIds || selectedTopicIds.length === 0) {
    return issue.topics;
  }
  const allowed = new Set(selectedTopicIds);
  const filtered = issue.topics.filter((topic) => allowed.has(topic.id));
  return filtered.length > 0 ? filtered : issue.topics;
}

export function formatPace(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = String(seconds % 60).padStart(2, '0');
  return `${mins}:${secs}`;
}

export function estimateDurationMinutes(
  topics: NewsTopic[],
  options: {
    includeNewsletters?: boolean;
    includeDiscussion?: boolean;
    hasCustomSlide?: boolean;
  } = {},
): number {
  const baseSeconds =
    30 + // cover
    topics.reduce((acc, topic) => acc + topic.paceSeconds, 0) +
    (options.hasCustomSlide ? 60 : 0) +
    (options.includeNewsletters !== false ? 45 : 0) +
    (options.includeDiscussion !== false ? 30 : 0);

  return Math.max(1, Math.round(baseSeconds / 60));
}

export function formatIssueDate(isoDate: string, lang: NewsLang): string {
  const parsed = new Date(`${isoDate}T12:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat(lang === 'pl' ? 'pl-PL' : 'en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(parsed);
}

export function buildDeckQueryString(
  issue: NewsIssue,
  customization: DeckCustomization,
): string {
  const params = new URLSearchParams();
  params.set('lang', customization.lang);
  if (customization.city.trim()) params.set('city', customization.city.trim());
  if (customization.event.trim())
    params.set('event', customization.event.trim());
  if (customization.dateLabel.trim()) {
    params.set('date', customization.dateLabel.trim());
  }
  if (
    customization.selectedTopicIds.length > 0 &&
    customization.selectedTopicIds.length < issue.topics.length
  ) {
    params.set('topics', customization.selectedTopicIds.join(','));
  }
  if (!customization.includeNewsletters) {
    params.set('newsletters', '0');
  }
  if (!customization.includeDiscussion) {
    params.set('discussion', '0');
  }
  if (
    customization.customSlide &&
    customization.customSlide.title.trim().length > 0
  ) {
    params.set('customTitle', customization.customSlide.title.trim());
    const cleanBullets = customization.customSlide.bullets
      .map((line) => line.trim())
      .filter(Boolean);
    if (cleanBullets.length > 0) {
      params.set('customPoints', cleanBullets.join('|'));
    }
  }
  return params.toString();
}

export function buildSpeakingMarkdown(
  issue: NewsIssue,
  customization: DeckCustomization,
): string {
  const { lang } = customization;
  const topics = filterIssueTopics(issue, customization.selectedTopicIds);
  const minutes = estimateDurationMinutes(topics, {
    includeNewsletters: customization.includeNewsletters,
    includeDiscussion: customization.includeDiscussion,
    hasCustomSlide: Boolean(customization.customSlide?.title.trim()),
  });

  const lines: string[] = [
    `# ${customization.event} ${customization.city} — ${issue.title[lang]} (${customization.dateLabel})`,
    lang === 'pl'
      ? `**Ściąga mówcy (~${minutes} min)**`
      : `**Speaking cheat sheet (~${minutes} min)**`,
    '',
  ];

  let slideNumber = 1;
  lines.push(
    lang === 'pl'
      ? `### Slajd ${slideNumber} · Okładka (~0:30)`
      : `### Slide ${slideNumber} · Cover (~0:30)`,
  );
  lines.push(
    lang === 'pl'
      ? `Cześć ${customization.city}! Mamy szybki ${issue.title.pl} — ${topics.length} tematów w około ${minutes} minut, po parę zdań na każdy temat.`
      : `Hey ${customization.city}! Let's do a quick ${issue.title.en} — ${topics.length} topics in around ${minutes} minutes, just a few sentences on each.`,
  );
  lines.push('');

  if (customization.customSlide?.title.trim()) {
    slideNumber += 1;
    lines.push(
      `### ${lang === 'pl' ? 'Slajd' : 'Slide'} ${slideNumber} · ${customization.customSlide.title.trim()} (~1:00)`,
    );
    for (const point of customization.customSlide.bullets
      .map((b) => b.trim())
      .filter(Boolean)) {
      lines.push(`- ${point}`);
    }
    lines.push('');
  }

  for (const [idx, topic] of topics.entries()) {
    slideNumber += 1;
    const num = String(idx + 1).padStart(2, '0');
    lines.push(
      `### ${lang === 'pl' ? 'Slajd' : 'Slide'} ${slideNumber} · ${num} ${topic.title[lang]} (~${formatPace(topic.paceSeconds)})`,
    );
    for (const para of topic.speakerNotes[lang]) {
      lines.push(para);
    }
    lines.push('');
  }

  if (customization.includeNewsletters) {
    slideNumber += 1;
    lines.push(
      lang === 'pl'
        ? `### Slajd ${slideNumber} · Polecane newslettery (~0:45)`
        : `### Slide ${slideNumber} · Newsletters worth subscribing to (~0:45)`,
    );
    lines.push(
      lang === 'pl'
        ? 'Każdy temat z dzisiejszej prezki przyszedł na maila z tych newsletterów — zróbcie zdjęcie slajdu!'
        : 'Every single story in this talk came straight from these newsletters — feel free to snap a photo!',
    );
    lines.push('');
  }

  if (customization.includeDiscussion) {
    slideNumber += 1;
    lines.push(
      lang === 'pl'
        ? `### Slajd ${slideNumber} · Outro (~0:30)`
        : `### Slide ${slideNumber} · Outro (~0:30)`,
    );
    lines.push(
      lang === 'pl'
        ? `Dzięki ${customization.city}! Zostawiam 3 pytania do rozmów przy piwie.`
        : `Thanks ${customization.city}! Leaving 3 conversation starters for after the talk.`,
    );
  }

  return lines.join('\n');
}
