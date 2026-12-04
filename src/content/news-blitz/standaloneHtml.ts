import {
  estimateDurationMinutes,
  filterIssueTopics,
  formatPace,
} from './index';
import type {
  DeckCustomization,
  NewsAccent,
  NewsCard,
  NewsIssue,
  NewsLang,
  NewsTopic,
} from './schema';

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

const MEETJS_LOGO_SVG = `<svg class="brand-logo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 510.24 141.73"><g fill="#ffffff"><path d="M8.48,31.78h14.39v10.26c0,3.06-.31,5.67-.31,5.67h.31c3.67-9.03,14.54-17.76,26.64-17.76,13.01,0,20.67,5.97,23.27,17.61h.31c4.29-9.34,15-17.61,27.56-17.61,17.46,0,25.57,9.95,25.57,29.7v49.61h-14.85v-46.39c0-10.87-2.14-19.44-13.78-19.44-10.87,0-18.98,9.19-21.74,19.75-.77,3.21-1.07,6.74-1.07,10.72v35.37h-14.85v-46.39c0-10.1-1.53-19.44-13.47-19.44s-19.29,9.34-22.2,20.36c-.77,3.06-.92,6.58-.92,10.11v35.37h-14.85V31.78Z"/><path d="M181.8,29.94c21.89,0,33.53,16.23,33.53,36.29,0,1.99-.46,6.43-.46,6.43h-56.5c.77,17,12.86,25.57,26.64,25.57s22.96-9.03,22.96-9.03l6.12,10.87s-11.48,11.02-30.01,11.02c-24.34,0-41.03-17.61-41.03-40.57,0-24.65,16.69-40.57,38.74-40.57h0ZM200.17,61.48c-.46-13.32-8.73-19.75-18.68-19.75-11.33,0-20.52,7.04-22.66,19.75h41.34Z"/><path d="M266.78,29.94c21.89,0,33.53,16.23,33.53,36.29,0,1.99-.46,6.43-.46,6.43h-56.5c.77,17,12.86,25.57,26.64,25.57s22.97-9.03,22.97-9.03l6.12,10.87s-11.48,11.02-30.01,11.02c-24.34,0-41.03-17.61-41.03-40.57,0-24.65,16.69-40.57,38.74-40.57h0ZM285.15,61.48c-.46-13.32-8.73-19.75-18.68-19.75-11.33,0-20.52,7.04-22.66,19.75h41.34Z"/><path d="M321.59,44.79h-10.11v-11.94h10.56V10.5h14.39v22.35h18.68v11.94h-18.68v34.45c0,15.46,10.87,17.45,16.54,17.45,2.14,0,3.52-.31,3.52-.31v13.17s-2.14.31-5.21.31c-9.95,0-29.7-3.06-29.7-28.94v-36.13h.01Z"/></g><path fill="#bcd35d" d="M373.19,93.48h15.62v15.77h-15.62v-15.77Z"/><g fill="#219eab"><path d="M426.78,31.78v80.07c0,25.88-19.9,28.94-29.55,28.94-3.21,0-5.21-.31-5.21-.31v-12.71s1.38.15,3.37.15c5.67,0,16.69-1.84,16.69-16.99V31.77h14.7ZM411.93,1.16h15v15.16h-15V1.16Z"/><path d="M450.97,89.19s8.73,9.03,22.2,9.03c6.43,0,12.86-3.37,12.86-9.65,0-14.24-39.81-11.33-39.81-36.59,0-14.09,12.55-22.05,28.02-22.05,17,0,24.96,8.57,24.96,8.57l-5.97,11.18s-6.89-6.89-19.14-6.89c-6.43,0-12.71,2.76-12.71,9.49,0,13.93,39.81,10.87,39.81,36.29,0,12.86-11.02,22.51-28.02,22.51-18.98,0-29.4-11.33-29.4-11.33l7.2-10.56h0Z"/></g></svg>`;

