import type { Metadata } from 'next';
import Link from 'next/link';
import type { Route } from 'next';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, ExternalLink } from 'lucide-react';
import {
  formatIssueDate,
  formatPace,
  getNewsIssue,
  NEWS_ISSUES,
  type NewsLang,
} from '@/content/news-blitz';
import { NewsCityCustomizer } from '@/components/NewsBlitz/NewsCityCustomizer';
import { getLanguage } from '@/tolgee/language';

export function generateStaticParams() {
  return NEWS_ISSUES.map((issue) => ({ slug: issue.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const issue = getNewsIssue(slug);
  if (!issue) {
    return { title: 'Not Found | meet.js' };
  }
  return {
    title: `${issue.title.en} (${issue.publishedAt}) | meet.js`,
    description: issue.description.en,
  };
}

export default async function NewsIssuePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const issue = getNewsIssue(slug);
  if (!issue) {
    notFound();
  }

  const locale = await getLanguage();
  const lang: NewsLang = locale === 'pl' ? 'pl' : 'en';
  const isPl = lang === 'pl';

  return (
    <main className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <section className="bg-purple py-12 text-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href={'/news' as Route}
            className="mb-6 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-green hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            {isPl ? 'Wszystkie wydania' : 'All editions'}
          </Link>

          <div className="mb-3 flex flex-wrap items-center gap-3 font-mono text-xs text-gray-300">
            <span className="inline-flex items-center gap-1.5 rounded bg-green/15 px-2.5 py-1 font-bold text-green">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              {formatIssueDate(issue.publishedAt, lang)}
            </span>
            <span>
              {issue.defaultEvent} · {issue.defaultCity}
            </span>
          </div>

          <h1 className="text-3xl font-black tracking-tight sm:text-5xl">
            {issue.title[lang]}
          </h1>
          <p className="mt-3 max-w-3xl text-lg text-gray-200">
            {issue.subtitle[lang]}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl space-y-10 px-4 pt-8 sm:px-6 lg:px-8">
        {/* Interactive City Deck Customizer */}
        <NewsCityCustomizer issue={issue} initialLang={lang} />

        {/* Web Digest of Topics */}
        <section aria-labelledby="digest-heading" className="space-y-6">
          <h2
            id="digest-heading"
            className="text-2xl font-extrabold text-gray-900"
          >
            {isPl ? 'Przegląd tematów' : 'Topics in this edition'}
          </h2>

          <div className="space-y-6">
            {issue.topics.map((topic, idx) => (
              <article
                key={topic.id}
                id={topic.id}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-7"
              >
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                  <span
                    className={`rounded px-2 py-0.5 font-bold uppercase ${
                      topic.accent === 'coral'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-purple text-green'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')} · {topic.category[lang]}
                  </span>
                  <span className="text-gray-500">
                    ~{formatPace(topic.paceSeconds)}
                  </span>
                </div>

                <h3 className="text-xl font-extrabold text-gray-900 sm:text-2xl">
                  {topic.title[lang]}
                </h3>

                {topic.lead && (
                  <p className="mt-2 text-base text-gray-600">
                    {topic.lead[lang]}
                  </p>
                )}

                {topic.stats && topic.stats.length > 0 && (
                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {topic.stats.map((stat) => (
                      <div
                        key={stat.value}
                        className="rounded-xl border border-gray-200 bg-gray-50 p-4"
                      >
                        <div className="font-mono text-2xl font-black text-purple">
                          {stat.value}
                        </div>
                        <div className="mt-1 text-xs text-gray-600">
                          {stat.label[lang]}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {topic.cards && topic.cards.length > 0 && (
                  <div
                    className={`mt-4 grid gap-4 ${
                      topic.cardsLayout === '3-col'
                        ? 'md:grid-cols-3'
                        : 'md:grid-cols-2'
                    }`}
                  >
                    {topic.cards.map((card) => (
                      <div
                        key={card.title.en}
                        className="flex flex-col gap-2.5 rounded-xl border border-gray-200 bg-gray-50/70 p-4"
                      >
                        <h4 className="font-bold text-gray-900">
                          {card.title[lang]}
                        </h4>

                        {card.stats && card.stats.length > 0 && (
                          <div className="grid grid-cols-2 gap-2">
                            {card.stats.map((stat) => (
                              <div
                                key={stat.value}
                                className="rounded-lg border border-gray-200 bg-white p-2.5"
                              >
                                <div className="font-mono text-lg font-black text-purple">
                                  {stat.value}
                                </div>
                                <div className="text-xs text-gray-600">
                                  {stat.label[lang]}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {card.body && (
                          <p className="text-sm text-gray-700">
                            {card.body[lang]}
                          </p>
                        )}

                        {card.bullets && card.bullets.length > 0 && (
                          <ul className="space-y-1.5 text-sm text-gray-700">
                            {card.bullets.map((bullet) => (
                              <li key={bullet.en} className="flex gap-2">
                                <span className="text-purple">▸</span>
                                <span>{bullet[lang]}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {card.code && (
                          <pre className="overflow-x-auto rounded-lg bg-[#140a18] p-3 font-mono text-xs text-gray-100">
                            <code>{card.code}</code>
                          </pre>
                        )}

                        {card.sources && card.sources.length > 0 && (
                          <div className="mt-auto flex flex-wrap gap-2 pt-2">
                            {card.sources.map((src) => (
                              <a
                                key={src.url}
                                href={src.url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 rounded-md border border-blue/30 bg-white px-2.5 py-1 font-mono text-xs font-semibold text-blue hover:border-purple hover:text-purple"
                              >
                                {src.label}
                                <ExternalLink
                                  className="h-3 w-3"
                                  aria-hidden="true"
                                />
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {topic.code && (
                  <pre className="mt-4 overflow-x-auto rounded-xl bg-[#140a18] p-4 font-mono text-xs text-gray-100 sm:text-sm">
                    <code>{topic.code}</code>
                  </pre>
                )}

                {topic.bullets && topic.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2 text-sm text-gray-700">
                    {topic.bullets.map((bullet) => (
                      <li key={bullet.en} className="flex gap-2">
                        <span className="font-bold text-purple">▸</span>
                        <span>{bullet[lang]}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {topic.callout && (
                  <div className="mt-4 rounded-r-lg border-l-4 border-blue bg-blue/5 px-4 py-3 text-sm text-gray-800">
                    {topic.callout[lang]}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Newsletter Sources */}
        <section
          aria-labelledby="sources-heading"
          className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <h2
            id="sources-heading"
            className="text-2xl font-extrabold text-gray-900"
          >
            {isPl
              ? 'Źródła — newslettery, które warto subskrybować'
              : 'Sources — newsletters worth subscribing to'}
          </h2>
          <div className="mt-5 grid gap-6 md:grid-cols-2">
            {issue.newsletterGroups.map((group) => (
              <div
                key={group.title.en}
                className="rounded-xl border border-gray-200 bg-gray-50 p-5"
              >
                <h3 className="mb-3 font-bold text-purple">
                  {group.title[lang]}
                </h3>
                <ul className="space-y-2.5 text-sm text-gray-700">
                  {group.items.map((item) => (
                    <li key={item.name}>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="font-bold text-blue hover:underline"
                      >
                        {item.name} ↗
                      </a>{' '}
                      — {item.description[lang]}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
