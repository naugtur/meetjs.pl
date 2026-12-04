'use client';

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import Link from 'next/link';
import type { Route } from 'next';
import {
  estimateDurationMinutes,
  filterIssueTopics,
  formatPace,
  type DeckCustomization,
  type NewsAccent,
  type NewsCard,
  type NewsIssue,
  type NewsLang,
} from '@/content/news-blitz';
import './news-deck.css';

interface NewsSlideDeckProps {
  issue: NewsIssue;
  customization: DeckCustomization;
  isPresenter: boolean;
  onExit?: () => void;
}

interface BuiltSlide {
  id: string;
  title: string;
  pace: string;
  notes: string[];
  render: () => ReactNode;
}

function cardAccentClasses(accent?: NewsAccent): string {
  switch (accent) {
    case 'lime':
      return 'border-[#bcd35d]/45 bg-[#2b1932]';
    case 'teal':
      return 'border-[#219eab]/50 bg-[#2b1932]';
    case 'amber':
      return 'border-[#f59e0b]/50 bg-[#2b1932]';
    case 'coral':
      return 'border-[#ef4444]/55 bg-gradient-to-b from-[#ef4444]/15 to-[#2b1932]';
    default:
      return 'border-white/10 bg-[#2b1932]';
  }
}

function statAccentClass(accent?: NewsAccent): string {
  switch (accent) {
    case 'teal':
      return 'border-t-[#219eab]';
    case 'coral':
      return 'border-t-[#ef4444]';
    case 'amber':
      return 'border-t-[#f59e0b]';
    default:
      return 'border-t-[#bcd35d]';
  }
}

function playTactileSound(kind: 'mech' | 'pop' | 'switch') {
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return;

  const ctx = new AudioCtx();
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);

  if (kind === 'mech') {
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(75, now + 0.045);
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
    osc.start(now);
    osc.stop(now + 0.06);
  } else if (kind === 'pop') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(640, now + 0.06);
    gain.gain.setValueAtTime(0.24, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
    osc.start(now);
    osc.stop(now + 0.08);
  } else {
    osc.type = 'square';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.setValueAtTime(780, now + 0.035);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
    osc.start(now);
    osc.stop(now + 0.09);
  }

  osc.onended = () => {
    void ctx.close().catch(() => {});
  };
}

