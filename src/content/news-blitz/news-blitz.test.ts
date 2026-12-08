import { describe, expect, it } from 'vitest';
import {
  buildDeckQueryString,
  buildSpeakingMarkdown,
  estimateDurationMinutes,
  filterIssueTopics,
  getLatestNewsIssue,
  getNewsIssue,
  NEWS_ISSUES,
  newsIssueSchema,
  type DeckCustomization,
} from './index';
import { buildStandaloneDeckHtml } from './standaloneHtml';

describe('news-blitz content & generator', () => {
  it('validates all registered editions against the Zod schema', () => {
    expect(NEWS_ISSUES.length).toBeGreaterThan(0);
    for (const issue of NEWS_ISSUES) {
      expect(() => newsIssueSchema.parse(issue)).not.toThrow();
      const ids = new Set(issue.topics.map((t) => t.id));
      expect(ids.size).toBe(issue.topics.length);
    }
  });

  it('retrieves editions by slug and latest', () => {
    const latest = getLatestNewsIssue();
    expect(getNewsIssue(latest.slug)).toEqual(latest);
    expect(getNewsIssue('non-existent-slug')).toBeUndefined();
  });

  it('filters topics cleanly and falls back to all topics when selection is empty', () => {
    const issue = getLatestNewsIssue();
    const subset = filterIssueTopics(issue, ['ladybird-alpha', 'solid-2']);
    expect(subset.map((t) => t.id)).toEqual(['ladybird-alpha', 'solid-2']);
    expect(filterIssueTopics(issue, [])).toEqual(issue.topics);
    expect(filterIssueTopics(issue, ['unknown-id'])).toEqual(issue.topics);
  });

  it('estimates duration and builds query strings + speaking script', () => {
    const issue = getLatestNewsIssue();
    const customization: DeckCustomization = {
      lang: 'pl',
      city: 'Kraków',
      event: 'pub.meet.js',
      dateLabel: '1 grudnia 2026',
      selectedTopicIds: ['ladybird-alpha', 'voidzero-tsrs'],
      includeNewsletters: true,
      includeDiscussion: true,
      customSlide: {
        title: 'Ogłoszenia Kraków',
        bullets: ['Sponsor: Acme', 'CFP otwarty'],
      },
    };

    const topics = filterIssueTopics(issue, customization.selectedTopicIds);
    const minutes = estimateDurationMinutes(topics, {
      includeNewsletters: true,
      includeDiscussion: true,
      hasCustomSlide: true,
    });
    expect(minutes).toBeGreaterThanOrEqual(4);

    const qs = buildDeckQueryString(issue, customization);
    expect(qs).toContain('lang=pl');
    expect(qs).toContain('city=Krak%C3%B3w');
    expect(qs).toContain('topics=ladybird-alpha%2Cvoidzero-tsrs');
    expect(qs).toContain('customTitle=Og%C5%82oszenia+Krak%C3%B3w');

    const md = buildSpeakingMarkdown(issue, customization);
    expect(md).toContain('pub.meet.js Kraków');
    expect(md).toContain('Ogłoszenia Kraków');
    expect(md).toContain('Ladybird');
  });

  it('generates XSS-safe standalone offline HTML deck', () => {
    const issue = getLatestNewsIssue();
    const html = buildStandaloneDeckHtml(issue, {
      lang: 'en',
      city: 'Wrocław <script>alert(1)</script>',
      event: 'meet.js',
      dateLabel: 'Dec 1, 2026',
      selectedTopicIds: ['ladybird-alpha', 'dessert-gems'],
      includeNewsletters: true,
      includeDiscussion: true,
      customSlide: {
        title: 'Local <img src=x onerror=alert(1)>',
        bullets: ['Welcome!'],
      },
    });

    expect(html).toContain('<!doctype html>');
    expect(html).toContain('Wrocław &lt;script&gt;alert(1)&lt;/script&gt;');
    expect(html).not.toContain('<script>alert(1)</script>');
    expect(html).not.toContain('<img src=x onerror=alert(1)>');
    expect(html).toContain('data-sound="mech"');
    expect(html).toContain('Presenter View');
  });
});