const MEETJS_FESTIVE_LOGO_SVG = `<svg class="cover-logo" viewBox="0 0 2263 728" xmlns="http://www.w3.org/2000/svg" aria-label="meet.js" role="img"><path d="M209.655,273.501l59.958,0l0,42.75c0,12.75 -1.292,23.625 -1.292,23.625l1.292,0c15.292,-37.625 60.583,-74 111,-74c54.208,0 86.125,24.875 96.958,73.375l1.292,0c17.875,-38.917 62.5,-73.375 114.833,-73.375c72.75,0 106.542,41.458 106.542,123.75l0,206.708l-61.875,0l0,-193.292c0,-45.292 -8.917,-81 -57.417,-81c-45.292,0 -79.083,38.292 -90.583,82.292c-3.208,13.375 -4.458,28.083 -4.458,44.667l0,147.375l-61.875,0l0,-193.292c0,-42.083 -6.375,-81 -56.125,-81c-49.75,0 -80.375,38.917 -92.5,84.833c-3.208,12.75 -3.833,27.417 -3.833,42.125l0,147.375l-61.875,0l0,-322.792l-0.042,-0.125Z" fill="#fff"/><path d="M931.822,265.834c91.208,0 139.708,67.625 139.708,151.208c0,8.292 -1.917,26.792 -1.917,26.792l-235.417,0c3.208,70.833 53.583,106.542 111,106.542c57.417,0 95.667,-37.625 95.667,-37.625l25.5,45.292c0,0 -47.833,45.917 -125.042,45.917c-101.417,0 -170.958,-73.375 -170.958,-169.042c0,-102.708 69.542,-169.042 161.417,-169.042l0.042,-0.042Zm76.542,131.417c-1.917,-55.5 -36.375,-82.292 -77.833,-82.292c-47.208,0 -85.5,29.333 -94.417,82.292l172.25,0Z" fill="#fff"/><path d="M1285.905,265.834c91.208,0 139.708,67.625 139.708,151.208c0,8.292 -1.917,26.792 -1.917,26.792l-235.417,0c3.208,70.833 53.583,106.542 111,106.542c57.417,0 95.708,-37.625 95.708,-37.625l25.5,45.292c0,0 -47.833,45.917 -125.042,45.917c-101.417,0 -170.958,-73.375 -170.958,-169.042c0,-102.708 69.542,-169.042 161.417,-169.042l0.042,-0.042Zm76.542,131.417c-1.917,-55.5 -36.375,-82.292 -77.833,-82.292c-47.208,0 -85.5,29.333 -94.417,82.292l172.25,0Z" fill="#fff"/><path d="M1514.28,327.709l-42.125,0l0,-49.75l44,0l0,-93.125l59.958,0l0,93.125l77.833,0l0,49.75l-77.833,0l0,143.542c0,64.417 45.292,72.708 68.917,72.708c8.917,0 14.667,-1.292 14.667,-1.292l0,54.875c0,0 -8.917,1.292 -21.708,1.292c-41.458,0 -123.75,-12.75 -123.75,-120.583l0,-150.542l0.042,0Z" fill="#fff"/><rect x="1729.28" y="530.584" width="65.083" height="65.708" fill="#bcd35d"/><path d="M1952.572,273.459l0,333.667c0,107.833 -82.917,120.583 -123.125,120.583c-13.375,0 -21.708,-1.292 -21.708,-1.292l0,-52.958c0,0 5.75,0.625 14.042,0.625c23.625,0 69.542,-7.667 69.542,-70.792l0,-329.833l61.25,0Zm-61.875,-127.542l62.5,0l0,63.167l-62.5,0l0,-63.167Z" fill="#219eab"/><path d="M2053.363,512.709c0,0 36.375,37.625 92.5,37.625c26.792,0 53.583,-14.042 53.583,-40.208c0,-59.333 -165.875,-47.208 -165.875,-152.458c0,-58.708 52.292,-91.875 116.75,-91.875c70.833,0 104,35.708 104,35.708l-24.875,46.583c0,0 -28.708,-28.708 -79.75,-28.708c-26.792,0 -52.958,11.5 -52.958,39.542c0,58.042 165.875,45.292 165.875,151.208c0,53.583 -45.917,93.792 -116.75,93.792c-79.083,0 -122.5,-47.208 -122.5,-47.208l30,-44Z" fill="#219eab"/><path d="M122.737,179.073l-19.531,-46.087l7.375,-3.965c13.569,-7.229 29.018,-13.281 44.664,-17.365c51.719,-13.563 100.098,-3.386 137.335,28.983c13.559,11.823 23.085,22.706 34.491,39.561l6.63,9.754l3.161,-1.114c4.393,-1.498 -191.474,115.03 -188.089,111.836l2.254,-2.173l-2.653,-5.166c-5.519,-10.692 -8.857,-23.445 -9.894,-37.356c-0.62,-8.529 -0.441,-16.768 0.827,-35.455c1.391,-21.054 0.936,-27.318 -2.3,-32.763c-2.32,-3.904 -5.518,-6.244 -10.687,-7.691l-3.583,-0.999Z" fill="#e00900"/><path d="M45.552,129.223c-24.525,14.573 -32.609,46.308 -18.041,70.824c14.568,24.516 46.306,32.588 70.831,18.015c24.525,-14.573 32.609,-46.308 18.041,-70.824c-14.568,-24.516 -46.306,-32.588 -70.831,-18.015Z" fill="#fff"/><path d="M141.621,351.731l12.116,20.39c11.721,19.725 37.251,26.223 56.976,14.502l171.677,-102.015c19.725,-11.721 26.223,-37.251 14.502,-56.976l-12.116,-20.39c-11.721,-19.725 -37.251,-26.223 -56.976,-14.502l-171.677,102.015c-19.725,11.721 -26.223,37.251 -14.502,56.976Z" fill="#fff"/></svg>`;

function cardAccentClass(accent?: NewsAccent): string {
  return accent ? ` card-${accent}` : '';
}

