#!/usr/bin/env node

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');

const RSS_FEEDS = [
  { name: 'JavaScript Weekly', url: 'https://javascriptweekly.com/rss/' },
  { name: 'Frontend Focus', url: 'https://frontendfoc.us/rss/' },
  { name: 'React Status', url: 'https://react.statuscode.com/rss/' },
  { name: 'Node Weekly', url: 'https://nodeweekly.com/rss/' },
  {
    name: 'Chrome for Developers',
    url: 'https://developer.chrome.com/static/blog/feed.xml',
  },
  { name: 'web.dev', url: 'https://web.dev/feed.xml' },
  { name: 'Vite Blog', url: 'https://vite.dev/blog.rss' },
  { name: 'Svelte Blog', url: 'https://svelte.dev/blog/rss.xml' },
  {
    name: 'Przeprogramowani',
    url: 'https://przeprogramowani.substack.com/feed',
  },
];

// Mirror of src/content/news-blitz/schema.ts for runtime validation in plain Node
const localizedTextSchema = z.object({
  en: z.string().min(1),
  pl: z.string().min(1),
});
const accentSchema = z.enum(['lime', 'teal', 'amber', 'coral']);
const sourceSchema = z.object({
  label: z.string().min(1),
  url: z.string().url(),
});
const statSchema = z.object({
  value: z.string().min(1),
  label: localizedTextSchema,
  accent: accentSchema.optional(),
});
const cardSchema = z.object({
  title: localizedTextSchema,
  body: localizedTextSchema.optional(),
  bullets: z.array(localizedTextSchema).optional(),
  code: z.string().optional(),
  stats: z.array(statSchema).optional(),
  sources: z.array(sourceSchema).optional(),
  accent: accentSchema.optional(),
  soundDemo: z.boolean().optional(),
});
const topicSchema = z.object({
  id: z
    .string()
    .min(1)
    .regex(/^[a-z0-9-]+$/),
  category: localizedTextSchema,
  accent: accentSchema,
  title: localizedTextSchema,
  lead: localizedTextSchema.optional(),
  paceSeconds: z.number().int().min(30).max(180),
  speakerNotes: z.object({
    en: z.array(z.string().min(1)).min(1),
    pl: z.array(z.string().min(1)).min(1),
  }),
  cardsLayout: z.enum(['2-col', '3-col', 'asymmetric']).optional(),
  cards: z.array(cardSchema).optional(),
  stats: z.array(statSchema).optional(),
  bullets: z.array(localizedTextSchema).optional(),
  code: z.string().optional(),
  callout: localizedTextSchema.optional(),
  sources: z.array(sourceSchema).optional(),
});
const newsIssueSchema = z.object({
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
  topics: z.array(topicSchema).min(6).max(12),
  newsletterGroups: z
    .array(
      z.object({
        title: localizedTextSchema,
        accent: accentSchema,
        items: z.array(
          z.object({
            name: z.string().min(1),
            description: localizedTextSchema,
            url: z.string().url(),
            shortUrl: z.string().min(1),
          }),
        ),
      }),
    )
    .min(1),
  discussionQuestions: z
    .array(
      z.object({
        title: localizedTextSchema,
        question: localizedTextSchema,
        accent: accentSchema,
      }),
    )
    .min(3)
    .max(3),
});