function SlideCardView({
  card,
  lang,
  isCoralList,
}: {
  card: NewsCard;
  lang: NewsLang;
  isCoralList: boolean;
}) {
  return (
    <div
      className={`flex flex-col gap-3 rounded-2xl border p-5 sm:p-6 ${cardAccentClasses(card.accent)}`}
    >
      <h3 className="text-lg font-extrabold leading-tight text-[#f7f4f9] sm:text-xl">
        {card.title[lang]}
      </h3>

      {card.stats && card.stats.length > 0 && (
        <div
          className="grid gap-3"
          style={{
            gridTemplateColumns: `repeat(${card.stats.length}, minmax(0, 1fr))`,
          }}
        >
          {card.stats.map((stat) => (
            <div
              key={stat.value}
              className={`rounded-xl border border-t-[3px] border-white/10 bg-[#140a18] p-3.5 ${statAccentClass(stat.accent)}`}
            >
              <div className="font-mono text-2xl font-extrabold text-[#f7f4f9] sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs leading-snug text-[#c8bbd0] sm:text-sm">
                {stat.label[lang]}
              </div>
            </div>
          ))}
        </div>
      )}

      {card.body && (
        <p className="text-sm leading-relaxed text-[#c8bbd0] sm:text-base">
          {card.body[lang]}
        </p>
      )}

      {card.bullets && card.bullets.length > 0 && (
        <ul className="flex flex-col gap-2.5 text-sm leading-snug text-[#c8bbd0] sm:text-base">
          {card.bullets.map((bullet) => (
            <li key={bullet.en} className="flex gap-2.5">
              <span
                className={`font-black ${isCoralList ? 'text-[#ef4444]' : 'text-[#bcd35d]'}`}
                aria-hidden="true"
              >
                ▸
              </span>
              <span>{bullet[lang]}</span>
            </li>
          ))}
        </ul>
      )}

      {card.code && (
        <pre className="overflow-x-auto rounded-xl border border-white/10 bg-[#140a18] p-3.5 font-mono text-xs leading-relaxed text-[#e8e1ed] sm:text-sm">
          <code>{card.code}</code>
        </pre>
      )}

      {card.soundDemo && (
        <div className="mt-auto flex flex-wrap gap-2 pt-1">
          <button
            type="button"
            onClick={() => playTactileSound('mech')}
            className="news-sound-btn rounded-lg border border-[#bcd35d] bg-[#140a18] px-3.5 py-2 font-mono text-xs font-bold text-[#bcd35d] hover:bg-[#bcd35d]/15"
          >
            {lang === 'pl' ? 'Klik mechaniczny' : 'Mech click'}
          </button>
          <button
            type="button"
            onClick={() => playTactileSound('pop')}
            className="news-sound-btn rounded-lg border border-[#bcd35d] bg-[#140a18] px-3.5 py-2 font-mono text-xs font-bold text-[#bcd35d] hover:bg-[#bcd35d]/15"
          >
            Pop
          </button>
          <button
            type="button"
            onClick={() => playTactileSound('switch')}
            className="news-sound-btn rounded-lg border border-[#bcd35d] bg-[#140a18] px-3.5 py-2 font-mono text-xs font-bold text-[#bcd35d] hover:bg-[#bcd35d]/15"
          >
            Toggle
          </button>
        </div>
      )}

      {card.sources && card.sources.length > 0 && (
        <div className="mt-auto flex flex-wrap gap-2 pt-1">
          {card.sources.map((src) => (
            <a
              key={src.url}
              href={src.url}
              target="_blank"
              rel="noreferrer"
              className="rounded-md border border-[#219eab]/35 bg-[#219eab]/10 px-2.5 py-1 font-mono text-xs text-[#219eab] transition-colors hover:border-[#bcd35d] hover:text-[#bcd35d]"
            >
              {src.label} ↗
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

export function NewsSlideDeck({
  issue,
  customization,
  isPresenter,
  onExit,
}: NewsSlideDeckProps) {
  const { lang } = customization;
  const isPl = lang === 'pl';
  const city = customization.city.trim() || issue.defaultCity;
  const eventName = customization.event.trim() || issue.defaultEvent;
  const dateLabel = customization.dateLabel.trim() || issue.publishedAt;

  const activeTopics = useMemo(
    () => filterIssueTopics(issue, customization.selectedTopicIds),
    [issue, customization.selectedTopicIds],
  );

  const estimatedMinutes = useMemo(
    () =>
      estimateDurationMinutes(activeTopics, {
        includeNewsletters: customization.includeNewsletters,
        includeDiscussion: customization.includeDiscussion,
        hasCustomSlide: Boolean(customization.customSlide?.title.trim()),
      }),
    [
      activeTopics,
      customization.includeNewsletters,
      customization.includeDiscussion,
      customization.customSlide,
    ],
  );

  const slides: BuiltSlide[] = useMemo(() => {
    const list: BuiltSlide[] = [];

    // 1. Cover
    list.push({
      id: 'cover',
      title: `${eventName} ${city} — ${issue.title[lang]}`,
      pace: '0:30',
      notes: isPl
        ? [
            `Cześć ${city}! Zróbmy szybki ${issue.title.pl} — ${activeTopics.length} gorących tematów w około ${estimatedMinutes} minut.`,
            'Bez głębokich wykładów — po parę zdań na temat, żeby złapać kontekst i mieć o czym pogadać po prezentacji.',
          ]
        : [
            `Hey ${city}! Let's do a quick ${issue.title.en} — ${activeTopics.length} hot topics in around ${estimatedMinutes} minutes.`,
            'Just a few sentences on each to give everyone context and spark great conversations afterward.',
          ],
      render: () => (
        <div className="flex flex-col items-start justify-center gap-7">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={issue.festiveLogo ? '/christmas_logo.svg' : '/logo.svg'}
            alt="meet.js"
            className="h-auto w-56 sm:w-80"
          />
          <h1 className="text-4xl font-black leading-[1.06] tracking-tight text-[#f7f4f9] sm:text-6xl lg:text-7xl">
            {issue.title[lang].split(' ').slice(0, -1).join(' ')}{' '}
            <span className="text-[#bcd35d]">
              {issue.title[lang].split(' ').slice(-1)}
            </span>
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed text-[#c8bbd0] sm:text-2xl">
            <strong className="text-[#f7f4f9]">
              {activeTopics.length} {isPl ? 'tematów w' : 'topics in'} ~
              {estimatedMinutes} min
            </strong>{' '}
            — {issue.subtitle[lang]}
          </p>
          <div className="flex w-full flex-wrap gap-x-8 gap-y-2 border-t border-white/15 pt-4 font-mono text-sm text-[#c8bbd0] sm:text-base">
            <span>
              {isPl ? 'Wydarzenie' : 'Event'}:{' '}
              <strong className="text-[#bcd35d]">
                {eventName} {city}
              </strong>
            </span>
            <span>
              {isPl ? 'Data' : 'Date'}:{' '}
              <strong className="text-[#bcd35d]">{dateLabel}</strong>
            </span>
          </div>
        </div>
      ),
    });

    // Optional Custom City Slide
    if (customization.customSlide?.title.trim()) {
      const customTitle = customization.customSlide.title.trim();
      const customBullets = customization.customSlide.bullets
        .map((b) => b.trim())
        .filter(Boolean);
      list.push({
        id: 'custom-city',
        title: `${city} · ${customTitle}`,
        pace: '1:00',
        notes: [customTitle, ...customBullets],
        render: () => (
          <div className="flex flex-col justify-center gap-6">
            <div className="inline-flex items-center gap-3 font-mono text-sm font-bold uppercase tracking-widest text-[#219eab]">
              <span className="rounded bg-[#bcd35d] px-2.5 py-0.5 text-[#140a18]">
                {city}
              </span>
              <span>{eventName}</span>
            </div>
            <h2 className="text-3xl font-black leading-tight tracking-tight text-[#f7f4f9] sm:text-5xl">
              {customTitle}
            </h2>
            {customBullets.length > 0 && (
              <div className="rounded-2xl border border-[#bcd35d]/45 bg-[#2b1932] p-6 sm:p-8">
                <ul className="flex flex-col gap-4 text-lg text-[#c8bbd0] sm:text-2xl">
                  {customBullets.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span
                        className="font-black text-[#bcd35d]"
                        aria-hidden="true"
                      >
                        ▸
                      </span>
                      <span className="text-[#f7f4f9]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ),
      });
    }

    // Topic slides
    activeTopics.forEach((topic, idx) => {
      const num = String(idx + 1).padStart(2, '0');
      const isDanger = topic.accent === 'coral';
      list.push({
        id: topic.id,
        title: `${num} · ${topic.title[lang]}`,
        pace: formatPace(topic.paceSeconds),
        notes: topic.speakerNotes[lang],
        render: () => (
          <div className="flex flex-col justify-center gap-5 sm:gap-6">
            <div
              className={`inline-flex items-center gap-3 font-mono text-xs font-bold uppercase tracking-widest sm:text-sm ${
                isDanger ? 'text-[#ef4444]' : 'text-[#219eab]'
              }`}
            >
              <span
                className={`rounded px-2.5 py-0.5 ${
                  isDanger
                    ? 'bg-[#ef4444] text-white'
                    : 'bg-[#bcd35d] text-[#140a18]'
                }`}
              >
                {num}
              </span>
              <span>{topic.category[lang]}</span>
            </div>

            <h2 className="text-3xl font-black leading-[1.08] tracking-tight text-[#f7f4f9] sm:text-5xl">
              {topic.title[lang]}
            </h2>

            {topic.lead && (
              <p className="max-w-4xl text-base leading-relaxed text-[#c8bbd0] sm:text-xl">
                {topic.lead[lang]}
              </p>
            )}

            {topic.stats && topic.stats.length > 0 && (
              <div className="grid gap-4 sm:grid-cols-3">
                {topic.stats.map((stat) => (
                  <div
                    key={stat.value}
                    className={`rounded-xl border border-t-[3px] border-white/10 bg-[#140a18] p-4 sm:p-5 ${statAccentClass(stat.accent)}`}
                  >
                    <div className="font-mono text-3xl font-extrabold text-[#f7f4f9] sm:text-4xl">
                      {stat.value}
                    </div>
                    <div className="mt-1.5 text-xs leading-snug text-[#c8bbd0] sm:text-sm">
                      {stat.label[lang]}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {topic.cards && topic.cards.length > 0 && (
              <div
                className={`grid gap-4 sm:gap-5 ${
                  topic.cardsLayout === '3-col'
                    ? 'md:grid-cols-3'
                    : topic.cardsLayout === 'asymmetric'
                      ? 'md:grid-cols-[1.15fr_0.85fr]'
                      : 'md:grid-cols-2'
                }`}
              >
                {topic.cards.map((card) => (
                  <SlideCardView
                    key={card.title.en}
                    card={card}
                    lang={lang}
                    isCoralList={isDanger}
                  />
                ))}
              </div>
            )}

            {topic.code && (
              <pre className="overflow-x-auto rounded-xl border border-white/10 bg-[#140a18] p-4 font-mono text-xs leading-relaxed text-[#e8e1ed] sm:p-5 sm:text-sm">
                <code>{topic.code}</code>
              </pre>
            )}

            {topic.bullets && topic.bullets.length > 0 && (
              <ul className="flex flex-col gap-3 text-sm leading-snug text-[#c8bbd0] sm:text-lg">
                {topic.bullets.map((bullet) => (
                  <li key={bullet.en} className="flex gap-2.5">
                    <span
                      className={`font-black ${isDanger ? 'text-[#ef4444]' : 'text-[#bcd35d]'}`}
                      aria-hidden="true"
                    >
                      ▸
                    </span>
                    <span>{bullet[lang]}</span>
                  </li>
                ))}
              </ul>
            )}

            {topic.callout && (
              <div className="rounded-r-xl border-l-4 border-[#219eab] bg-[#219eab]/10 px-5 py-3.5 text-sm leading-relaxed text-[#f7f4f9] sm:text-base">
                {topic.callout[lang]}
              </div>
            )}
          </div>
        ),
      });
    });

    // Newsletters slide
    if (customization.includeNewsletters) {
      list.push({
        id: 'newsletters',
        title: isPl
          ? 'Źródła · Polecane newslettery'
          : 'Sources · Newsletters worth subscribing to',
        pace: '0:45',
        notes: isPl
          ? [
              'Każdy temat z dzisiejszej prezki wpadł na maila z tych newsletterów w ostatnich dwóch tygodniach — bez siedzenia 24/7 na X.',
              'Zróbcie zdjęcie slajdu, jeśli chcecie listę linków!',
            ]
          : [
              'Every single story in this talk came straight from these newsletters over the last two weeks — no doomscrolling required.',
              'Feel free to snap a photo of this slide!',
            ],
        render: () => (
          <div className="flex flex-col justify-center gap-6">
            <div className="inline-flex items-center gap-3 font-mono text-xs font-bold uppercase tracking-widest text-[#219eab] sm:text-sm">
              <span className="rounded bg-[#bcd35d] px-2.5 py-0.5 text-[#140a18]">
                BONUS
              </span>
              <span>{isPl ? 'Bądź na bieżąco' : 'Stay in the loop'}</span>
            </div>
            <h2 className="text-3xl font-black leading-tight tracking-tight text-[#f7f4f9] sm:text-5xl">
              {isPl ? (
                <>
                  Skąd te wszystkie newsy?{' '}
                  <span className="text-[#bcd35d]">Polecane newslettery</span>
                </>
              ) : (
                <>
                  Where I found all this —{' '}
                  <span className="text-[#bcd35d]">great newsletters</span>
                </>
              )}
            </h2>
            <div className="grid gap-5 md:grid-cols-2">
              {issue.newsletterGroups.map((group) => (
                <div
                  key={group.title.en}
                  className={`flex flex-col gap-3 rounded-2xl border p-6 ${cardAccentClasses(group.accent)}`}
                >
                  <h3 className="text-xl font-extrabold text-[#f7f4f9]">
                    {group.title[lang]}
                  </h3>
                  <ul className="flex flex-col gap-3 text-sm text-[#c8bbd0] sm:text-base">
                    {group.items.map((item) => (
                      <li key={item.name} className="flex gap-2.5">
                        <span
                          className="font-black text-[#bcd35d]"
                          aria-hidden="true"
                        >
                          ▸
                        </span>
                        <span>
                          <strong className="text-[#f7f4f9]">
                            {item.name}
                          </strong>{' '}
                          — {item.description[lang]} (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noreferrer"
                            className="font-mono text-xs text-[#219eab] hover:text-[#bcd35d]"
                          >
                            {item.shortUrl} ↗
                          </a>
                          )
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ),
      });
    }

    // Outro slide
    if (customization.includeDiscussion) {
      list.push({
        id: 'outro',
        title: isPl ? 'Dzięki! Czas na dyskusję' : "Thanks! Let's grab a beer",
        pace: '0:30',
        notes: isPl
          ? [
              `To tyle! Zostawiam 3 pytania do rozmów przy barze. Dzięki ${city} i udanego ${eventName}!`,
            ]
          : [
              `That's a wrap! Leaving 3 conversation starters on the screen for after the talk. Thanks ${city} and enjoy ${eventName}!`,
            ],
        render: () => (
          <div className="flex flex-col justify-center gap-6">
            <div className="inline-flex items-center gap-3 font-mono text-xs font-bold uppercase tracking-widest text-[#219eab] sm:text-sm">
              <span className="rounded bg-[#bcd35d] px-2.5 py-0.5 text-[#140a18]">
                END
              </span>
              <span>
                {eventName} {city}
              </span>
            </div>
            <h2 className="text-3xl font-black leading-tight tracking-tight text-[#f7f4f9] sm:text-5xl">
              {isPl ? (
                <>
                  Dzięki!{' '}
                  <span className="text-[#bcd35d]">
                    Czas na piwo i dyskusję
                  </span>{' '}
                  🍻
                </>
              ) : (
                <>
                  Thanks!{' '}
                  <span className="text-[#bcd35d]">
                    Time for beers &amp; debates
                  </span>{' '}
                  🍻
                </>
              )}
            </h2>
            <div className="grid gap-5 md:grid-cols-3">
              {issue.discussionQuestions.map((q) => (
                <div
                  key={q.title.en}
                  className={`flex flex-col gap-2.5 rounded-2xl border p-6 ${cardAccentClasses(q.accent)}`}
                >
                  <h3 className="text-lg font-extrabold text-[#f7f4f9]">
                    {q.title[lang]}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#c8bbd0] sm:text-base">
                    {q.question[lang]}
                  </p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-x-8 gap-y-2 border-t border-white/15 pt-4 font-mono text-sm text-[#c8bbd0]">
              <span className="font-bold text-[#bcd35d]">
                meetjs.pl/news/{issue.slug}
              </span>
              <span>{dateLabel}</span>
            </div>
          </div>
        ),
      });
    }

    return list;
  }, [
    activeTopics,
    city,
    customization.customSlide,
    customization.includeDiscussion,
    customization.includeNewsletters,
    dateLabel,
    estimatedMinutes,
    eventName,
    isPl,
    issue,
    lang,
  ]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [remainingSeconds, setRemainingSeconds] = useState(
    estimatedMinutes * 60,
  );
  const [timerRunning, setTimerRunning] = useState(false);

  const overviewDialogRef = useRef<HTMLDialogElement | null>(null);
  const presenterPopupRef = useRef<Window | null>(null);
  const channelRef = useRef<BroadcastChannel | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const currentIndexRef = useRef(0);

  const channelName = `meetjs-news-deck-${issue.slug}`;
  const storageKey = `meetjs-news-deck-slide-${issue.slug}`;

  useEffect(() => {
    currentIndexRef.current = currentIndex;
  }, [currentIndex]);

  // Sync slide index with URL hash (#1..#N) without hydration mismatch
  useEffect(() => {
    let active = true;
    const syncFromHash = () => {
      if (!active) return;
      const hashNum = parseInt(window.location.hash.replace('#', ''), 10);
      if (!Number.isNaN(hashNum) && hashNum >= 1 && hashNum <= slides.length) {
        setCurrentIndex(hashNum - 1);
      }
    };
    queueMicrotask(syncFromHash);
    window.addEventListener('hashchange', syncFromHash);
    return () => {
      active = false;
      window.removeEventListener('hashchange', syncFromHash);
    };
  }, [slides.length]);

  const broadcastSlide = useCallback(
    (idx: number) => {
      const payload = { type: 'slide', index: idx };
      try {
        channelRef.current?.postMessage(payload);
      } catch {
        // ignore
      }
      try {
        localStorage.setItem(storageKey, String(idx));
      } catch {
        // ignore
      }
      try {
        if (isPresenter && window.opener && !window.opener.closed) {
          window.opener.postMessage(payload, window.location.origin);
        } else if (
          !isPresenter &&
          presenterPopupRef.current &&
          !presenterPopupRef.current.closed
        ) {
          presenterPopupRef.current.postMessage(
            payload,
            window.location.origin,
          );
        }
      } catch {
        // ignore
      }
    },
    [isPresenter, storageKey],
  );

  const goTo = useCallback(
    (targetIdx: number, fromRemote = false) => {
      const clamped = Math.max(0, Math.min(slides.length - 1, targetIdx));
      if (clamped === currentIndexRef.current) return;
      const direction =
        clamped > currentIndexRef.current ? 'forward' : 'backward';

      const applyUpdate = () => {
        setCurrentIndex(clamped);
        window.history.replaceState(
          null,
          '',
          `${window.location.pathname}${window.location.search}#${clamped + 1}`,
        );
      };

      const docWithVT = document as Document & {
        startViewTransition?: (
          arg: (() => void) | { update: () => void; types: string[] },
        ) => unknown;
      };

      if (isPresenter || !docWithVT.startViewTransition) {
        applyUpdate();
      } else {
        try {
          docWithVT.startViewTransition({
            update: applyUpdate,
            types: [direction],
          });
        } catch {
          docWithVT.startViewTransition(applyUpdate);
        }
      }

      if (!fromRemote) {
        broadcastSlide(clamped);
      }
    },
    [broadcastSlide, isPresenter, slides.length],
  );

  // Sync across tabs/windows
  useEffect(() => {
    if (typeof BroadcastChannel !== 'undefined') {
      const ch = new BroadcastChannel(channelName);
      channelRef.current = ch;
      ch.onmessage = (event) => {
        if (
          event.data?.type === 'slide' &&
          typeof event.data.index === 'number'
        ) {
          goTo(event.data.index, true);
        }
      };
    }

    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      if (
        event.data?.type === 'slide' &&
        typeof event.data.index === 'number'
      ) {
        goTo(event.data.index, true);
      }
    };

    const onStorage = (event: StorageEvent) => {
      if (event.key === storageKey && event.newValue !== null) {
        const idx = parseInt(event.newValue, 10);
        if (!Number.isNaN(idx)) goTo(idx, true);
      }
    };

    window.addEventListener('message', onMessage);
    window.addEventListener('storage', onStorage);

    return () => {
      channelRef.current?.close();
      channelRef.current = null;
      window.removeEventListener('message', onMessage);
      window.removeEventListener('storage', onStorage);
    };
  }, [channelName, goTo, storageKey]);

  // Presenter timer interval
  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setRemainingSeconds((prev) => prev - 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  // Safari fallback for <dialog closedby="any">
  useEffect(() => {
    const dialog = overviewDialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const openPresenterWindow = useCallback(() => {
    if (isPresenter) return;
    const params = new URLSearchParams(window.location.search);
    params.set('presenter', '1');
    const url = `${window.location.pathname}?${params.toString()}#${currentIndexRef.current + 1}`;
    const popup = window.open(
      url,
      'meetjs-news-presenter',
      'width=1100,height=740',
    );
    presenterPopupRef.current = popup;
    popup?.focus();
  }, [isPresenter]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      void document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      void document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (overviewDialogRef.current?.open) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      switch (e.key) {
        case 'ArrowRight':
        case 'PageDown':
        case ' ':
          if (
            e.key === ' ' &&
            (document.activeElement?.tagName === 'BUTTON' ||
              document.activeElement?.tagName === 'A')
          ) {
            return;
          }
          e.preventDefault();
          goTo(currentIndexRef.current + 1);
          break;
        case 'ArrowLeft':
        case 'PageUp':
          e.preventDefault();
          goTo(currentIndexRef.current - 1);
          break;
        case 'Home':
          e.preventDefault();
          goTo(0);
          break;
        case 'End':
          e.preventDefault();
          goTo(slides.length - 1);
          break;
        case 'p':
        case 'P':
          if (!isPresenter) {
            e.preventDefault();
            openPresenterWindow();
          }
          break;
        case 'o':
        case 'O':
        case 'g':
        case 'G':
          if (!isPresenter) {
            e.preventDefault();
            overviewDialogRef.current?.showModal();
          }
          break;
        case 'f':
        case 'F':
          if (!isPresenter) {
            e.preventDefault();
            toggleFullscreen();
          }
          break;
        case 't':
        case 'T':
          if (isPresenter) {
            e.preventDefault();
            setTimerRunning((v) => !v);
          }
          break;
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [goTo, isPresenter, openPresenterWindow, slides.length, toggleFullscreen]);

  const activeSlide = slides[currentIndex] ?? slides[0];
  const nextSlide = slides[currentIndex + 1];
  const progressPercent = ((currentIndex + 1) / slides.length) * 100;

  const timerOver = remainingSeconds < 0;
  const timerWarn = !timerOver && remainingSeconds <= 180;
  const timerAbs = Math.abs(remainingSeconds);
  const timerLabel = `${timerOver ? '-' : ''}${String(Math.floor(timerAbs / 60)).padStart(2, '0')}:${String(timerAbs % 60).padStart(2, '0')}`;

  if (isPresenter) {
    return (
      <div className="fixed inset-0 z-50 grid grid-rows-[auto_1fr_auto] bg-[#140a18] text-[#f7f4f9]">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-[#2b1932] px-6 py-4">
          <div className="flex items-center gap-3.5">
            <span className="rounded-md bg-[#bcd35d] px-2.5 py-1 font-mono text-xs font-bold uppercase text-[#140a18]">
              {isPl ? 'Widok mówcy' : 'Presenter View'}
            </span>
            <strong className="font-mono text-sm">
              {isPl ? 'Slajd' : 'Slide'} {currentIndex + 1} / {slides.length}
            </strong>
          </div>

          <div className="flex items-center gap-3">
            <div
              className={`min-w-[94px] text-right font-mono text-2xl font-extrabold tabular-nums ${
                timerOver
                  ? 'text-[#ef4444]'
                  : timerWarn
                    ? 'text-[#f59e0b]'
                    : 'text-[#f7f4f9]'
              }`}
            >
              {timerLabel}
            </div>
            <button
              type="button"
              onClick={() => setTimerRunning((v) => !v)}
              className="rounded-lg border border-white/15 bg-[#140a18] px-3.5 py-2 font-mono text-xs font-bold hover:border-[#bcd35d] hover:text-[#bcd35d]"
            >
              {timerRunning ? (isPl ? 'Pauza (T)' : 'Pause (T)') : 'Start (T)'}
            </button>
            <button
              type="button"
              onClick={() => {
                setTimerRunning(false);
                setRemainingSeconds(estimatedMinutes * 60);
              }}
              className="rounded-lg border border-white/15 bg-[#140a18] px-3.5 py-2 font-mono text-xs font-bold hover:border-[#bcd35d] hover:text-[#bcd35d]"
            >
              Reset
            </button>
          </div>
        </header>

        <div className="grid gap-5 overflow-hidden p-6 lg:grid-cols-[1.45fr_0.85fr]">
          <section
            aria-label={isPl ? 'Notatki do slajdu' : 'Speaker notes'}
            className="flex flex-col gap-3 overflow-y-auto rounded-2xl border border-[#bcd35d]/45 bg-[#2b1932] p-6"
          >
            <h1 className="text-2xl font-extrabold text-[#bcd35d]">
              {activeSlide.title}
            </h1>
            <div className="font-mono text-sm text-[#219eab]">
              {isPl ? 'Sugerowany czas slajdu' : 'Target pace'}: ~
              {activeSlide.pace}
            </div>
            <div className="mt-2 space-y-4 text-lg leading-relaxed text-[#f7f4f9]">
              {activeSlide.notes.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </section>

          <aside className="flex flex-col gap-4 overflow-hidden">
            <div className="rounded-2xl border border-white/10 bg-[#2b1932] p-5">
              <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#219eab]">
                {isPl ? 'Następny slajd' : 'Up next'}
              </div>
              <div className="mt-1.5 text-lg font-extrabold text-[#f7f4f9]">
                {nextSlide
                  ? nextSlide.title
                  : isPl
                    ? 'Koniec prezentacji 🍻'
                    : 'End of talk 🍻'}
              </div>
            </div>

            <div className="flex flex-1 flex-col gap-1.5 overflow-y-auto rounded-2xl border border-white/10 bg-[#2b1932] p-3">
              {slides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goTo(idx)}
                  aria-current={idx === currentIndex ? 'true' : 'false'}
                  className={`rounded-lg border px-3 py-2 text-left text-sm font-semibold transition-colors ${
                    idx === currentIndex
                      ? 'border-[#bcd35d] bg-[#bcd35d]/15 text-[#bcd35d]'
                      : 'border-transparent text-[#c8bbd0] hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {String(idx + 1).padStart(2, '0')}. {slide.title}
                </button>
              ))}
            </div>
          </aside>
        </div>

        <footer className="flex items-center justify-between border-t border-white/10 bg-[#2b1932] px-6 py-3.5 font-mono text-xs text-[#c8bbd0]">
          <span>
            {isPl
              ? 'Zsynchronizowane z Widokiem dla widza (← / → / Spacja)'
              : 'Synced with Audience View (← / → / Space)'}
          </span>
          <div className="flex gap-2.5">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => goTo(currentIndex - 1)}
              className="rounded-lg border border-white/15 bg-[#140a18] px-3.5 py-2 font-bold text-[#f7f4f9] disabled:opacity-35"
            >
              ← {isPl ? 'Wstecz' : 'Prev'}
            </button>
            <button
              type="button"
              disabled={currentIndex === slides.length - 1}
              onClick={() => goTo(currentIndex + 1)}
              className="rounded-lg border border-white/15 bg-[#140a18] px-3.5 py-2 font-bold text-[#f7f4f9] disabled:opacity-35"
            >
              {isPl ? 'Dalej' : 'Next'} →
            </button>
          </div>
        </footer>
      </div>
    );
  }

  // Clean Audience View (default)
  return (
    <div className="news-deck-root fixed inset-0 z-50 grid overflow-hidden text-[#f7f4f9]">
      {/* Subtle meet.js watermark (hidden on cover slide) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed left-8 top-6 z-10 flex items-center gap-3 transition-opacity duration-200 ${
          currentIndex === 0 ? 'opacity-0' : 'opacity-70'
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.svg" alt="" className="h-5 w-auto" />
        <span className="font-mono text-xs font-semibold tracking-wide text-[#bcd35d]">
          {eventName} {city}
        </span>
      </div>

      {/* Invisible hover corner controls (keep projector spotless!) */}
      <div className="fixed right-4 top-3 z-20 flex gap-2 p-1.5 opacity-0 transition-opacity duration-200 focus-within:opacity-100 hover:opacity-100">
        <button
          type="button"
          onClick={openPresenterWindow}
          className="rounded-lg border border-white/15 bg-[#140a18]/90 px-3 py-1.5 font-mono text-xs font-semibold text-[#c8bbd0] backdrop-blur hover:border-[#bcd35d] hover:text-[#bcd35d]"
        >
          {isPl ? 'Okno mówcy (P)' : 'Presenter View (P)'}
        </button>
        <button
          type="button"
          onClick={toggleFullscreen}
          className="rounded-lg border border-white/15 bg-[#140a18]/90 px-3 py-1.5 font-mono text-xs font-semibold text-[#c8bbd0] backdrop-blur hover:border-[#bcd35d] hover:text-[#bcd35d]"
        >
          {isPl ? 'Pełny ekran (F)' : 'Fullscreen (F)'}
        </button>
        {onExit ? (
          <button
            type="button"
            onClick={onExit}
            className="rounded-lg border border-white/15 bg-[#140a18]/90 px-3 py-1.5 font-mono text-xs font-semibold text-[#c8bbd0] backdrop-blur hover:border-[#bcd35d] hover:text-[#bcd35d]"
          >
            {isPl ? 'Wyjdź' : 'Exit'}
          </button>
        ) : (
          <Link
            href={`/news/${issue.slug}` as Route}
            className="rounded-lg border border-white/15 bg-[#140a18]/90 px-3 py-1.5 font-mono text-xs font-semibold text-[#c8bbd0] backdrop-blur hover:border-[#bcd35d] hover:text-[#bcd35d]"
          >
            {isPl ? 'Wyjdź' : 'Exit'}
          </Link>
        )}
      </div>

      {/* Main slide stage */}
      <main
        className="news-deck-stage grid h-full w-full place-items-center overflow-y-auto px-6 py-12 sm:px-14 lg:px-24"
        aria-live="polite"
        onTouchStart={(e) => {
          touchStartXRef.current = e.changedTouches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartXRef.current === null) return;
          const dx =
            (e.changedTouches[0]?.clientX ?? 0) - touchStartXRef.current;
          touchStartXRef.current = null;
          if (Math.abs(dx) > 50) {
            goTo(currentIndexRef.current + (dx < 0 ? 1 : -1));
          }
        }}
      >
        <section className="w-full max-w-7xl">{activeSlide.render()}</section>
      </main>

      {/* Subtle counter & 3px progress line */}
      <div
        className={`pointer-events-none fixed bottom-4 right-7 z-10 font-mono text-xs font-semibold tabular-nums text-[#c8bbd0]/45 transition-opacity ${
          currentIndex === 0 ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {currentIndex + 1} / {slides.length}
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-10 h-[3px] bg-white/5"
      >
        <div
          className="h-full bg-gradient-to-r from-[#219eab] to-[#bcd35d] transition-[width] duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Native Modal Dialog for Slide Overview (O key) */}
      <dialog
        ref={overviewDialogRef}
        {...({ closedby: 'any' } as Record<string, string>)}
        aria-labelledby="news-overview-title"
        onClose={(e) => {
          e.currentTarget.returnValue = '';
        }}
        className="news-overview-dialog max-h-[84vh] w-full max-w-5xl rounded-2xl border border-[#bcd35d]/45 bg-[#140a18] p-0 text-[#f7f4f9] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <h1
            id="news-overview-title"
            className="text-lg font-extrabold text-[#bcd35d]"
          >
            {isPl
              ? `Przegląd slajdów (${slides.length})`
              : `Slide Overview (${slides.length})`}
          </h1>
          <form method="dialog">
            <button
              type="submit"
              autoFocus
              className="rounded-lg border border-white/15 bg-[#2b1932] px-3 py-1.5 font-mono text-xs font-semibold text-[#c8bbd0] hover:border-[#bcd35d] hover:text-[#bcd35d]"
            >
              {isPl ? 'Zamknij (Esc)' : 'Close (Esc)'}
            </button>
          </form>
        </div>
        <div className="grid grid-cols-1 gap-3 overflow-y-auto p-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              aria-current={idx === currentIndex ? 'true' : 'false'}
              onClick={() => {
                overviewDialogRef.current?.close();
                goTo(idx);
              }}
              className={`flex flex-col gap-1.5 rounded-xl border p-3.5 text-left transition-colors ${
                idx === currentIndex
                  ? 'border-[#bcd35d] bg-[#382141]'
                  : 'border-white/10 bg-[#2b1932] hover:border-[#bcd35d]/60'
              }`}
            >
              <span className="font-mono text-xs font-bold text-[#bcd35d]">
                {isPl ? 'SLAJD' : 'SLIDE'} {String(idx + 1).padStart(2, '0')} ·
                ~{slide.pace}
              </span>
              <span className="text-sm font-bold leading-snug text-[#f7f4f9]">
                {slide.title}
              </span>
            </button>
          ))}
        </div>
      </dialog>
    </div>
  );
}
