import type {
  NewsAccent,
  NewsIssue,
  NewsLang,
  NewsTopic,
} from '@/content/news-blitz/schema';

export interface NewsRssSource {
  id: string;
  name: string;
  shortName: string;
  url: string;
  siteUrl: string;
  category: { en: string; pl: string };
  accent: NewsAccent;
  lang: NewsLang;
}

export interface LiveNewsItem {
  id: string;
  sourceId: string;
  sourceName: string;
  category: { en: string; pl: string };
  accent: NewsAccent;
  title: string;
  url: string;
  publishedAt: string; // ISO date YYYY-MM-DD
  summary: string;
  lang: NewsLang;
}

export const NEWS_RSS_SOURCES: NewsRssSource[] = [
  {
    id: 'js-weekly',
    name: 'JavaScript Weekly',
    shortName: 'JS Weekly',
    url: 'https://javascriptweekly.com/rss/',
    siteUrl: 'https://javascriptweekly.com/',
    category: { en: 'JavaScript', pl: 'JavaScript' },
    accent: 'lime',
    lang: 'en',
  },
  {
    id: 'frontend-focus',
    name: 'Frontend Focus',
    shortName: 'Frontend Focus',
    url: 'https://frontendfoc.us/rss/',
    siteUrl: 'https://frontendfoc.us/',
    category: { en: 'Web Platform', pl: 'Web Platform' },
    accent: 'teal',
    lang: 'en',
  },
  {
    id: 'react-status',
    name: 'React Status',
    shortName: 'React Status',
    url: 'https://react.statuscode.com/rss/',
    siteUrl: 'https://react.statuscode.com/',
    category: { en: 'React', pl: 'React' },
    accent: 'teal',
    lang: 'en',
  },
  {
    id: 'node-weekly',
    name: 'Node Weekly',
    shortName: 'Node Weekly',
    url: 'https://nodeweekly.com/rss/',
    siteUrl: 'https://nodeweekly.com/',
    category: { en: 'Node & Runtime', pl: 'Node & Runtime' },
    accent: 'lime',
    lang: 'en',
  },
  {
    id: 'chrome-dev',
    name: 'Chrome for Developers',
    shortName: 'Chrome',
    url: 'https://developer.chrome.com/static/blog/feed.xml',
    siteUrl: 'https://developer.chrome.com/blog',
    category: { en: 'Browsers', pl: 'Przeglądarki' },
    accent: 'teal',
    lang: 'en',
  },
  {
    id: 'web-dev',
    name: 'web.dev',
    shortName: 'web.dev',
    url: 'https://web.dev/feed.xml',
    siteUrl: 'https://web.dev/',
    category: { en: 'Web Platform', pl: 'Web Platform' },
    accent: 'teal',
    lang: 'en',
  },
  {
    id: 'vite-blog',
    name: 'Vite Blog',
    shortName: 'Vite',
    url: 'https://vite.dev/blog.rss',
    siteUrl: 'https://vite.dev/blog',
    category: { en: 'Tooling', pl: 'Tooling' },
    accent: 'lime',
    lang: 'en',
  },
  {
    id: 'svelte-blog',
    name: 'Svelte Blog',
    shortName: 'Svelte',
    url: 'https://svelte.dev/blog/rss.xml',
    siteUrl: 'https://svelte.dev/blog',
    category: { en: 'Frameworks', pl: 'Frameworki' },
    accent: 'amber',
    lang: 'en',
  },
  {
    id: 'przeprogramowani',
    name: 'Przeprogramowani',
    shortName: 'Przeprogramowani',
    url: 'https://przeprogramowani.substack.com/feed',
    siteUrl: 'https://przeprogramowani.substack.com/',
    category: { en: 'Polish Dev Weekly', pl: 'Polski Newsletter' },
    accent: 'amber',
    lang: 'pl',
  },
];

const NAMED_ENTITIES: Record<string, string> = {
  nbsp: ' ',
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  mdash: '—',
  ndash: '–',
  rsquo: '’',
  lsquo: '‘',
  rdquo: '”',
  ldquo: '“',
};