const NAMED_ENTITIES = {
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

function decodeEntities(input) {
  const unwrapped = input.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1');
  return unwrapped.replace(
    /&(#x[0-9a-fA-F]+|#\d+|[a-zA-Z]+);/g,
    (match, entity) => {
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

function stripTags(html) {
  const decoded = decodeEntities(html);
  const out = [];
  let i = 0;
  let ignoredTag = null;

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

function extractTag(block, tagName) {
  const m = block.match(
    new RegExp(`<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`, 'i'),
  );
  return m ? m[1].trim() : '';
}

async function fetchRecentFeeds(daysBack) {
  const cutoffMs = Date.now() - daysBack * 24 * 60 * 60 * 1000;
  const results = [];

  await Promise.allSettled(
    RSS_FEEDS.map(async (feed) => {
      const res = await fetch(feed.url, {
        headers: { 'user-agent': 'meetjs-news-blitz-generator/1.0' },
        signal: AbortSignal.timeout(10000),
      });
      if (!res.ok) return;
      const xml = await res.text();
      const blocks = xml.match(/<item[\s>][\s\S]*?<\/item>/gi) ?? [];

      for (const block of blocks.slice(0, 4)) {
        const title = stripTags(extractTag(block, 'title'));
        const link = decodeEntities(extractTag(block, 'link')).trim();
        const pubDate = extractTag(block, 'pubDate');
        const dateObj = pubDate ? new Date(pubDate) : new Date();
        if (Number.isNaN(dateObj.getTime()) || dateObj.getTime() < cutoffMs) {
          continue;
        }
        const desc =
          extractTag(block, 'description') ||
          extractTag(block, 'content:encoded');
        const body = stripTags(desc).slice(0, 3500);
        results.push({
          source: feed.name,
          title,
          link,
          date: dateObj.toISOString().slice(0, 10),
          body,
        });
      }
    }),
  );

  return results.sort((a, b) => b.date.localeCompare(a.date));
}

function buildPrompt(dateSlug, items) {
  const isDecember = dateSlug.split('-')[1] === '12';
  return `You are curating a rapid-fire 15-minute "Frontend News Blitz" slide deck for meet.js / pub.meet.js in Poland.
Generate a single valid JSON object matching the exact NewsIssue schema below, based ONLY on the verified RSS items provided. Do not invent facts, version numbers, or URLs.

Target edition date/slug: "${dateSlug}"
festiveLogo: ${isDecember}

Requirements:
- Return ONLY raw JSON (no markdown fences, no commentary).
- Bilingual: every LocalizedText object MUST have natural, punchy English ("en") and Polish ("pl").
- Select 8 to 10 diverse, high-signal topics across Browsers/CSS, Tooling/Bundlers, Frameworks, Security (use accent "coral" if there is a security alert!), AI/Frontend, and a fun final "For dessert" topic.
- Each topic should have concise slide-ready content (cards, stats, bullets, optional short code snippet, and real source URLs from the RSS items) plus 2-3 conversational speakerNotes paragraphs in both "en" and "pl".
- Include 2 newsletterGroups featuring the real newsletters used, and exactly 3 punchy discussionQuestions for bar/meetup debates.

Schema shape:
{
  "slug": "${dateSlug}",
  "publishedAt": "${dateSlug}",
  "defaultEvent": "pub.meet.js",
  "defaultCity": "Warszawa",
  "festiveLogo": ${isDecember},
  "title": { "en": "Frontend News Blitz", "pl": "Frontend News Blitz" },
  "subtitle": { "en": "...", "pl": "..." },
  "description": { "en": "...", "pl": "..." },
  "topics": [
    {
      "id": "kebab-case-unique-id",
      "category": { "en": "...", "pl": "..." },
      "accent": "lime" | "teal" | "amber" | "coral",
      "title": { "en": "...", "pl": "..." },
      "lead": { "en": "...", "pl": "..." },
      "paceSeconds": 60,
      "speakerNotes": { "en": ["..."], "pl": ["..."] },
      "cardsLayout": "2-col" | "3-col" | "asymmetric",
      "cards": [{ "title": { "en": "...", "pl": "..." }, "accent": "lime", "body": { "en": "...", "pl": "..." }, "bullets": [{ "en": "...", "pl": "..." }], "sources": [{ "label": "...", "url": "https://..." }] }],
      "stats": [{ "value": "...", "label": { "en": "...", "pl": "..." }, "accent": "lime" }],
      "bullets": [{ "en": "...", "pl": "..." }],
      "callout": { "en": "...", "pl": "..." }
    }
  ],
  "newsletterGroups": [{ "title": { "en": "...", "pl": "..." }, "accent": "lime", "items": [{ "name": "...", "description": { "en": "...", "pl": "..." }, "url": "https://...", "shortUrl": "..." }] }],
  "discussionQuestions": [{ "title": { "en": "...", "pl": "..." }, "question": { "en": "...", "pl": "..." }, "accent": "lime" }]
}

RSS SOURCE MATERIAL (${items.length} recent items):
${JSON.stringify(items, null, 2)}`;
}

async function callLlm(prompt) {
  if (process.env.GEMINI_API_KEY) {
    const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: 'application/json' },
        }),
      },
    );
    if (!res.ok)
      throw new Error(`Gemini error ${res.status}: ${await res.text()}`);
    const data = await res.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
  }

  if (process.env.OPENAI_API_KEY) {
    const model = process.env.OPENAI_MODEL || 'gpt-4.1-mini';
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model,
        response_format: { type: 'json_object' },
        messages: [{ role: 'user', content: prompt }],
      }),
    });
    if (!res.ok)
      throw new Error(`OpenAI error ${res.status}: ${await res.text()}`);
    const data = await res.json();
    return data.choices?.[0]?.message?.content ?? '';
  }

  if (process.env.ANTHROPIC_API_KEY) {
    const model = process.env.ANTHROPIC_MODEL || 'claude-sonnet-4-20250514';
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model,
        max_tokens: 8192,
        messages: [{ role: 'user', content: prompt }],
      }),
    });
    if (!res.ok)
      throw new Error(`Anthropic error ${res.status}: ${await res.text()}`);
    const data = await res.json();
    return data.content?.[0]?.text ?? '';
  }

  throw new Error(
    'No LLM API key configured. Set GEMINI_API_KEY, OPENAI_API_KEY, or ANTHROPIC_API_KEY.',
  );
}

