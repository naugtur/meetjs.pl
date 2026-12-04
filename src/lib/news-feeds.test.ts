import { describe, expect, it } from 'vitest';
import {
  buildLiveIssueFromItems,
  decodeHtmlEntities,
  NEWS_RSS_SOURCES,
  parseRssXml,
  stripHtmlToText,
} from './news-feeds';
import { newsIssueSchema } from '@/content/news-blitz/schema';

describe('news-feeds RSS parser & live deck builder', () => {
  it('decodes CDATA and HTML entities cleanly without double-unescaping', () => {
    expect(
      decodeHtmlEntities(
        '<![CDATA[Vite 8.4 &amp; Oxlint &#8212; &quot;fast&quot; &amp;lt;tag&amp;gt;]]>',
      ),
    ).toBe('Vite 8.4 & Oxlint — "fast" &lt;tag&gt;');
    expect(
      stripHtmlToText(
        '<p>Hello <strong>world</strong><script>alert(1)</script ><style>.x{color:red}</style >!</p>',
      ),
    ).toBe('Hello world !');
  });

  it('parses RSS 2.0 XML items and strips newsletter boilerplate', () => {
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
      <rss version="2.0"><channel>
        <item>
          <title><![CDATA[Bundler-free npm imports]]></title>
          <link>https://javascriptweekly.com/issues/812</link>
          <pubDate>Tue, 24 Nov 2026 18:06:35 +0000</pubDate>
          <description>&lt;p&gt;#812 — November 24, 2026&lt;/p&gt;&lt;p&gt;Read on the Web&lt;/p&gt;&lt;p&gt;Lea Verou released nudeps for import maps in the browser.&lt;/p&gt;</description>
        </item>
      </channel></rss>`;

    const items = parseRssXml(xml, NEWS_RSS_SOURCES[0], 3);
    expect(items).toHaveLength(1);
    expect(items[0]).toMatchObject({
      sourceId: 'js-weekly',
      title: 'Bundler-free npm imports',
      url: 'https://javascriptweekly.com/issues/812',
      publishedAt: '2026-11-24',
    });
    expect(items[0].summary).toContain('Lea Verou released nudeps');
    expect(items[0].summary).not.toContain('Read on the Web');
  });

  it('converts selected live RSS items into a schema-valid NewsIssue', () => {
    const items = parseRssXml(
      `<rss><channel><item><title>Vite 8.4 is out!</title><link>https://vite.dev/blog/vite8-4</link><pubDate>Thu, 26 Nov 2026 00:00:00 GMT</pubDate><description>Faster dev server and safer file serving.</description></item></channel></rss>`,
      NEWS_RSS_SOURCES[6],
      2,
    );

    const issue = buildLiveIssueFromItems(items, {
      city: 'Kraków',
      event: 'pub.meet.js',
      dateLabel: '4 grudnia 2026',
    });

    expect(() => newsIssueSchema.parse(issue)).not.toThrow();
    expect(issue.topics).toHaveLength(1);
    expect(issue.defaultCity).toBe('Kraków');
  });
});