export function decodeHtmlEntities(input: string): string {
  const unwrapped = input.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1');
  return unwrapped.replace(
    /&(#x[0-9a-fA-F]+|#\d+|[a-zA-Z]+);/g,
    (match, entity: string) => {
      if (entity.startsWith('#x') || entity.startsWith('#X')) {
        const code = parseInt(entity.slice(2), 16);
        return Number.isNaN(code) ? match : String.fromCodePoint(code);
      }
      if (entity.startsWith('#')) {
        const code = parseInt(entity.slice(1), 10);
        return Number.isNaN(code) ? match : String.fromCodePoint(code);
      }
      return NAMED_ENTITIES[entity.toLowerCase()] ?? match;
    },
  );
}

export function stripHtmlToText(html: string): string {
  const decoded = decodeHtmlEntities(html);
  const out: string[] = [];
  let i = 0;
  let ignoredTag: 'script' | 'style' | null = null;

  while (i < decoded.length) {
    if (decoded[i] === '<') {
      const closeIdx = decoded.indexOf('>', i + 1);
      if (closeIdx === -1) break;
      const tagBody = decoded
        .slice(i + 1, closeIdx)
        .trim()
        .toLowerCase();
      const tagNameMatch = tagBody.match(/^(\/?)([a-z0-9]+)/);
      if (tagNameMatch) {
        const isClosing = tagNameMatch[1] === '/';
        const tagName = tagNameMatch[2];
        if (!isClosing && (tagName === 'script' || tagName === 'style')) {
          ignoredTag = tagName;
        } else if (isClosing && tagName === ignoredTag) {
          ignoredTag = null;
        }
      }
      out.push(' ');
      i = closeIdx + 1;
      continue;
    }

    if (!ignoredTag) {
      out.push(decoded[i]);
    }
    i += 1;
  }

  return out
    .join('')
    .replace(/\u200b/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractTag(block: string, tagName: string): string {
  const regex = new RegExp(
    `<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`,
    'i',
  );
  const match = block.match(regex);
  return match ? match[1].trim() : '';
}

function extractLink(block: string): string {
  const direct = extractTag(block, 'link');
  if (direct) return decodeHtmlEntities(direct).trim();
  const atomMatch = block.match(/<link[^>]+href=["']([^"']+)["'][^>]*>/i);
  return atomMatch ? decodeHtmlEntities(atomMatch[1]).trim() : '';
}

function cleanSummary(rawHtml: string, title: string): string {
  let text = stripHtmlToText(rawHtml);
  // Strip common Cooperpress newsletter header boilerplate
  text = text
    .replace(/^#\d+\s*[—-]\s*[A-Za-z]+\s+\d+,\s+\d{4}\s*/i, '')
    .replace(/^Read on the Web\s*/i, '')
    .replace(/^Together with\s+\S+(?:\s+\S+)?\s*/i, '')
    .replace(/^View this post on the web at\s+\S+\s*/i, '')
    .trim();

  if (text.toLowerCase().startsWith(title.toLowerCase())) {
    text = text
      .slice(title.length)
      .replace(/^[\s:—–-]+/, '')
      .trim();
  }

  if (text.length <= 240) return text;
  const cut = text.slice(0, 240);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 140 ? cut.slice(0, lastSpace) : cut).trim()}…`;
}

function slugId(sourceId: string, url: string, idx: number): string {
  const tail = url
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(-36);
  return `${sourceId}-${tail || idx}`.replace(/[^a-z0-9-]/g, '');
}

export function parseRssXml(
  xml: string,
  source: NewsRssSource,
  limit = 4,
): LiveNewsItem[] {
  const itemMatches =
    xml.match(/<item[\s>][\s\S]*?<\/item>/gi) ??
    xml.match(/<entry[\s>][\s\S]*?<\/entry>/gi) ??
    [];

  const results: LiveNewsItem[] = [];

  for (const [idx, block] of itemMatches.entries()) {
    if (results.length >= limit) break;

    const rawTitle = extractTag(block, 'title');
    const title = stripHtmlToText(rawTitle);
    const url = extractLink(block);
    if (!title || !url || !/^https?:\/\//i.test(url)) continue;

    const rawDate =
      extractTag(block, 'pubDate') ||
      extractTag(block, 'published') ||
      extractTag(block, 'updated');
    const parsedDate = rawDate ? new Date(rawDate) : new Date();
    const publishedAt = Number.isNaN(parsedDate.getTime())
      ? new Date().toISOString().slice(0, 10)
      : parsedDate.toISOString().slice(0, 10);

    const rawDesc =
      extractTag(block, 'description') ||
      extractTag(block, 'summary') ||
      extractTag(block, 'content:encoded');
    const summary = cleanSummary(rawDesc, title);

    results.push({
      id: slugId(source.id, url, idx),
      sourceId: source.id,
      sourceName: source.name,
      category: source.category,
      accent: source.accent,
      title,
      url,
      publishedAt,
      summary: summary || `${source.name} — ${title}`,
      lang: source.lang,
    });
  }

  return results;
}

export interface LiveFeedResult {
  items: LiveNewsItem[];
  fetchedAt: string;
  activeSources: number;
}

export async function getLiveFrontendNews(options?: {
  maxAgeDays?: number;
  limitPerSource?: number;
}): Promise<LiveFeedResult> {
  const maxAgeDays = options?.maxAgeDays ?? 35;
  const limitPerSource = options?.limitPerSource ?? 3;
  const cutoffMs = Date.now() - maxAgeDays * 24 * 60 * 60 * 1000;

  const settled = await Promise.allSettled(
    NEWS_RSS_SOURCES.map(async (source) => {
      const response = await fetch(source.url, {
        headers: { 'user-agent': 'meetjs-pl-news-blitz/1.0' },
        next: { revalidate: 21600 }, // 6h ISR cache
        signal: AbortSignal.timeout(7000),
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const xml = await response.text();
      return parseRssXml(xml, source, limitPerSource);
    }),
  );

  const seenUrls = new Set<string>();
  const freshItems: LiveNewsItem[] = [];
  const fallbackItems: LiveNewsItem[] = [];
  let activeSources = 0;

  for (const result of settled) {
    if (result.status !== 'fulfilled') continue;
    if (result.value.length > 0) activeSources += 1;

    for (const item of result.value) {
      if (seenUrls.has(item.url)) continue;
      seenUrls.add(item.url);

      const itemTime = new Date(`${item.publishedAt}T12:00:00Z`).getTime();
      if (!Number.isNaN(itemTime) && itemTime >= cutoffMs) {
        freshItems.push(item);
      } else {
        fallbackItems.push(item);
      }
    }
  }

  const combined =
    freshItems.length >= 6
      ? freshItems
      : [...freshItems, ...fallbackItems.slice(0, 12)];

  combined.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

  return {
    items: combined.slice(0, 30),
    fetchedAt: new Date().toISOString(),
    activeSources,
  };
}

export function buildLiveIssueFromItems(
  items: LiveNewsItem[],
  options: { city: string; event: string; dateLabel: string },
): NewsIssue {
  const topics: NewsTopic[] = items.map((item) => ({
    id: item.id,
    category: {
      en: `${item.category.en} · ${item.sourceName}`,
      pl: `${item.category.pl} · ${item.sourceName}`,
    },
    accent: item.accent,
    title: { en: item.title, pl: item.title },
    lead: { en: item.summary, pl: item.summary },
    paceSeconds: 60,
    speakerNotes: {
      en: [
        `${item.title} (from ${item.sourceName}, ${item.publishedAt}).`,
        item.summary,
        `Source: ${item.url}`,
      ],
      pl: [
        `${item.title} (źródło: ${item.sourceName}, ${item.publishedAt}).`,
        item.summary,
        `Link: ${item.url}`,
      ],
    },
    cardsLayout: '2-col',
    cards: [
      {
        title: { en: 'What happened?', pl: 'O co chodzi?' },
        accent: item.accent,
        body: { en: item.summary, pl: item.summary },
        sources: [{ label: item.sourceName, url: item.url }],
      },
      {
        title: { en: 'Source & date', pl: 'Źródło i data' },
        bullets: [
          {
            en: `Published: ${item.publishedAt}`,
            pl: `Data publikacji: ${item.publishedAt}`,
          },
          {
            en: `Newsletter / Blog: ${item.sourceName}`,
            pl: `Newsletter / Blog: ${item.sourceName}`,
          },
        ],
      },
    ],
  }));

  const todayIso = new Date().toISOString().slice(0, 10);

  return {
    slug: `live-${todayIso}`,
    publishedAt: todayIso,
    defaultEvent: options.event || 'pub.meet.js',
    defaultCity: options.city || 'Warszawa',
    festiveLogo: new Date().getMonth() === 11,
    title: {
      en: 'Frontend News Blitz',
      pl: 'Frontend News Blitz',
    },
    subtitle: {
      en: 'Fresh JavaScript & frontend highlights pulled live from community newsletters.',
      pl: 'Świeże nowości JS i frontendu pobrane prosto z newsletterów społeczności.',
    },
    description: {
      en: 'Live custom deck built from the latest RSS feeds.',
      pl: 'Prezentacja na żywo wygenerowana z najnowszych kanałów RSS.',
    },
    topics,
    newsletterGroups: [
      {
        title: { en: 'Weekly Newsletters', pl: 'Newslettery tygodniowe' },
        accent: 'lime',
        items: NEWS_RSS_SOURCES.slice(0, 4).map((s) => ({
          name: s.name,
          description: s.category,
          url: s.siteUrl,
          shortUrl: s.siteUrl.replace(/^https?:\/\//, '').replace(/\/$/, ''),
        })),
      },
      {
        title: {
          en: 'Browsers, Tooling & Blogs',
          pl: 'Przeglądarki, Tooling i Blogi',
        },
        accent: 'teal',
        items: NEWS_RSS_SOURCES.slice(4).map((s) => ({
          name: s.name,
          description: s.category,
          url: s.siteUrl,
          shortUrl: s.siteUrl.replace(/^https?:\/\//, '').replace(/\/$/, ''),
        })),
      },
    ],
    discussionQuestions: [
      {
        title: { en: '1. Biggest takeaway', pl: '1. Największe zaskoczenie' },
        accent: 'lime',
        question: {
          en: 'Which release or feature from this week would you actually try in production?',
          pl: 'Którą nowość z tego tygodnia faktycznie wrzucilibyście u siebie na produkcję?',
        },
      },
      {
        title: { en: '2. Tooling & DX', pl: '2. Tooling i DX' },
        accent: 'teal',
        question: {
          en: 'Is your current stack getting simpler or more complex this year?',
          pl: 'Czy Wasz obecny stack w tym roku staje się prostszy, czy bardziej skomplikowany?',
        },
      },
      {
        title: { en: '3. Next meetup', pl: '3. Następny meetup' },
        accent: 'amber',
        question: {
          en: 'What topic should someone pitch as a 15-minute lightning talk next month?',
          pl: 'Jaki temat warto wrzucić jako 15-minutowy lightning talk na kolejnym spotkaniu?',
        },
      },
    ],
  };
}