function stripJsonFences(text) {
  return text
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
}

async function writeEditionFile(issue) {
  const varName = `newsIssue${issue.slug.replaceAll('-', '')}`;
  const editionPath = path.join(
    REPO_ROOT,
    'src/content/news-blitz/editions',
    `${issue.slug}.ts`,
  );
  const content = `import type { NewsIssue } from '../schema';\n\nexport const ${varName}: NewsIssue = ${JSON.stringify(issue, null, 2)};\n`;
  await fs.writeFile(editionPath, content, 'utf8');

  const indexPath = path.join(REPO_ROOT, 'src/content/news-blitz/index.ts');
  let indexContent = await fs.readFile(indexPath, 'utf8');
  const importLine = `import { ${varName} } from './editions/${issue.slug}';`;
  if (!indexContent.includes(importLine)) {
    indexContent = `${importLine}\n${indexContent}`;
    indexContent = indexContent.replace(
      /const RAW_ISSUES: NewsIssue\[\] = \[([\s\S]*?)\];/,
      (match, inner) => {
        const trimmed = inner.trim();
        return `const RAW_ISSUES: NewsIssue[] = [${varName}, ${trimmed}];`;
      },
    );
    await fs.writeFile(indexPath, indexContent, 'utf8');
  }

  console.log(`Wrote ${editionPath} and registered ${varName}.`);
}

async function main() {
  const dryRun = process.argv.includes('--dry-run');
  const dateSlug =
    process.env.EDITION_DATE || new Date().toISOString().slice(0, 10);
  const daysBack = Number(process.env.DAYS_BACK || 14);

  console.log(
    `Fetching frontend RSS feeds from the last ${daysBack} days for edition ${dateSlug}...`,
  );
  const items = await fetchRecentFeeds(daysBack);
  console.log(`Fetched ${items.length} recent items across RSS sources.`);

  if (items.length === 0) {
    throw new Error('No recent RSS items found — aborting generation.');
  }

  if (dryRun) {
    console.log(
      'Dry run sample:',
      items.slice(0, 5).map((i) => `[${i.date}] ${i.source}: ${i.title}`),
    );
    return;
  }

  const prompt = buildPrompt(dateSlug, items);
  const rawResponse = await callLlm(prompt);
  const parsedJson = JSON.parse(stripJsonFences(rawResponse));
  const validated = newsIssueSchema.parse(parsedJson);

  await writeEditionFile(validated);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
