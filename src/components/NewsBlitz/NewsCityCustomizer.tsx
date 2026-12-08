'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { Route } from 'next';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Play,
  PlusCircle,
  SlidersHorizontal,
} from 'lucide-react';
import { CITIES } from '@/content/cities';
import {
  buildDeckQueryString,
  buildSpeakingMarkdown,
  estimateDurationMinutes,
  filterIssueTopics,
  formatIssueDate,
  formatPace,
  type DeckCustomization,
  type NewsIssue,
  type NewsLang,
} from '@/content/news-blitz';
import { buildStandaloneDeckHtml } from '@/content/news-blitz/standaloneHtml';

interface NewsCityCustomizerProps {
  issue: NewsIssue;
  initialLang: NewsLang;
}

const CITY_NAMES = CITIES.map((c) => c.name).sort((a, b) =>
  a.localeCompare(b, 'pl'),
);

const EVENT_PRESETS = ['pub.meet.js', 'meet.js', 'meet.js Special'];

function slugifyFilename(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function NewsCityCustomizer({
  issue,
  initialLang,
}: NewsCityCustomizerProps) {
  const [lang, setLang] = useState<NewsLang>(initialLang);
  const [city, setCity] = useState<string>(issue.defaultCity);
  const [event, setEvent] = useState<string>(issue.defaultEvent);
  const [dateLabel, setDateLabel] = useState<string>(() =>
    formatIssueDate(issue.publishedAt, initialLang),
  );
  const [selectedTopicIds, setSelectedTopicIds] = useState<string[]>(() =>
    issue.topics.map((t) => t.id),
  );
  const [includeNewsletters, setIncludeNewsletters] = useState(true);
  const [includeDiscussion, setIncludeDiscussion] = useState(true);
  const [showCustomSlide, setShowCustomSlide] = useState(false);
  const [customTitle, setCustomTitle] = useState('');
  const [customBulletsText, setCustomBulletsText] = useState('');
  const [copied, setCopied] = useState(false);
  const [isOpen, setIsOpen] = useState(true);

  const handleLangChange = (nextLang: NewsLang) => {
    setLang(nextLang);
    setDateLabel(formatIssueDate(issue.publishedAt, nextLang));
  };

  const toggleTopic = (id: string) => {
    setSelectedTopicIds((prev) => {
      if (prev.includes(id)) {
        // Keep at least one topic selected
        if (prev.length === 1) return prev;
        return prev.filter((item) => item !== id);
      }
      return issue.topics
        .map((t) => t.id)
        .filter((tid) => prev.includes(tid) || tid === id);
    });
  };

  const customBullets = customBulletsText
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  const customization: DeckCustomization = {
    lang,
    city,
    event,
    dateLabel,
    selectedTopicIds,
    includeNewsletters,
    includeDiscussion,
    customSlide:
      showCustomSlide && customTitle.trim()
        ? { title: customTitle.trim(), bullets: customBullets }
        : null,
  };

  const activeTopics = filterIssueTopics(issue, selectedTopicIds);
  const totalSlides =
    1 + // cover
    (customization.customSlide ? 1 : 0) +
    activeTopics.length +
    (includeNewsletters ? 1 : 0) +
    (includeDiscussion ? 1 : 0);

  const estimatedMinutes = estimateDurationMinutes(activeTopics, {
    includeNewsletters,
    includeDiscussion,
    hasCustomSlide: Boolean(customization.customSlide),
  });

  const slidesQuery = buildDeckQueryString(issue, customization);
  const slidesHref = `/news/${issue.slug}/slides?${slidesQuery}`;

  const handleDownloadOffline = () => {
    const html = buildStandaloneDeckHtml(issue, customization);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    const fileSlug = slugifyFilename(`${event}-${city}-${issue.slug}-${lang}`);
    anchor.href = url;
    anchor.download = `${fileSlug || 'meetjs-news-blitz'}.html`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };

  const handleCopyScript = async () => {
    const markdown = buildSpeakingMarkdown(issue, customization);
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  const isPl = lang === 'pl';

  return (
    <section
      aria-labelledby="customizer-heading"
      className="rounded-2xl border border-purple/15 bg-white shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple text-green">
            <SlidersHorizontal className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2
              id="customizer-heading"
              className="text-lg font-bold text-gray-900"
            >
              {isPl
                ? 'Kreator prezentacji dla Twojego miasta'
                : 'City Deck Customizer'}
            </h2>
            <p className="text-sm text-gray-600">
              {isPl
                ? `${totalSlides} slajdów · szacowany czas: ~${estimatedMinutes} min`
                : `${totalSlides} slides · estimated time: ~${estimatedMinutes} min`}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={slidesHref as Route}
            className="inline-flex items-center gap-2 rounded-lg bg-purple px-4 py-2.5 text-sm font-bold text-green transition-colors hover:bg-purple/90"
          >
            <Play className="h-4 w-4" aria-hidden="true" />
            {isPl ? 'Odpal slajdy (HDMI)' : 'Launch Slides (HDMI)'}
          </Link>
          <button
            type="button"
            onClick={handleDownloadOffline}
            className="inline-flex items-center gap-2 rounded-lg border border-purple/25 bg-white px-4 py-2.5 text-sm font-semibold text-purple transition-colors hover:bg-purple/5"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            {isPl ? 'Pobierz offline HTML' : 'Download Offline HTML'}
          </button>
          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            {isOpen
              ? isPl
                ? 'Zwiń opcje'
                : 'Hide options'
              : isPl
                ? 'Dostosuj'
                : 'Customize'}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="space-y-6 p-6">
          {/* City, Event, Language, Date */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <label className="block">
              <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-gray-600">
                {isPl ? 'Miasto' : 'City'}
              </span>
              <input
                type="text"
                list="meetjs-cities-list"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Warszawa"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-purple focus:outline-none focus:ring-2 focus:ring-purple/20"
              />
              <datalist id="meetjs-cities-list">
                {CITY_NAMES.map((name) => (
                  <option key={name} value={name} />
                ))}
              </datalist>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-gray-600">
                {isPl ? 'Wydarzenie' : 'Event'}
              </span>
              <input
                type="text"
                list="meetjs-event-presets"
                value={event}
                onChange={(e) => setEvent(e.target.value)}
                placeholder="pub.meet.js"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-purple focus:outline-none focus:ring-2 focus:ring-purple/20"
              />
              <datalist id="meetjs-event-presets">
                {EVENT_PRESETS.map((preset) => (
                  <option key={preset} value={preset} />
                ))}
              </datalist>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-gray-600">
                {isPl ? 'Data na okładce' : 'Cover Date'}
              </span>
              <input
                type="text"
                value={dateLabel}
                onChange={(e) => setDateLabel(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-purple focus:outline-none focus:ring-2 focus:ring-purple/20"
              />
            </label>

            <div>
              <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-gray-600">
                {isPl ? 'Język slajdów' : 'Deck Language'}
              </span>
              <div className="grid grid-cols-2 gap-2">
                {(['pl', 'en'] as const).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => handleLangChange(code)}
                    className={`rounded-lg border px-3 py-2 text-sm font-bold uppercase transition-colors ${
                      lang === code
                        ? 'border-purple bg-purple text-green'
                        : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {code === 'pl' ? '🇵🇱 PL' : '🇬🇧 EN'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Topic Picker */}
          <div>
            <div className="mb-2.5 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wide text-gray-600">
                {isPl
                  ? `Wybierz slajdy (${selectedTopicIds.length}/${issue.topics.length})`
                  : `Pick topics (${selectedTopicIds.length}/${issue.topics.length})`}
              </span>
              <button
                type="button"
                onClick={() =>
                  setSelectedTopicIds(issue.topics.map((t) => t.id))
                }
                className="text-xs font-semibold text-blue hover:underline"
              >
                {isPl ? 'Zaznacz wszystkie' : 'Select all'}
              </button>
            </div>

            <div className="grid gap-2 sm:grid-cols-2">
              {issue.topics.map((topic, idx) => {
                const checked = selectedTopicIds.includes(topic.id);
                return (
                  <label
                    key={topic.id}
                    className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition-colors ${
                      checked
                        ? 'border-purple/35 bg-purple/[0.03]'
                        : 'border-gray-200 bg-gray-50/60 opacity-65'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleTopic(topic.id)}
                      className="mt-1 h-4 w-4 rounded border-gray-300 accent-purple"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-blue">
                          {String(idx + 1).padStart(2, '0')} ·{' '}
                          {topic.category[lang]}
                        </span>
                        <span className="font-mono text-xs text-gray-500">
                          ~{formatPace(topic.paceSeconds)}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-gray-900">
                        {topic.title[lang]}
                      </p>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Extras + Optional Custom City Slide */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-gray-100 pt-4">
            <div className="flex flex-wrap items-center gap-5">
              <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-gray-700">
                <input
                  type="checkbox"
                  checked={includeNewsletters}
                  onChange={(e) => setIncludeNewsletters(e.target.checked)}
                  className="h-4 w-4 rounded accent-purple"
                />
                {isPl ? 'Slajd z newsletterami' : 'Include newsletters slide'}
              </label>

              <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-gray-700">
                <input
                  type="checkbox"
                  checked={includeDiscussion}
                  onChange={(e) => setIncludeDiscussion(e.target.checked)}
                  className="h-4 w-4 rounded accent-purple"
                />
                {isPl ? 'Slajd z pytaniami na koniec' : 'Include Q&A outro'}
              </label>

              <button
                type="button"
                onClick={() => setShowCustomSlide((v) => !v)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-purple hover:underline"
              >
                <PlusCircle className="h-4 w-4" aria-hidden="true" />
                {showCustomSlide
                  ? isPl
                    ? 'Ukryj lokalny slajd miasta'
                    : 'Hide local city slide'
                  : isPl
                    ? 'Dodaj lokalny slajd miasta (sponsorzy / ogłoszenia)'
                    : 'Add local city slide (sponsors / announcements)'}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopyScript}
                className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50"
              >
                {copied ? (
                  <>
                    <Check
                      className="h-3.5 w-3.5 text-green-700"
                      aria-hidden="true"
                    />
                    {isPl ? 'Skopiowano ściągę!' : 'Script copied!'}
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    {isPl
                      ? 'Kopiuj ściągę mówcy (MD)'
                      : 'Copy speaker script (MD)'}
                  </>
                )}
              </button>

              <a
                href={`${slidesHref}&presenter=1`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                {isPl ? 'Okno mówcy' : 'Presenter Window'}
              </a>
            </div>
          </div>

          {showCustomSlide && (
            <div className="rounded-xl border border-dashed border-purple/30 bg-purple/[0.02] p-4">
              <p className="mb-3 text-xs font-bold uppercase tracking-wide text-purple">
                {isPl
                  ? `Lokalny slajd dla ${city || 'Twojego miasta'} (pojawi się zaraz po okładce)`
                  : `Local slide for ${city || 'your city'} (appears right after the cover)`}
              </p>
              <div className="grid gap-3 md:grid-cols-2">
                <input
                  type="text"
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                  placeholder={
                    isPl
                      ? 'np. Ogłoszenia z Krakowa & podziękowania dla sponsorów'
                      : 'e.g. Kraków announcements & venue sponsors'
                  }
                  className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900"
                />
                <textarea
                  rows={3}
                  value={customBulletsText}
                  onChange={(e) => setCustomBulletsText(e.target.value)}
                  placeholder={
                    isPl
                      ? 'Każdy punkt w osobnej linii...\nNastępny meetup: 15 stycznia\nSzukamy prelegentów — zgłoś temat!'
                      : 'One bullet per line...\nNext meetup: Jan 15\nCFP is open — pitch a lightning talk!'
                  }
                  className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900"
                />
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
