'use client';

import { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Play,
  Radio,
  Sparkles,
} from 'lucide-react';
import { CITIES } from '@/content/cities';
import {
  buildSpeakingMarkdown,
  estimateDurationMinutes,
  formatIssueDate,
  type DeckCustomization,
  type NewsLang,
} from '@/content/news-blitz';
import { buildStandaloneDeckHtml } from '@/content/news-blitz/standaloneHtml';
import {
  buildLiveIssueFromItems,
  NEWS_RSS_SOURCES,
  type LiveNewsItem,
} from '@/lib/news-feeds';
import { NewsSlideDeck } from './NewsSlideDeck';

interface LiveNewsDeckBuilderProps {
  items: LiveNewsItem[];
  activeSources: number;
  initialLang: NewsLang;
}

const CITY_NAMES = CITIES.map((c) => c.name).sort((a, b) =>
  a.localeCompare(b, 'pl'),
);

function slugifyFilename(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function LiveNewsDeckBuilder({
  items,
  activeSources,
  initialLang,
}: LiveNewsDeckBuilderProps) {
  const [lang, setLang] = useState<NewsLang>(initialLang);
  const [city, setCity] = useState('Warszawa');
  const [event, setEvent] = useState('pub.meet.js');
  const [sourceFilter, setSourceFilter] = useState<string>('all');
  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    items.slice(0, 8).map((item) => item.id),
  );
  const [deckOpen, setDeckOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const isPl = lang === 'pl';
  const todayIso = new Date().toISOString().slice(0, 10);
  const dateLabel = formatIssueDate(todayIso, lang);

  const filteredItems = useMemo(
    () =>
      sourceFilter === 'all'
        ? items
        : items.filter((item) => item.sourceId === sourceFilter),
    [items, sourceFilter],
  );

  const selectedItems = useMemo(() => {
    const allowed = new Set(selectedIds);
    const chosen = items.filter((item) => allowed.has(item.id));
    return chosen.length > 0 ? chosen : items.slice(0, 6);
  }, [items, selectedIds]);

  const liveIssue = useMemo(
    () => buildLiveIssueFromItems(selectedItems, { city, event, dateLabel }),
    [city, dateLabel, event, selectedItems],
  );

  const customization: DeckCustomization = useMemo(
    () => ({
      lang,
      city,
      event,
      dateLabel,
      selectedTopicIds: selectedItems.map((i) => i.id),
      includeNewsletters: true,
      includeDiscussion: true,
      customSlide: null,
    }),
    [city, dateLabel, event, lang, selectedItems],
  );

  const estimatedMinutes = estimateDurationMinutes(liveIssue.topics, {
    includeNewsletters: true,
    includeDiscussion: true,
  });

  const toggleItem = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        if (prev.length === 1) return prev;
        return prev.filter((item) => item !== id);
      }
      return [...prev, id];
    });
  };

  const handleDownloadOffline = () => {
    const html = buildStandaloneDeckHtml(liveIssue, customization);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    const fileSlug = slugifyFilename(`${event}-${city}-live-${todayIso}`);
    anchor.href = url;
    anchor.download = `${fileSlug || 'meetjs-live-news'}.html`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };

  const handleCopyScript = async () => {
    const markdown = buildSpeakingMarkdown(liveIssue, customization);
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore
    }
  };

  if (items.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="live-feed-heading" className="space-y-6">
      <div className="rounded-2xl border border-purple/15 bg-white p-6 shadow-sm sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-gray-100 pb-5">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 font-mono text-xs font-bold text-emerald-700">
              <Radio className="h-3.5 w-3.5" aria-hidden="true" />
              {isPl
                ? `LIVE RSS · ${activeSources} źródeł · odświeżane co 6h`
                : `LIVE RSS · ${activeSources} sources · refreshed every 6h`}
            </div>
            <h2
              id="live-feed-heading"
              className="text-2xl font-black text-gray-900"
            >
              {isPl
                ? 'Świeże newsy na żywo — złóż własną prezkę w 30 sekund'
                : 'Live Frontend Feed — build a fresh deck in 30 seconds'}
            </h2>
            <p className="mt-1 text-sm text-gray-600">
              {isPl
                ? `Zaznaczono ${selectedItems.length} tematów (~${estimatedMinutes} min). Zawsze aktualne, zero ręcznych aktualizacji.`
                : `${selectedItems.length} topics selected (~${estimatedMinutes} min). Always fresh straight from community RSS feeds.`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setDeckOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg bg-purple px-4 py-2.5 text-sm font-bold text-green transition-colors hover:bg-purple/90"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              {isPl ? 'Odpal slajdy z zaznaczonych' : 'Launch Live Slides'}
            </button>
            <button
              type="button"
              onClick={handleDownloadOffline}
              className="inline-flex items-center gap-2 rounded-lg border border-purple/25 bg-white px-4 py-2.5 text-sm font-semibold text-purple hover:bg-purple/5"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {isPl ? 'Pobierz offline HTML' : 'Download Offline HTML'}
            </button>
            <button
              type="button"
              onClick={handleCopyScript}
              className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
            >
              {copied ? (
                <>
                  <Check
                    className="h-4 w-4 text-green-700"
                    aria-hidden="true"
                  />
                  {isPl ? 'Skopiowano!' : 'Copied!'}
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  {isPl ? 'Ściąga MD' : 'Script MD'}
                </>
              )}
            </button>
          </div>
        </div>

        {/* City / Event / Lang controls */}
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <label className="block">
            <span className="mb-1 block text-xs font-bold uppercase tracking-wide text-gray-500">
              {isPl ? 'Miasto' : 'City'}
            </span>
            <input
              type="text"
              list="live-meetjs-cities"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900"
            />
            <datalist id="live-meetjs-cities">
              {CITY_NAMES.map((name) => (
                <option key={name} value={name} />
              ))}
            </datalist>
          </label>

          <label className="block">
            <span className="mb-1 block text-xs font-bold uppercase tracking-wide text-gray-500">
              {isPl ? 'Wydarzenie' : 'Event'}
            </span>
            <input
              type="text"
              value={event}
              onChange={(e) => setEvent(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900"
            />
          </label>

          <div>
            <span className="mb-1 block text-xs font-bold uppercase tracking-wide text-gray-500">
              {isPl ? 'Oprawa slajdów' : 'Deck Chrome'}
            </span>
            <div className="grid grid-cols-2 gap-2">
              {(['pl', 'en'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`rounded-lg border px-3 py-2 text-sm font-bold uppercase ${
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

        {/* Source filter tabs */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSourceFilter('all')}
            className={`rounded-full px-3 py-1 font-mono text-xs font-bold transition-colors ${
              sourceFilter === 'all'
                ? 'bg-purple text-green'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {isPl ? `Wszystkie (${items.length})` : `All (${items.length})`}
          </button>
          {NEWS_RSS_SOURCES.map((source) => {
            const count = items.filter((i) => i.sourceId === source.id).length;
            if (count === 0) return null;
            return (
              <button
                key={source.id}
                type="button"
                onClick={() => setSourceFilter(source.id)}
                className={`rounded-full px-3 py-1 font-mono text-xs font-semibold transition-colors ${
                  sourceFilter === source.id
                    ? 'bg-purple text-green'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {source.shortName} ({count})
              </button>
            );
          })}
        </div>

        {/* Live items grid */}
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {filteredItems.map((item) => {
            const checked = selectedIds.includes(item.id);
            return (
              <div
                key={item.id}
                className={`flex items-start gap-3 rounded-xl border p-4 transition-colors ${
                  checked
                    ? 'border-purple/40 bg-purple/[0.03]'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleItem(item.id)}
                  aria-label={item.title}
                  className="mt-1 h-4 w-4 cursor-pointer rounded accent-purple"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                    <span className="font-bold text-blue">
                      {item.sourceName}
                    </span>
                    <span className="text-gray-500">{item.publishedAt}</span>
                  </div>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-flex items-start gap-1 text-sm font-bold text-gray-900 hover:text-purple"
                  >
                    <span>{item.title}</span>
                    <ExternalLink
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gray-400"
                      aria-hidden="true"
                    />
                  </a>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-gray-600">
                    {item.summary}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-5 flex items-center gap-2 rounded-xl bg-gray-50 px-4 py-3 text-xs text-gray-600">
          <Sparkles
            className="h-4 w-4 shrink-0 text-purple"
            aria-hidden="true"
          />
          <span>
            {isPl
              ? 'Co tydzień (poniedziałek rano) GitHub Action automatycznie otwiera też PR z dopracowanym, dwujęzycznym wydaniem „News Blitz” (PL + EN + notatki mówcy) na bazie tych samych źródeł.'
              : 'Every Monday morning, a GitHub Action also opens a PR with a curated bilingual “News Blitz” edition (EN + PL + speaker notes) built from these same feeds.'}
          </span>
        </div>
      </div>

      {/* Inline fullscreen slide deck overlay when user clicks "Launch Live Slides" */}
      {deckOpen && (
        <NewsSlideDeck
          issue={liveIssue}
          customization={customization}
          isPresenter={false}
          onExit={() => setDeckOpen(false)}
        />
      )}
    </section>
  );
}