function renderCardHtml(
  card: NewsCard,
  lang: NewsLang,
  isCoralList: boolean,
): string {
  const parts: string[] = [`<h3>${escapeHtml(card.title[lang])}</h3>`];

  if (card.stats && card.stats.length > 0) {
    const statItems = card.stats
      .map(
        (stat) =>
          `<div class="stat-box${stat.accent ? ` ${stat.accent}` : ''}"><div class="stat-value">${escapeHtml(stat.value)}</div><div class="stat-label">${escapeHtml(stat.label[lang])}</div></div>`,
      )
      .join('');
    parts.push(
      `<div class="stats-row" style="grid-template-columns:repeat(${card.stats.length},minmax(0,1fr));">${statItems}</div>`,
    );
  }

  if (card.body) {
    parts.push(`<p>${escapeHtml(card.body[lang])}</p>`);
  }

  if (card.bullets && card.bullets.length > 0) {
    const items = card.bullets
      .map((item) => `<li>${escapeHtml(item[lang])}</li>`)
      .join('');
    parts.push(
      `<ul class="bullets${isCoralList ? ' bullets-coral' : ''}">${items}</ul>`,
    );
  }

  if (card.code) {
    parts.push(`<pre><code>${escapeHtml(card.code)}</code></pre>`);
  }

  if (card.soundDemo) {
    parts.push(
      `<div class="sound-row"><button type="button" class="sound-btn" data-sound="mech">${lang === 'pl' ? 'Klik mechaniczny' : 'Mech click'}</button><button type="button" class="sound-btn" data-sound="pop">Pop</button><button type="button" class="sound-btn" data-sound="switch">Toggle</button></div>`,
    );
  }

  if (card.sources && card.sources.length > 0) {
    const links = card.sources
      .map(
        (src) =>
          `<a class="source-link" href="${escapeHtml(src.url)}" target="_blank" rel="noreferrer">${escapeHtml(src.label)} ↗</a>`,
      )
      .join('');
    parts.push(`<div class="sources">${links}</div>`);
  }

  return `<div class="card${cardAccentClass(card.accent)}">${parts.join('')}</div>`;
}

function renderTopicSlideHtml(
  topic: NewsTopic,
  index: number,
  lang: NewsLang,
): string {
  const num = String(index + 1).padStart(2, '0');
  const isDanger = topic.accent === 'coral';
  const notesHtml = topic.speakerNotes[lang]
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join('');

  const bodyParts: string[] = [
    `<div class="kicker${isDanger ? ' kicker-danger' : ''}"><span class="kicker-num">${num}</span> ${escapeHtml(topic.category[lang])}</div>`,
    `<h2>${escapeHtml(topic.title[lang])}</h2>`,
  ];

  if (topic.lead) {
    bodyParts.push(`<p class="lead">${escapeHtml(topic.lead[lang])}</p>`);
  }

  if (topic.stats && topic.stats.length > 0) {
    const statsHtml = topic.stats
      .map(
        (stat) =>
          `<div class="stat-box${stat.accent ? ` ${stat.accent}` : ''}"><div class="stat-value">${escapeHtml(stat.value)}</div><div class="stat-label">${escapeHtml(stat.label[lang])}</div></div>`,
      )
      .join('');
    bodyParts.push(`<div class="stats-row">${statsHtml}</div>`);
  }

  if (topic.cards && topic.cards.length > 0) {
    const layoutClass =
      topic.cardsLayout === '3-col'
        ? 'grid-3'
        : topic.cardsLayout === 'asymmetric'
          ? 'grid-asymmetric'
          : 'grid-2';
    const cardsHtml = topic.cards
      .map((card) => renderCardHtml(card, lang, isDanger))
      .join('');
    bodyParts.push(`<div class="${layoutClass}">${cardsHtml}</div>`);
  }

  if (topic.code) {
    bodyParts.push(`<pre><code>${escapeHtml(topic.code)}</code></pre>`);
  }

  if (topic.bullets && topic.bullets.length > 0) {
    const items = topic.bullets
      .map((b) => `<li>${escapeHtml(b[lang])}</li>`)
      .join('');
    bodyParts.push(
      `<ul class="bullets${isDanger ? ' bullets-coral' : ''}">${items}</ul>`,
    );
  }

  if (topic.callout) {
    bodyParts.push(
      `<div class="callout teal">${escapeHtml(topic.callout[lang])}</div>`,
    );
  }

  return `<section class="slide" data-title="${escapeHtml(`${num} · ${topic.title[lang]}`)}" data-pace="${formatPace(topic.paceSeconds)}" data-notes="${escapeHtml(notesHtml)}">${bodyParts.join('')}</section>`;
}

