import type { Metadata } from 'next';
import Link from 'next/link';
import type { Route } from 'next';
import {
  ArrowRight,
  Calendar,
  Clock,
  Layers,
  Play,
  SlidersHorizontal,
} from 'lucide-react';
import {
  estimateDurationMinutes,
  formatIssueDate,
  NEWS_ISSUES,
  type NewsLang,
} from '@/content/news-blitz';
import { getLiveFrontendNews } from '@/lib/news-feeds';
import { LiveNewsDeckBuilder } from '@/components/NewsBlitz/LiveNewsDeckBuilder';
import { getLanguage } from '@/tolgee/language';

export const metadata: Metadata = {
  title: 'Frontend News Blitz | meet.js',
  description:
    'Live frontend & JavaScript RSS feed and curated ready-to-present slide decks for meet.js and pub.meet.js organizers across Poland.',
};

export default async function NewsArchivePage() {
  const [locale, liveFeed] = await Promise.all([
    getLanguage(),
    getLiveFrontendNews({ maxAgeDays: 35, limitPerSource: 3 }),
  ]);
  const lang: NewsLang = locale === 'pl' ? 'pl' : 'en';
  const isPl = lang === 'pl';

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-purple py-16 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-green/40 bg-green/10 px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-green">
            meet.js · Frontend News Blitz
          </div>
          <h1 className="max-w-3xl text-4xl font-black tracking-tight sm:text-5xl">
            {isPl ? (
              <>
                Świeże newsy frontendowe &amp;{' '}
                <span className="text-green">gotowe slajdy dla miast</span>
              </>
            ) : (
              <>
                Fresh frontend news &amp;{' '}
                <span className="text-green">ready-to-present city decks</span>
              </>
            )}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-200">
            {isPl
              ? 'Zawsze aktualny feed RSS z najważniejszych newsletterów JS oraz cotygodniowe, dopracowane wydania „News Blitz” — gotowe na HDMI lub do pobrania jako offline HTML dla każdego miasta meet.js.'
              : 'An always-fresh live RSS feed from top JS newsletters plus curated weekly “News Blitz” editions — ready for HDMI or offline HTML download for every meet.js city.'}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <SlidersHorizontal
                className="mb-2 h-5 w-5 text-green"
                aria-hidden="true"
              />
              <h2 className="font-bold text-white">
                {isPl ? '1. Wybierz miasto i slajdy' : '1. Pick city & slides'}
              </h2>
              <p className="mt-1 text-sm text-gray-300">
                {isPl
                  ? 'Skorzystaj z Live RSS albo z gotowego wydania PL/EN i zaznacz wybrane tematy.'
                  : 'Pick directly from the Live RSS feed or a curated bilingual edition and toggle topics.'}
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <Play className="mb-2 h-5 w-5 text-blue" aria-hidden="true" />
              <h2 className="font-bold text-white">
                {isPl ? '2. Czysty widok na rzutnik' : '2. Clean audience view'}
              </h2>
              <p className="mt-1 text-sm text-gray-300">
                {isPl
                  ? 'Zero pasków na rzutniku (F = pełny ekran) + osobne zsynchronizowane Okno mówcy (P).'
                  : 'Zero clutter on the projector (F = fullscreen) plus a synced Presenter Window (P).'}
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <Layers className="mb-2 h-5 w-5 text-green" aria-hidden="true" />
              <h2 className="font-bold text-white">
                {isPl ? '3. Działa też bez Wi-Fi' : '3. Works offline too'}
              </h2>
              <p className="mt-1 text-sm text-gray-300">
                {isPl
                  ? 'Jednym kliknięciem pobierasz gotowy plik .html z Twoją prezentacją i notatkami.'
                  : 'Download a single self-contained .html file with your slides and speaker notes.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-14 px-4 py-14 sm:px-6 lg:px-8">
        {/* Live RSS Feed + Instant Deck Builder */}
        <LiveNewsDeckBuilder
          items={liveFeed.items}
          activeSources={liveFeed.activeSources}
          initialLang={lang}
        />

        {/* Curated Weekly Editions */}
        <section>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold text-gray-900">
                {isPl
                  ? 'Wydania kuratorskie (PL / EN + notatki mówcy)'
                  : 'Curated Editions (EN / PL + speaker notes)'}
              </h2>
              <p className="mt-1 text-sm text-gray-600">
                {isPl
                  ? 'Dopracowane wydania z liczbami, fragmentami kodu i gotową ściągą mówcy — generowane co tydzień przez GitHub Action.'
                  : 'Polished editions with stats, code snippets, and spoken cheat sheets — refreshed weekly via GitHub Actions.'}
              </p>
            </div>
            <Link
              href={'/organizers' as Route}
              className="text-sm font-semibold text-purple hover:underline"
            >
              {isPl ? 'Narzędzia dla organizatorów →' : 'Organizer Tools →'}
            </Link>
          </div>

          <div className="grid gap-6">
            {NEWS_ISSUES.map((issue) => {
              const minutes = estimateDurationMinutes(issue.topics, {
                includeNewsletters: true,
                includeDiscussion: true,
              });
              const slideCount = issue.topics.length + 3;

              return (
                <article
                  key={issue.slug}
                  className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="p-6 sm:p-8">
                    <div className="mb-3 flex flex-wrap items-center gap-3 font-mono text-xs text-gray-600">
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-purple px-2.5 py-1 font-bold text-green">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {formatIssueDate(issue.publishedAt, lang)}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                        {slideCount} {isPl ? 'slajdów' : 'slides'}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />~
                        {minutes} min
                      </span>
                      <span className="rounded bg-gray-100 px-2 py-0.5 font-semibold text-gray-700">
                        PL / EN
                      </span>
                    </div>

                    <h3 className="text-2xl font-black text-gray-900">
                      <Link
                        href={`/news/${issue.slug}` as Route}
                        className="hover:text-purple"
                      >
                        {issue.title[lang]} —{' '}
                        {formatIssueDate(issue.publishedAt, lang)}
                      </Link>
                    </h3>
                    <p className="mt-2 max-w-3xl text-gray-600">
                      {issue.description[lang]}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {issue.topics.map((topic) => (
                        <span
                          key={topic.id}
                          className="rounded-md border border-gray-200 bg-gray-50 px-2.5 py-1 text-xs font-medium text-gray-700"
                        >
                          {topic.title[lang]}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <Link
                        href={`/news/${issue.slug}` as Route}
                        className="inline-flex items-center gap-2 rounded-lg bg-purple px-4 py-2.5 text-sm font-bold text-green transition-colors hover:bg-purple/90"
                      >
                        {isPl
                          ? 'Czytaj & dostosuj pod miasto'
                          : 'Read & Customize for City'}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <Link
                        href={
                          `/news/${issue.slug}/slides?lang=${lang}` as Route
                        }
                        className="inline-flex items-center gap-2 rounded-lg border border-purple/25 bg-white px-4 py-2.5 text-sm font-semibold text-purple transition-colors hover:bg-purple/5"
                      >
                        <Play className="h-4 w-4" aria-hidden="true" />
                        {isPl ? 'Odpal od razu slajdy' : 'Launch Slides Now'}
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
