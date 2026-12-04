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
import { getLanguage } from '@/tolgee/language';

export const metadata: Metadata = {
  title: 'Frontend News Blitz | meet.js',
  description:
    'Curated frontend & JavaScript news digests and ready-to-present slide decks for meet.js and pub.meet.js organizers across Poland.',
};

export default async function NewsArchivePage() {
  const locale = await getLanguage();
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
                Przegląd nowości frontendowych &amp;{' '}
                <span className="text-green">gotowe slajdy dla miast</span>
              </>
            ) : (
              <>
                Frontend news digests &amp;{' '}
                <span className="text-green">ready-to-present city decks</span>
              </>
            )}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-200">
            {isPl
              ? 'Czytaj najciekawsze newsy ze świata JS lub w 30 sekund dostosuj gotową 15-minutową prezentację pod swój lokalny meet.js albo pub.meet.js — online na HDMI albo jako pojedynczy plik offline HTML.'
              : 'Read curated JavaScript & frontend highlights, or customize a 15-minute slide deck for your local meet.js or pub.meet.js in 30 seconds — live over HDMI or downloaded as a single offline HTML file.'}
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
                  ? 'Zmień miasto, język (PL/EN), zaznacz tematy i dodaj lokalny slajd z ogłoszeniami.'
                  : 'Set your city, language (PL/EN), toggle topics, and add a local announcements slide.'}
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

      {/* Editions List */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-gray-900">
              {isPl ? 'Wydania' : 'Editions'}
            </h2>
            <p className="mt-1 text-sm text-gray-600">
              {isPl
                ? 'Wybierz wydanie, żeby przeczytać skrót albo wygenerować prezentację dla swojego miasta.'
                : 'Pick an edition to read the digest or generate a customized deck for your city.'}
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
            const slideCount = issue.topics.length + 3; // cover + newsletters + outro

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

                  {/* Topic pills */}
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
                      href={`/news/${issue.slug}/slides?lang=${lang}` as Route}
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
    </main>
  );
}