export function buildStandaloneDeckHtml(
  issue: NewsIssue,
  customization: DeckCustomization,
): string {
  const { lang } = customization;
  const topics = filterIssueTopics(issue, customization.selectedTopicIds);
  const city = customization.city.trim() || issue.defaultCity;
  const eventName = customization.event.trim() || issue.defaultEvent;
  const dateLabel = customization.dateLabel.trim() || issue.publishedAt;
  const hasCustomSlide = Boolean(customization.customSlide?.title.trim());
  const estimatedMinutes = estimateDurationMinutes(topics, {
    includeNewsletters: customization.includeNewsletters,
    includeDiscussion: customization.includeDiscussion,
    hasCustomSlide,
  });

  const slides: string[] = [];

  // 1. Cover slide
  const coverNotes =
    lang === 'pl'
      ? `<p>Cześć ${escapeHtml(city)}! Szybki ${escapeHtml(issue.title.pl)} — ${topics.length} tematów w około ${estimatedMinutes} minut.</p>`
      : `<p>Hey ${escapeHtml(city)}! Quick ${escapeHtml(issue.title.en)} — ${topics.length} topics in around ${estimatedMinutes} minutes.</p>`;

  const coverLogo = issue.festiveLogo
    ? MEETJS_FESTIVE_LOGO_SVG
    : MEETJS_LOGO_SVG.replace('class="brand-logo"', 'class="cover-logo"');

  slides.push(`<section class="slide cover-slide active" data-title="${escapeHtml(`${eventName} ${city} — ${issue.title[lang]}`)}" data-pace="0:30" data-notes="${escapeHtml(coverNotes)}">
    ${coverLogo}
    <h1>${escapeHtml(issue.title[lang])}</h1>
    <p class="lead"><strong>${topics.length} ${lang === 'pl' ? 'tematów w' : 'topics in'} ~${estimatedMinutes} min</strong> — ${escapeHtml(issue.subtitle[lang])}</p>
    <div class="cover-meta">
      <span>${lang === 'pl' ? 'Wydarzenie' : 'Event'}: <strong>${escapeHtml(eventName)} ${escapeHtml(city)}</strong></span>
      <span>${lang === 'pl' ? 'Data' : 'Date'}: <strong>${escapeHtml(dateLabel)}</strong></span>
    </div>
  </section>`);

  // Optional Custom City Slide
  if (customization.customSlide && customization.customSlide.title.trim()) {
    const cleanBullets = customization.customSlide.bullets
      .map((b) => b.trim())
      .filter(Boolean);
    const bulletHtml =
      cleanBullets.length > 0
        ? `<div class="card card-lime"><ul class="bullets">${cleanBullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul></div>`
        : '';
    slides.push(`<section class="slide" data-title="${escapeHtml(`${city} · ${customization.customSlide.title.trim()}`)}" data-pace="1:00" data-notes="${escapeHtml(`<p>${escapeHtml(customization.customSlide.title.trim())}</p>`)}">
      <div class="kicker"><span class="kicker-num">${escapeHtml(city.toUpperCase())}</span> ${escapeHtml(eventName)}</div>
      <h2>${escapeHtml(customization.customSlide.title.trim())}</h2>
      ${bulletHtml}
    </section>`);
  }

  // Topic slides
  topics.forEach((topic, idx) => {
    slides.push(renderTopicSlideHtml(topic, idx, lang));
  });

  // Newsletters slide
  if (customization.includeNewsletters) {
    const groupsHtml = issue.newsletterGroups
      .map((group) => {
        const itemsHtml = group.items
          .map(
            (item) =>
              `<li><strong>${escapeHtml(item.name)}</strong> — ${escapeHtml(item.description[lang])} (<a class="source-link" href="${escapeHtml(item.url)}" target="_blank" rel="noreferrer">${escapeHtml(item.shortUrl)} ↗</a>)</li>`,
          )
          .join('');
        return `<div class="card${cardAccentClass(group.accent)}"><h3>${escapeHtml(group.title[lang])}</h3><ul class="bullets">${itemsHtml}</ul></div>`;
      })
      .join('');

    slides.push(`<section class="slide" data-title="${lang === 'pl' ? 'Źródła · Polecane newslettery' : 'Sources · Newsletters worth subscribing to'}" data-pace="0:45" data-notes="${escapeHtml(lang === 'pl' ? '<p>Każdy temat przyszedł z tych newsletterów — zróbcie zdjęcie slajdu!</p>' : '<p>Every story came straight from these newsletters — snap a photo of the slide!</p>')}">
      <div class="kicker"><span class="kicker-num">BONUS</span> ${lang === 'pl' ? 'Bądź na bieżąco' : 'Stay in the loop'}</div>
      <h2>${lang === 'pl' ? 'Skąd te wszystkie newsy? Polecane newslettery' : 'Where I found all this — great newsletters'}</h2>
      <div class="grid-2">${groupsHtml}</div>
    </section>`);
  }

  // Outro slide
  if (customization.includeDiscussion) {
    const questionsHtml = issue.discussionQuestions
      .map(
        (q) =>
          `<div class="card${cardAccentClass(q.accent)}"><h3>${escapeHtml(q.title[lang])}</h3><p>${escapeHtml(q.question[lang])}</p></div>`,
      )
      .join('');
    slides.push(`<section class="slide" data-title="${lang === 'pl' ? 'Dzięki! Czas na dyskusję' : "Thanks! Let's grab a beer"}" data-pace="0:30" data-notes="${escapeHtml(lang === 'pl' ? '<p>Dzięki i udanego meetupu!</p>' : '<p>Thanks everyone and enjoy the meetup!</p>')}">
      <div class="kicker"><span class="kicker-num">END</span> ${escapeHtml(eventName)} ${escapeHtml(city)}</div>
      <h2>${lang === 'pl' ? 'Dzięki! Czas na piwo i dyskusję 🍻' : 'Thanks! Time for beers & debates 🍻'}</h2>
      <div class="grid-3">${questionsHtml}</div>
      <div class="cover-meta"><span><strong>meetjs.pl/news</strong></span><span>${escapeHtml(dateLabel)}</span></div>
    </section>`);
  }

  const totalSlides = slides.length;
  const pageTitle = `${eventName} ${city} — ${issue.title[lang]} (${dateLabel})`;

  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${escapeHtml(pageTitle)}</title>
<style>
:root{--bg:#1d1023;--bg-deep:#140a18;--surface:#2b1932;--surface-hi:#382141;--border:rgba(255,255,255,.11);--border-strong:rgba(188,211,93,.45);--text:#f7f4f9;--text-muted:#c8bbd0;--lime:#bcd35d;--teal:#219eab;--amber:#f59e0b;--coral:#ef4444;--font-sans:"Montserrat",system-ui,-apple-system,sans-serif;--font-mono:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;--radius:14px}
*,*::before,*::after{box-sizing:border-box}
html,body{margin:0;height:100%;background:var(--bg);color:var(--text);font-family:var(--font-sans);overflow:hidden}
body{background-image:radial-gradient(rgba(255,255,255,.055) 1px,transparent 1px);background-size:28px 28px}
.audience-shell{position:relative;width:100%;height:100%;display:grid}
.audience-brand{position:fixed;top:24px;left:34px;display:flex;align-items:center;gap:12px;opacity:.72;z-index:10;pointer-events:none;transition:opacity .2s ease}
body[data-slide="1"] .audience-brand,body[data-slide="1"] .audience-counter{opacity:0}
.brand-logo{height:22px;width:auto;display:block}
.brand-event{font-family:var(--font-mono);font-size:.78rem;font-weight:600;color:var(--lime)}
.corner-controls{position:fixed;top:14px;right:18px;z-index:20;display:flex;gap:8px;padding:6px;opacity:0;transition:opacity .2s ease}
.corner-controls:hover,.corner-controls:focus-within{opacity:1}
.ghost-btn{appearance:none;border:1px solid var(--border);background:rgba(20,10,24,.9);color:var(--text-muted);font-family:var(--font-mono);font-size:.76rem;font-weight:600;padding:7px 11px;border-radius:8px;cursor:pointer}
.ghost-btn:hover{color:var(--lime);border-color:var(--lime)}
.audience-progress{position:fixed;left:0;right:0;bottom:0;height:3px;background:rgba(255,255,255,.06);z-index:10;pointer-events:none}
.progress-fill{height:100%;width:0%;background:linear-gradient(90deg,var(--teal),var(--lime));transition:width .28s ease}
.audience-counter{position:fixed;right:28px;bottom:16px;font-family:var(--font-mono);font-size:.78rem;color:rgba(200,187,208,.48);z-index:10;pointer-events:none}
@keyframes slide-to-left{to{transform:translateX(-100%);opacity:.25}}
@keyframes slide-from-right{from{transform:translateX(100%);opacity:.25}}
@keyframes slide-to-right{to{transform:translateX(100%);opacity:.25}}
@keyframes slide-from-left{from{transform:translateX(-100%);opacity:.25}}
.stage{view-transition-name:slide-stage;position:relative;width:100%;height:100%;overflow:hidden;display:grid;place-items:center;padding:clamp(44px,6vh,72px) clamp(28px,5.5vw,92px)}
::view-transition-group(slide-stage){animation:.34s cubic-bezier(.22,1,.36,1) both}
html:active-view-transition-type(forward)::view-transition-old(slide-stage){animation-name:slide-to-left}
html:active-view-transition-type(forward)::view-transition-new(slide-stage){animation-name:slide-from-right}
html:active-view-transition-type(backward)::view-transition-old(slide-stage){animation-name:slide-to-right}
html:active-view-transition-type(backward)::view-transition-new(slide-stage){animation-name:slide-from-left}
@media(prefers-reduced-motion:reduce){::view-transition-group(slide-stage),::view-transition-old(slide-stage),::view-transition-new(slide-stage){animation:none!important}}
.slide{display:none;width:100%;max-width:1260px;height:100%;max-height:780px;flex-direction:column;justify-content:center;gap:clamp(18px,2.4vh,28px)}
.slide.active{display:flex}
.kicker{display:inline-flex;align-items:center;gap:12px;font-family:var(--font-mono);font-size:.9rem;font-weight:700;text-transform:uppercase;letter-spacing:.12em;color:var(--teal)}
.kicker-num{color:var(--bg-deep);background:var(--lime);padding:3px 9px;border-radius:5px}
.kicker-danger{color:var(--coral)}.kicker-danger .kicker-num{background:var(--coral);color:#fff}
h1,h2{margin:0;line-height:1.08;letter-spacing:-.025em;font-weight:900}
.slide h1{font-size:clamp(2.8rem,5.6vw,4.8rem)}
.slide h2{font-size:clamp(2rem,3.8vw,3.4rem)}
.lead{margin:0;font-size:clamp(1.1rem,1.7vw,1.45rem);line-height:1.48;color:var(--text-muted);max-width:68ch}
.lead strong{color:var(--text)}
.cover-slide{align-items:flex-start;gap:26px}
.cover-logo{width:clamp(220px,28vw,350px);height:auto;display:block}
.cover-meta{display:flex;flex-wrap:wrap;gap:12px 28px;font-family:var(--font-mono);font-size:.96rem;color:var(--text-muted);padding-top:12px;border-top:1px solid var(--border);width:100%}
.cover-meta strong{color:var(--lime)}
.grid-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px}
.grid-3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
.grid-asymmetric{display:grid;grid-template-columns:1.15fr .85fr;gap:22px}
.card{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);padding:clamp(18px,2.1vw,26px);display:flex;flex-direction:column;gap:12px}
.card-lime{border-color:rgba(188,211,93,.45)}.card-teal{border-color:rgba(33,158,171,.5)}.card-amber{border-color:rgba(245,158,11,.5)}
.card-coral{border-color:rgba(239,68,68,.55);background:linear-gradient(180deg,rgba(239,68,68,.1),var(--surface) 45%)}
.card h3{margin:0;font-size:clamp(1.15rem,1.55vw,1.45rem);font-weight:800}
.card p{margin:0;font-size:clamp(.98rem,1.2vw,1.14rem);line-height:1.5;color:var(--text-muted)}
.bullets{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:12px}
.bullets li{position:relative;padding-left:22px;font-size:clamp(.98rem,1.3vw,1.22rem);line-height:1.45;color:var(--text-muted)}
.bullets li::before{content:"▸";position:absolute;left:0;color:var(--lime);font-weight:900}
.bullets-coral li::before{color:var(--coral)}
.bullets li strong{color:var(--text)}
.stats-row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
.stat-box{background:var(--bg-deep);border:1px solid var(--border);border-top:3px solid var(--lime);border-radius:12px;padding:18px 20px}
.stat-box.teal{border-top-color:var(--teal)}.stat-box.coral{border-top-color:var(--coral)}
.stat-value{font-family:var(--font-mono);font-size:clamp(1.9rem,3.2vw,2.8rem);font-weight:800;margin-bottom:6px}
.stat-label{font-size:.94rem;line-height:1.36;color:var(--text-muted)}
pre{margin:0;padding:16px 18px;background:var(--bg-deep);border:1px solid var(--border);border-radius:10px;font-family:var(--font-mono);font-size:.92rem;line-height:1.52;color:#e8e1ed;overflow-x:auto}
.callout{border-left:4px solid var(--teal);background:rgba(33,158,171,.1);padding:14px 18px;border-radius:0 10px 10px 0;font-size:1.08rem;line-height:1.45}
.sound-row{display:flex;flex-wrap:wrap;gap:10px;margin-top:auto}
.sound-btn{appearance:none;border:1px solid var(--lime);background:var(--bg-deep);color:var(--lime);font-family:var(--font-mono);font-size:.84rem;font-weight:700;padding:9px 14px;border-radius:8px;cursor:pointer}
.sources{display:flex;flex-wrap:wrap;gap:10px;margin-top:auto}
.source-link{font-family:var(--font-mono);font-size:.82rem;color:var(--teal);text-decoration:none;padding:4px 9px;border-radius:6px;border:1px solid rgba(33,158,171,.35);background:rgba(33,158,171,.08)}
.source-link:hover{color:var(--lime);border-color:var(--lime)}
dialog{color:var(--text);background:var(--bg-deep);border:1px solid var(--border-strong);border-radius:16px;padding:0;max-width:min(1040px,92vw);width:100%;max-height:84vh}
dialog[open]{display:flex;flex-direction:column}
dialog:modal{overscroll-behavior:contain}
dialog::backdrop{background:rgba(14,6,18,.78);overflow:hidden;overscroll-behavior:contain}
.dialog-header{display:flex;align-items:center;justify-content:space-between;padding:18px 24px;border-bottom:1px solid var(--border)}
.dialog-header h1{margin:0;font-size:1.1rem;color:var(--lime)}
.overview-grid{padding:20px 24px;overflow-y:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px}
.overview-item{text-align:left;background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:12px 14px;color:var(--text);cursor:pointer;display:flex;flex-direction:column;gap:6px}
.overview-item[aria-current="true"]{border-color:var(--lime)}
.overview-num{font-family:var(--font-mono);font-size:.75rem;color:var(--lime);font-weight:700}
body.presenter-mode .audience-shell{display:none}
.presenter-shell{display:none}
body.presenter-mode .presenter-shell{display:grid;grid-template-rows:auto 1fr auto;height:100%;background:var(--bg-deep)}
.p-topbar,.p-footer{display:flex;align-items:center;justify-content:space-between;padding:14px 24px;background:var(--surface);border-bottom:1px solid var(--border)}
.p-footer{border-top:1px solid var(--border);border-bottom:0;font-family:var(--font-mono);font-size:.84rem;color:var(--text-muted)}
.p-badge{font-family:var(--font-mono);font-size:.78rem;font-weight:700;padding:4px 10px;border-radius:6px;background:var(--lime);color:var(--bg-deep)}
.p-timer{font-family:var(--font-mono);font-size:1.6rem;font-weight:800;min-width:92px;text-align:right}
.p-btn{appearance:none;border:1px solid var(--border);background:var(--bg-deep);color:var(--text);font-family:var(--font-mono);font-size:.84rem;font-weight:700;padding:8px 14px;border-radius:8px;cursor:pointer}
.p-main{display:grid;grid-template-columns:1.45fr .85fr;gap:20px;padding:20px 24px;overflow:hidden}
.p-notes-panel,.p-next-box,.p-list{background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:20px;overflow-y:auto}
.p-notes-content{font-size:1.15rem;line-height:1.6}
.p-list{display:flex;flex-direction:column;gap:6px;flex:1}
.p-list-item{text-align:left;background:transparent;border:1px solid transparent;color:var(--text-muted);padding:8px 10px;border-radius:8px;cursor:pointer}
.p-list-item[aria-current="true"]{border-color:var(--lime);color:var(--lime)}
@media(max-width:900px){.grid-2,.grid-3,.grid-asymmetric,.stats-row,.p-main{grid-template-columns:1fr}.stage{overflow-y:auto;align-items:start}.slide{max-height:none}}
</style>
</head>
<body data-slide="1">
<div class="audience-shell">
  <div class="audience-brand" aria-hidden="true">${MEETJS_LOGO_SVG}<span class="brand-event">${escapeHtml(eventName)} ${escapeHtml(city)}</span></div>
  <div class="corner-controls">
    <button type="button" class="ghost-btn" id="open-presenter-btn">${lang === 'pl' ? 'Okno mówcy (P)' : 'Presenter View (P)'}</button>
    <button type="button" class="ghost-btn" id="fullscreen-btn">${lang === 'pl' ? 'Pełny ekran (F)' : 'Fullscreen (F)'}</button>
  </div>
  <main class="stage" id="stage">${slides.join('\n')}</main>
  <div class="audience-counter" id="slide-counter">1 / ${totalSlides}</div>
  <div class="audience-progress"><div class="progress-fill" id="progress-fill"></div></div>
  <dialog id="overview-dialog" closedby="any" aria-labelledby="overview-title">
    <div class="dialog-header"><h1 id="overview-title">${lang === 'pl' ? `Przegląd slajdów (${totalSlides})` : `Slide Overview (${totalSlides})`}</h1><form method="dialog"><button type="submit" class="ghost-btn" autofocus>${lang === 'pl' ? 'Zamknij (Esc)' : 'Close (Esc)'}</button></form></div>
    <div class="overview-grid" id="overview-grid"></div>
  </dialog>
</div>
<div class="presenter-shell">
  <header class="p-topbar"><div style="display:flex;align-items:center;gap:12px"><span class="p-badge">${lang === 'pl' ? 'Widok mówcy' : 'Presenter View'}</span><strong id="p-counter">1 / ${totalSlides}</strong></div><div style="display:flex;align-items:center;gap:10px"><div class="p-timer" id="p-timer">${String(estimatedMinutes).padStart(2, '0')}:00</div><button type="button" class="p-btn" id="p-timer-toggle">Start (T)</button><button type="button" class="p-btn" id="p-timer-reset">Reset</button></div></header>
  <div class="p-main">
    <section class="p-notes-panel"><h1 style="margin:0 0 8px;color:var(--lime)" id="p-slide-title"></h1><div style="font-family:var(--font-mono);color:var(--teal);margin-bottom:14px" id="p-slide-pace"></div><div class="p-notes-content" id="p-notes-content"></div></section>
    <aside style="display:flex;flex-direction:column;gap:14px;overflow:hidden"><div class="p-next-box"><div style="font-family:var(--font-mono);font-size:.78rem;color:var(--teal);text-transform:uppercase">${lang === 'pl' ? 'Następny slajd' : 'Up next'}</div><div style="font-weight:800;margin-top:6px" id="p-next-title">—</div></div><div class="p-list" id="p-list"></div></aside>
  </div>
  <footer class="p-footer"><span>← / → / Space</span><div style="display:flex;gap:10px"><button type="button" class="p-btn" id="p-prev">←</button><button type="button" class="p-btn" id="p-next">→</button></div></footer>
</div>
<script>
(()=>{const isP=new URLSearchParams(location.search).has('presenter');const slides=Array.from(document.querySelectorAll('.slide'));const cEl=document.getElementById('slide-counter');const pEl=document.getElementById('progress-fill');const ov=document.getElementById('overview-dialog');const ovG=document.getElementById('overview-grid');let idx=0,pop=null;const ch=typeof BroadcastChannel!=='undefined'?new BroadcastChannel('meetjs-offline-deck'):null;const KEY='meetjs-offline-slide';if(isP)document.body.classList.add('presenter-mode');
const hashIdx=()=>{const n=parseInt(location.hash.replace('#',''),10);return !Number.isNaN(n)&&n>=1&&n<=slides.length?n-1:0};
const bcast=i=>{const m={type:'slide',index:i};try{ch?.postMessage(m)}catch{}try{localStorage.setItem(KEY,String(i))}catch{}try{if(isP&&window.opener&&!window.opener.closed)window.opener.postMessage(m,'*');else if(!isP&&pop&&!pop.closed)pop.postMessage(m,'*')}catch{}};
const syncP=i=>{if(!isP)return;const s=slides[i],nx=slides[i+1];document.getElementById('p-counter').textContent=(i+1)+' / '+slides.length;document.getElementById('p-slide-title').textContent=s.dataset.title||'';document.getElementById('p-slide-pace').textContent='~'+(s.dataset.pace||'1:00');document.getElementById('p-notes-content').innerHTML=s.dataset.notes||'';document.getElementById('p-next-title').textContent=nx?nx.dataset.title:'🍻';document.querySelectorAll('.p-list-item').forEach((b,k)=>b.setAttribute('aria-current',k===i?'true':'false'))};
const render=n=>{slides[idx].classList.remove('active');idx=n;slides[idx].classList.add('active');document.body.dataset.slide=String(idx+1);cEl.textContent=(idx+1)+' / '+slides.length;pEl.style.width=((idx+1)/slides.length*100)+'%';ovG.querySelectorAll('.overview-item').forEach((b,k)=>b.setAttribute('aria-current',k===idx?'true':'false'));syncP(idx);history.replaceState(null,'',location.search+'#'+(idx+1))};
const goTo=(t,remote=false)=>{const c=Math.max(0,Math.min(slides.length-1,t));if(c===idx)return;const dir=c>idx?'forward':'backward';if(isP||!document.startViewTransition)render(c);else{try{document.startViewTransition({update:()=>render(c),types:[dir]})}catch{document.startViewTransition(()=>render(c))}}if(!remote)bcast(c)};
if(ch)ch.onmessage=e=>{if(e.data?.type==='slide')goTo(e.data.index,true)};
addEventListener('message',e=>{if(e.data?.type==='slide')goTo(e.data.index,true)});
addEventListener('storage',e=>{if(e.key===KEY&&e.newValue!==null){const n=parseInt(e.newValue,10);if(!Number.isNaN(n))goTo(n,true)}});
const pList=document.getElementById('p-list');
slides.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.className='overview-item';b.innerHTML='<span class="overview-num">'+String(i+1).padStart(2,'0')+'</span><span>'+(s.dataset.title||'')+'</span>';b.onclick=()=>{ov.close();goTo(i)};ovG.appendChild(b);const pb=document.createElement('button');pb.type='button';pb.className='p-list-item';pb.textContent=String(i+1).padStart(2,'0')+'. '+(s.dataset.title||'');pb.onclick=()=>goTo(i);pList.appendChild(pb)});
document.getElementById('open-presenter-btn').onclick=()=>{if(!isP){pop=window.open(location.href.split('?')[0].split('#')[0]+'?presenter#'+(idx+1),'meetjs-p','width=1080,height=720');pop?.focus()}};
document.getElementById('fullscreen-btn').onclick=()=>{if(!document.fullscreenElement)document.documentElement.requestFullscreen?.().catch(()=>{});else document.exitFullscreen?.().catch(()=>{})};
if(!('closedBy' in HTMLDialogElement.prototype)){const out=(e,d)=>{const r=d.getBoundingClientRect();return e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom};let po=false;ov.addEventListener('pointerdown',e=>{po=out(e,ov)});ov.addEventListener('pointerup',e=>{if(po&&out(e,ov))ov.close()})}
let rem=${estimatedMinutes * 60},ti=null;const tEl=document.getElementById('p-timer'),tBtn=document.getElementById('p-timer-toggle');
const upT=()=>{const neg=rem<0,a=Math.abs(rem);tEl.textContent=(neg?'-':'')+String(Math.floor(a/60)).padStart(2,'0')+':'+String(a%60).padStart(2,'0')};
const togT=()=>{if(ti){clearInterval(ti);ti=null;tBtn.textContent='Start (T)'}else{tBtn.textContent='Pause (T)';ti=setInterval(()=>{rem--;upT()},1000)}};
tBtn.onclick=togT;document.getElementById('p-timer-reset').onclick=()=>{clearInterval(ti);ti=null;rem=${estimatedMinutes * 60};tBtn.textContent='Start (T)';upT()};
document.getElementById('p-prev').onclick=()=>goTo(idx-1);document.getElementById('p-next').onclick=()=>goTo(idx+1);
let actx=null;document.querySelectorAll('.sound-btn').forEach(b=>b.onclick=()=>{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;if(!actx)actx=new C();const now=actx.currentTime,o=actx.createOscillator(),g=actx.createGain();o.connect(g);g.connect(actx.destination);const k=b.dataset.sound;o.type=k==='mech'?'triangle':k==='pop'?'sine':'square';o.frequency.setValueAtTime(k==='mech'?320:k==='pop'?220:520,now);o.frequency.exponentialRampToValueAtTime(k==='mech'?75:k==='pop'?640:780,now+.05);g.gain.setValueAtTime(.25,now);g.gain.exponentialRampToValueAtTime(.001,now+.07);o.start(now);o.stop(now+.08)});
document.addEventListener('keydown',e=>{if(ov.open||e.metaKey||e.ctrlKey||e.altKey)return;if(e.key==='ArrowRight'||e.key==='PageDown'||(e.key===' '&&document.activeElement?.tagName!=='BUTTON'&&document.activeElement?.tagName!=='A')){e.preventDefault();goTo(idx+1)}else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();goTo(idx-1)}else if(e.key==='p'||e.key==='P'){e.preventDefault();document.getElementById('open-presenter-btn').click()}else if((e.key==='o'||e.key==='O')&&!isP){e.preventDefault();ov.showModal()}else if((e.key==='f'||e.key==='F')&&!isP){e.preventDefault();document.getElementById('fullscreen-btn').click()}else if((e.key==='t'||e.key==='T')&&isP){e.preventDefault();togT()}});
render(hashIdx())})();
</script>
</body>
</html>`;
}
