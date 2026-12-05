import type { NewsIssue } from '../schema';

export const newsIssue20261201: NewsIssue = {
  slug: '2026-12-01',
  publishedAt: '2026-12-01',
  defaultEvent: 'pub.meet.js',
  defaultCity: 'Warszawa',
  festiveLogo: true,
  title: {
    en: 'Frontend News Blitz',
    pl: 'Frontend News Blitz',
  },
  subtitle: {
    en: 'Browsers, Rust tooling, frameworks, security wake-up calls, and AI in the JS world.',
    pl: 'Przeglądarki, Rustowy tooling, frameworki, security i AI ze świata JS.',
  },
  description: {
    en: 'A rapid-fire 15-minute frontend news roundup prepared for pub.meet.js — featuring Ladybird Alpha, CSS random(), HTML-in-Canvas, ECMA-426 DevTools scopes, VoidZero tsrs, Solid 2.0, Svelte at 10, Optimizely CDN security lessons, WebMCP API, and fun browser demos.',
    pl: 'Dynamiczny, 15-minutowy przegląd nowości ze świata frontendu na pub.meet.js — m.in. Ladybird Alpha, CSS random(), HTML-in-Canvas, DevTools ECMA-426, VoidZero tsrs, Solid 2.0, 10 lat Svelte, atak na CDN Optimizely, WebMCP API i fajne dema na deser.',
  },
  topics: [
    {
      id: 'ladybird-alpha',
      category: { en: 'Browsers', pl: 'Przeglądarki' },
      accent: 'lime',
      title: {
        en: 'Ladybird enters Alpha',
        pl: 'Ladybird wchodzi w Alfę',
      },
      lead: {
        en: 'The first truly independent browser engine built from scratch in years — not another Chromium fork.',
        pl: 'Pierwszy od lat w pełni niezależny silnik przeglądarkowy pisany od zera — nie kolejny fork Chromium.',
      },
      paceSeconds: 60,
      speakerNotes: {
        en: [
          'Ladybird — the first truly independent browser written completely from scratch in decades (custom rendering engine, custom JS engine — zero Chromium, zero Gecko, zero WebKit) just entered Alpha.',
          'Ready-to-run builds are out for macOS and Linux with auto-updates, crash reporting, WebDriver, and Firefox DevTools protocol support.',
          'Great timing for the open web: Arc shuts down on Dec 22, and Mozilla warns that 3 years after the EU DMA, there are still zero non-WebKit browsers on iOS.',
        ],
        pl: [
          'Ladybird — pierwsza od dekad zupełnie nowa przeglądarka pisana od zera (własny silnik renderujący i JS — zero Chromium, Gecko ani WebKit) właśnie weszła w fazę Alpha.',
          'Gotowe paczki są już dostępne na macOS i Linuxa — z auto-aktualizacjami, crash reportingiem, WebDriverem i obsługą Firefox DevTools.',
          'Fajny moment dla otwartego webu: Arc kończy żywot 22 grudnia, a Mozilla alarmuje, że 3 lata po DMA na iOS nadal nie ma ani jednej przeglądarki spoza WebKita.',
        ],
      },
      cardsLayout: 'asymmetric',
      cards: [
        {
          title: {
            en: "What's in the Alpha release?",
            pl: 'Co już działa w wersji Alpha?',
          },
          accent: 'lime',
          bullets: [
            {
              en: 'Built from scratch in C++ and Rust (custom layout engine + custom JS engine).',
              pl: 'Napisana od zera w C++ i Ruście (własny layout engine + własny silnik JS).',
            },
            {
              en: 'Ready-to-run builds for macOS and Linux with automatic updates.',
              pl: 'Gotowe binarki na macOS i Linuxa z automatycznymi aktualizacjami.',
            },
            {
              en: 'Dev tooling: supports WebDriver and the Firefox DevTools protocol.',
              pl: 'Narzędzia dev: wsparcie dla WebDrivera i protokołu Firefox DevTools.',
            },
            {
              en: 'Open call to the community for real-world site testing and security audits.',
              pl: 'Twórcy zapraszają społeczność do testowania realnych stron i audytów bezpieczeństwa.',
            },
          ],
        },
        {
          title: {
            en: 'Browser landscape context',
            pl: 'Kontekst w przeglądarkach',
          },
          body: {
            en: 'After taking it for a spin, Simon Willison called it an “astonishingly ambitious project”. Meanwhile, Arc shuts down on Dec 22 and Mozilla warns there are still zero non-WebKit engines on iOS 3 years after DMA.',
            pl: 'Simon Willison po testach nazwał ją „zdumiewająco ambitnym projektem”. W tym samym czasie Arc znika 22 grudnia, a Mozilla alarmuje, że 3 lata po DMA na iOS dalej brak silników spoza WebKit.',
          },
          sources: [
            {
              label: 'ladybird.org/posts/alpha',
              url: 'https://ladybird.org/posts/alpha/',
            },
          ],
        },
      ],
    },
    {
      id: 'web-platform-random-canvas',
      category: { en: 'Web Platform', pl: 'Web Platform' },
      accent: 'teal',
      title: {
        en: 'CSS random() everywhere + HTML-in-Canvas',
        pl: 'CSS random() wszędzie + HTML-in-Canvas',
      },
      paceSeconds: 75,
      speakerNotes: {
        en: [
          'Firefox 161 just shipped native CSS random(), joining Chrome and Safari. Random rotations, offsets, or animation delays now work in pure CSS — plus Firefox 161 shipped Compression Dictionary Transport.',
          'On the Chrome side: Chrome 157 introduces HTML-in-Canvas — real, interactive DOM living inside 2D Canvas, WebGL, and WebGPU.',
          'Biggest win: working screen readers and native text selection inside canvas apps, huge for editors, maps, and 3D charts.',
        ],
        pl: [
          'Firefox 161 właśnie wysłał natywną funkcję CSS random(), dołączając do Chrome i Safari — losowe obroty, przesunięcia czy opóźnienia animacji działają w czystym CSS (plus Compression Dictionary Transport).',
          'Po stronie Chrome: Chrome 157 wprowadza HTML-in-Canvas, czyli prawdziwy, interaktywny DOM żyjący wewnątrz Canvas 2D, WebGL i WebGPU.',
          'Największy zysk: w końcu działają screen readery i normalne zaznaczanie tekstu w aplikacjach canvasowych — przełom dla edytorów, map i wykresów 3D.',
        ],
      },
      cardsLayout: '2-col',
      cards: [
        {
          title: {
            en: 'Firefox 161 completes CSS random()',
            pl: 'Firefox 161 domyka CSS random()',
          },
          accent: 'lime',
          body: {
            en: 'Native randomness in CSS now works across Chrome, Safari, and Firefox. Firefox 161 also shipped Compression Dictionary Transport.',
            pl: 'Natywna losowość w CSS działa teraz w Chrome, Safari i Firefoksie. Do tego Firefox 161 dorzucił Compression Dictionary Transport.',
          },
          code: `.sticker {\n  rotate: random(-4deg, 4deg);\n  animation-delay: random(0s, 1.5s);\n}`,
          sources: [
            {
              label: 'Understanding CSS random()',
              url: 'https://piccalil.li/blog/understanding-css-random/',
            },
          ],
        },
        {
          title: {
            en: 'HTML-in-Canvas in Chrome 157',
            pl: 'HTML-in-Canvas w Chrome 157',
          },
          accent: 'teal',
          body: {
            en: 'Interactive DOM elements rendered directly inside 2D, WebGL, and WebGPU.',
            pl: 'Interaktywne elementy DOM renderowane bezpośrednio w 2D, WebGL i WebGPU.',
          },
          bullets: [
            {
              en: 'Accessibility (a11y): real screen reader support for canvas UIs.',
              pl: 'Dostępność (a11y): działające czytniki ekranu dla UI w canvasie.',
            },
            {
              en: 'UX: native text selection and keyboard navigation without fragile hacks.',
              pl: 'UX: natywne zaznaczanie tekstu i obsługa klawiatury bez hakowania.',
            },
            {
              en: 'Huge win for graphic editors, maps, and 3D visualizations.',
              pl: 'Spory przełom dla edytorów graficznych, map i wykresów 3D.',
            },
          ],
          sources: [
            {
              label: 'browser-2027',
              url: 'https://github.com/luruke/browser-2027',
            },
          ],
        },
      ],
    },
    {
      id: 'devtools-ecma-426',
      category: { en: 'DevTools & Chrome 158', pl: 'DevTools & Chrome 158' },
      accent: 'lime',
      title: {
        en: 'No more debugging e, t, r in production',
        pl: 'Koniec z debugowaniem e, t, r na produkcji',
      },
      lead: {
        en: 'Chrome 157/158 DevTools restores original variable and function names in minified bundles via the ECMA-426 Scopes proposal.',
        pl: 'Chrome 157/158 DevTools odtwarza oryginalne nazwy zmiennych i funkcji w zminifikowanym kodzie (propozycja ECMA-426 Scopes).',
      },
      paceSeconds: 60,
      speakerNotes: {
        en: [
          'Ever debugged a production bundle and stared at e, t, r in DevTools? Chrome 157/158 DevTools now supports the ECMA-426 Source Map Scopes proposal — showing original variable and function names in Scope, stack traces, and Console evaluation.',
          'Also in Chrome 158: :playing and :paused pseudo-classes, the <install> element, JPEG XL decoder rewritten in Rust, and the Cross-Origin Storage API proposal so users do not re-download huge AI models or fonts on every site.',
        ],
        pl: [
          'Kto z Was kiedyś debugował błąd na produkcji i w DevToolsach widział tylko e, t, r? Chrome 157/158 DevTools obsługuje propozycję ECMA-426 Source Map Scopes — pokazuje oryginalne nazwy zmiennych i funkcji w Scope, stack trace i konsoli.',
          'W bonusie z Chrome 158: pseudoklasy :playing / :paused, element <install>, dekoder JPEG XL przepisany w Ruście oraz propozycja Cross-Origin Storage API do współdzielenia ciężkich modeli AI i fontów między stronami.',
        ],
      },
      cardsLayout: '2-col',
      cards: [
        {
          title: {
            en: 'Before (classic source maps)',
            pl: 'Przed (klasyczne source mapy)',
          },
          code: `// Scope & Console in production\nUncaught TypeError in tn(e, r)\nLocal:\n  e: { id: 42, items: Array(3) }\n  r: undefined`,
        },
        {
          title: {
            en: 'Now (ECMA-426 Source Map Scopes)',
            pl: 'Teraz (ECMA-426 Source Map Scopes)',
          },
          accent: 'lime',
          code: `// Original names in Scope, Stack Trace & Console\nUncaught TypeError in applyPromo(cart, coupon)\nLocal:\n  cart: { id: 42, items: Array(3) }\n  coupon: undefined`,
        },
      ],
      callout: {
        en: 'Also shipping in Chrome: :playing / :paused, the <install> element, JPEG XL in Rust, and the Cross-Origin Storage API proposal (share large AI models & WASM across origins).',
        pl: 'Też w Chrome: :playing / :paused, element <install>, JPEG XL w Ruście oraz propozycja Cross-Origin Storage API (współdzielenie ciężkich modeli AI i WASM między stronami).',
      },
    },
    {
      id: 'voidzero-tsrs',
      category: { en: 'Tooling & Rust', pl: 'Tooling & Rust' },
      accent: 'lime',
      title: {
        en: 'VoidZero: tsrs in Oxlint & Vite+',
        pl: 'VoidZero: tsrs w Oxlint i Vite+',
      },
      lead: {
        en: 'A Rust port of TypeScript now powers type-aware linting and type-checking in a single pass — zero config changes needed.',
        pl: 'Rustowy port TypeScripta zasila teraz type-aware linting i type-checking w jednym przebiegu — bez zmiany konfiguracji.',
      },
      paceSeconds: 75,
      speakerNotes: {
        en: [
          'VoidZero integrated tsrs — their Rust port of TypeScript — to power type-aware linting in Oxlint and Vite+.',
          'Linting and type-checking together in one pass is up to 122x faster than typescript-eslint + tsc separately, with 82% less RAM. Oxlint just passed 50M weekly downloads.',
          'Bonus wins: Oxfmt formats .vue and Angular templates natively (12–31x faster), Rolldown 1.3.4 returns idle memory to the OS (1.4 GB down to 216 MB), and Vitest 5.1 adds --changed and --since-last-run. Real-world impact: Mintlify cut first-party JS by 52.6% after moving to Vite, and X dropped slow-network profile load from 22s to 2.7s.',
        ],
        pl: [
          'Ekipa VoidZero wrzuciła tsrs — swój Rustowy port TypeScripta — jako silnik type-aware lintingu w Oxlint i Vite+.',
          'Linting + type-checking w jednym przebiegu są nawet 122× szybsze niż osobne typescript-eslint + tsc, przy 82% mniejszym zużyciu RAM-u. Oxlint przebił 50 mln pobrań tygodniowo.',
          'Do kompletu: Oxfmt natywnie formatuje .vue i szablony Angulara (12–31× szybciej), Rolldown 1.3.4 oddaje RAM systemowi (1,4 GB → 216 MB w idle), a Vitest 5.1 dostał --changed i --since-last-run. Mintlify ścięło JS o 52,6%, a X przyspieszyło ładowanie profilu na wolnym łączu z 22 s do 2,7 s.',
        ],
      },
      stats: [
        {
          value: '122×',
          accent: 'lime',
          label: {
            en: 'faster lint + type-check (Oxlint + tsrs vs typescript-eslint + tsc)',
            pl: 'szybszy lint + type-check (Oxlint + tsrs vs typescript-eslint + tsc)',
          },
        },
        {
          value: '-82% RAM',
          accent: 'teal',
          label: {
            en: 'lower memory usage (Rolldown idle: 1.4 GB → 216 MB)',
            pl: 'mniejsze zużycie pamięci (Rolldown idle: 1,4 GB → 216 MB)',
          },
        },
        {
          value: '-52.6% JS',
          accent: 'lime',
          label: {
            en: 'less first-party JS at Mintlify on Vite (X: 22s → 2.7s)',
            pl: 'mniej first-party JS w Mintlify na Vite (X: 22 s → 2,7 s)',
          },
        },
      ],
      bullets: [
        {
          en: 'Oxfmt now formats .vue files and Angular templates natively (12–31× faster than Prettier).',
          pl: 'Oxfmt natywnie formatuje .vue i szablony Angulara (12–31× szybciej niż delegacja do Prettiera).',
        },
        {
          en: 'Vitest 5.1 adds --changed and --since-last-run flags (great for local dev and coding agents).',
          pl: 'Vitest 5.1: nowe flagi --changed i --since-last-run (idealne pod lokalny dev i agentów).',
        },
        {
          en: 'Oxlint crossed 50M weekly downloads — already used by Cursor, Cloudflare, and OpenAI.',
          pl: 'Oxlint przekroczył 50 mln pobrań tygodniowo; używają już m.in. Cursor, Cloudflare i OpenAI.',
        },
      ],
    },
    {
      id: 'solid-2',
      category: { en: 'Frameworks', pl: 'Frameworki' },
      accent: 'lime',
      title: {
        en: 'Solid 2.0 is stable… and retires SolidStart',
        pl: 'Solid 2.0 jest stabilny… i kasuje SolidStart',
      },
      lead: {
        en: 'Five years after 1.0, Solid simplifies its stack and makes a bold claim: not every framework needs a separate metaframework.',
        pl: 'Pięć lat po wersji 1.0 Solid upraszcza architekturę i stawia mocną tezę: nie każdy framework potrzebuje osobnego metaframeworka.',
      },
      paceSeconds: 65,
      speakerNotes: {
        en: [
          'Five years after 1.0, Solid 2.0 is officially stable. Async is built right into the reactive signals graph — return a Promise from a computation and everything downstream handles it automatically.',
          'Biggest plot twist: Solid retired its own metaframework SolidStart! Server functions moved into core, and Solid’s Vite plugin handles dev, SSR, and builds. Ryan Carniato even titled his ViteConf talk “The Metaframework is Dead.”',
          'Also new: agent-first diagnostics in dev builds, plus two bold bets on the horizon — ReactiveScript and Reactive Server Components streaming HTML diffs instead of JSON.',
        ],
        pl: [
          'Po 5 latach od jedynki mamy stabilnego Solida 2.0. Asynchroniczność jest wbudowana prosto w graf sygnałów — zwracasz Promise z obliczenia i wszystko poniżej samo sobie z tym radzi.',
          'Największy plot twist: Solid wysłał na emeryturę własny metaframework SolidStart! Server functions weszły do core, a dev/SSR/build ogarnia sam plugin Vite („The Metaframework is Dead”).',
          'Do tego diagnostyka w devie pisana pod agentów AI i dwa śmiałe eksperymenty: ReactiveScript oraz Reactive Server Components wysyłające diffy HTML zamiast JSON-a.',
        ],
      },
      cardsLayout: '2-col',
      cards: [
        {
          title: {
            en: "What's new in Solid 2.0?",
            pl: 'Co nowego w Solid 2.0?',
          },
          accent: 'lime',
          bullets: [
            {
              en: 'Async in the signals graph: return a Promise from a computation and everything downstream handles it.',
              pl: 'Async w grafie sygnałów: zwracasz Promise w obliczeniu i wszystko poniżej radzi sobie samo.',
            },
            {
              en: 'Goodbye SolidStart: server functions moved into core; the Vite plugin handles dev, SSR, and builds.',
              pl: 'Koniec SolidStart: server functions weszły do core, resztę (dev, SSR, build) robi sam plugin Vite.',
            },
            {
              en: 'Agent-first diagnostics: dev errors report location, recommended fix, and skills for coding agents.',
              pl: 'Agent-first diagnostics: błędy w devie podają przyczynę, fix i wskazówki dla agenta.',
            },
          ],
        },
        {
          title: {
            en: "What's cooking next?",
            pl: 'Co gotują dalej?',
          },
          accent: 'teal',
          bullets: [
            {
              en: 'ReactiveScript: a new language compiling to Solid that turns runtime warnings into compiler errors.',
              pl: 'ReactiveScript: nowy język kompilowany do Solida, zamieniający ostrzeżenia runtime w błędy kompilacji.',
            },
            {
              en: 'Reactive Server Components: coming soon — sending HTML diffs instead of serialized JSON.',
              pl: 'Reactive Server Components: mają wysyłać diffy HTML zamiast serializowanego JSON-a.',
            },
          ],
          sources: [
            {
              label: 'Solid 2.0 blog',
              url: 'https://www.solidjs.com/blog/solid-2-0-the-long-hold',
            },
            {
              label: 'Solid 1 vs 2',
              url: 'https://component-party.dev/compare/solid1-vs-solid2/',
            },
          ],
        },
      ],
    },
    {
      id: 'svelte-10-react',
      category: { en: 'JS Ecosystem', pl: 'Ekosystem JS' },
      accent: 'teal',
      title: {
        en: 'Svelte turns 10 & a new era for React',
        pl: '10 lat Svelte & nowa era Reacta',
      },
      paceSeconds: 60,
      speakerNotes: {
        en: [
          'November 16 marked 10 years since Rich Harris’s first Svelte commit! For its birthday, Svelte 5.59 shipped experimental Custom Renderers — letting Svelte render outside the DOM to WebGL, terminals, or native desktop UIs (like gpuix-svelte on Zed’s GPUI engine).',
          'Meanwhile, Ricky Hanlon announced he is leaving Meta, noting that most of the React Core team has left Meta. He is staying on React — stewardship has moved to the independent React Foundation launched in 2026.',
        ],
        pl: [
          '16 listopada minęło dokładnie 10 lat od pierwszego commita Richa Harrisa! Na urodziny Svelte 5.59 dostało eksperymentalne Custom Renderers — komponenty mogą renderować poza DOM-em (WebGL, terminal, natywne apki desktopowe jak gpuix-svelte na silniku GPUI z edytora Zed).',
          'W świecie Reacta Ricky Hanlon ogłosił odejście z Mety, dodając, że większość React Core opuściła już Metę. Zostaje jednak przy rozwoju Reacta, który przeszedł pod niezależną React Foundation.',
        ],
      },
      cardsLayout: '2-col',
      cards: [
        {
          title: {
            en: '🎂 10 Years of Svelte + Custom Renderers',
            pl: '🎂 Svelte kończy 10 lat + Custom Renderers',
          },
          accent: 'amber',
          body: {
            en: 'Rich Harris made the very first commit on November 16, 2016.',
            pl: 'Pierwszy commit Richa Harrisa miał miejsce 16 listopada 2016.',
          },
          bullets: [
            {
              en: 'Svelte 5.59 ships experimental Custom Renderers — render beyond the DOM (WebGL, terminal, native UI).',
              pl: 'Svelte 5.59 wprowadza eksperymentalne Custom Renderers — renderowanie poza DOM-em (WebGL, terminal, native UI).',
            },
            {
              en: 'Early demo: gpuix-svelte renders native desktop apps on Zed editor’s GPUI engine.',
              pl: 'Powstało już gpuix-svelte — natywne apki desktopowe renderowane przez silnik GPUI z edytora Zed.',
            },
          ],
          sources: [
            {
              label: 'Ten Years of Svelte',
              url: 'https://svelte.dev/blog/ten-years-of-svelte',
            },
            {
              label: 'Custom Renderers',
              url: 'https://svelte.dev/docs/svelte/custom-renderers',
            },
          ],
        },
        {
          title: {
            en: '⚛️ Ricky Hanlon leaves Meta',
            pl: '⚛️ Ricky Hanlon odchodzi z Mety',
          },
          accent: 'teal',
          body: {
            en: 'Helped grow React from 4M to 250M weekly downloads.',
            pl: 'Pomógł urosnąć Reactowi z 4 mln do 250 mln pobrań tygodniowo.',
          },
          bullets: [
            {
              en: '“Most of the React Core team have left Meta.”',
              pl: '„Większość zespołu React Core opuściła już Metę.”',
            },
            {
              en: 'Not leaving React itself — stewardship moved under the independent React Foundation launched in 2026.',
              pl: 'Nie odchodzi z samego Reacta — rozwój przeniósł się pod powołaną w 2026 roku React Foundation.',
            },
            {
              en: 'Symbolic end of the “React = Meta’s framework” chapter.',
              pl: 'Symboliczne zamknięcie rozdziału „React = projekt Facebooka/Mety”.',
            },
          ],
          sources: [
            {
              label: 'React Foundation',
              url: 'https://react.dev/blog/2026/02/24/the-react-foundation',
            },
          ],
        },
      ],
    },
    {
      id: 'security-wakeup-call',
      category: { en: 'Security wake-up call', pl: 'Security wake-up call' },
      accent: 'coral',
      title: {
        en: 'Trusted CDN malware & patches to ship ASAP',
        pl: 'Zaufany CDN z malware & łatki na wczoraj',
      },
      paceSeconds: 75,
      speakerNotes: {
        en: [
          'On Nov 16, a trusted domain — cdn.optimizely.com — served malicious JS to 178 major organizations including BBC, CNN, IKEA, GitLab, Salesforce, and Zoom. Zero breaches of their own repos; attackers abused an Optimizely signup flaw to inject card skimmers and crypto wallet swappers.',
          'Lesson: allowlisting a famous CDN in your CSP doesn’t make every byte safe — audit 3rd-party scripts on login and payment pages.',
          'Two things to patch tomorrow: Vite published a critical dev-server RCE advisory (GHSA-p4f5-76q4-ffq7), and Next.js has had 51 advisories this year (70% old bugs found using AI) while React2STEAL actively hits unpatched servers.',
        ],
        pl: [
          '16 listopada zaufana domena cdn.optimizely.com zaserwowała złośliwy JS 178 dużym firmom — m.in. BBC, CNN, IKEA, GitLab, Salesforce i Zoom. Zero włamań do repozytoriów ofiar; atakujący wykorzystał błąd w rejestracji Optimizely, a payload kradł karty z formularzy i podmieniał portfele krypto.',
          'Morał: samo dodanie znanego CDN-a do CSP nie daje gwarancji bezpieczeństwa — audytujcie skrypty 3rd-party na stronach logowania i płatności.',
          'Dwie rzeczy do sprawdzenia jutro w pracy: pilna łatka RCE w dev serwerze Vite (GHSA-p4f5-76q4-ffq7) oraz 51 luk Next.js w tym roku (70% starych błędów wykopanych przez AI) przy aktywnej kampanii React2STEAL.',
        ],
      },
      cardsLayout: 'asymmetric',
      cards: [
        {
          title: {
            en: 'cdn.optimizely.com attack (Nov 16)',
            pl: 'Atak na cdn.optimizely.com (16 listopada)',
          },
          accent: 'coral',
          bullets: [
            {
              en: '188 infected snippets across 178 organizations — BBC, CNN, IKEA, GitLab, Salesforce, Zoom.',
              pl: '188 zainfekowanych snippetów w 178 organizacjach — BBC, CNN, IKEA, GitLab, Salesforce, Zoom.',
            },
            {
              en: 'Zero compromise of victim repos: attacker abused an Optimizely signup flaw via the legitimate CDN.',
              pl: 'Zero włamań do repozytoriów ofiar: atakujący wykorzystał błąd w signupie Optimizely przez legalny CDN.',
            },
            {
              en: 'Payload skimmed payment cards from forms and swapped crypto wallet addresses.',
              pl: 'Payload skimmował karty płatnicze z formularzy i podmieniał adresy portfeli krypto.',
            },
            {
              en: 'Takeaway: allowlisting a CDN in CSP isn’t enough — audit 3rd-party scripts on sensitive pages.',
              pl: 'Lekcja: samo zaufanie domenie w CSP nie chroni — audytuj 3rd-party skrypty na wrażliwych stronach.',
            },
          ],
        },
        {
          title: {
            en: 'What to patch tomorrow?',
            pl: 'Co załatać jutro w pracy?',
          },
          bullets: [
            {
              en: 'Vite dev server RCE (GHSA-p4f5-76q4-ffq7) — upgrade to Vite 8.4 / 8.3.7+ / 7.3.8+ / 6.4.6+ or Vite+ 1.5.1+.',
              pl: 'Vite dev server RCE (GHSA-p4f5-76q4-ffq7) — zaktualizuj do Vite 8.4 / 8.3.7+ / 7.3.8+ / 6.4.6+ lub Vite+ 1.5.1+.',
            },
            {
              en: 'Next.js: 51 advisories in 2026 — 70% are old bugs uncovered by AI. React2STEAL actively hits unpatched servers.',
              pl: 'Next.js: 51 luk w 2026 — aż 70% to stare bugi wykopane przez AI. Kampania React2STEAL poluje na niezałatane serwery.',
            },
            {
              en: 'Bonus: Zach Leatherman notes npm audit misses 100+ vendored packages inside Next.js.',
              pl: 'Bonus: Zach Leatherman przypomina, że npm audit nie widzi ponad 100 paczek vendorowanych w Next.js.',
            },
          ],
        },
      ],
    },
    {
      id: 'webmcp-api',
      category: {
        en: 'Looking to 2027 · Chrome',
        pl: 'Przyszłość 2027 · Chrome',
      },
      accent: 'lime',
      title: {
        en: 'WebMCP API: Your site exposes tools to AI agents',
        pl: 'WebMCP API: Twoja strona wystawia narzędzia dla agentów',
      },
      lead: {
        en: 'Instead of blind DOM clicking — native document.modelContext with the new waitForToolsUntil() for SPAs.',
        pl: 'Zamiast ślepego klikania w DOM — natywne document.modelContext z nowym waitForToolsUntil() dla SPA.',
      },
      paceSeconds: 60,
      speakerNotes: {
        en: [
          'Instead of forcing browser AI agents to blindly click DOM nodes, browsers are getting a native WebMCP API (document.modelContext) so websites can expose structured tools directly.',
          'New this week: Chrome added waitForToolsUntil(promise) — huge for SPAs. On route change, you unregister old tools via AbortController, register new ones, and tell the browser to hold off until the Promise settles.',
          'Fun fact: meetjs.pl already registers WebMCP tools! Chrome is targeting early 2027 to ship WebMCP broadly.',
        ],
        pl: [
          'Zamiast zmuszać agenty AI w przeglądarce do ślepego klikania w DOM, przeglądarki dostają natywne WebMCP API (document.modelContext) — Twoja strona sama wystawia listę narzędzi.',
          'Nowość z tego tygodnia: Chrome dodał waitForToolsUntil(promise) pod SPA. Przy zmianie trasy wyrejestrowujesz stare narzędzia przez AbortController, rejestrujesz nowe i mówisz przeglądarce, żeby poczekała aż Promise się rozwiąże.',
          'Ciekawostka: meetjs.pl już używa WebMCP! Google celuje z premierą API na początek 2027 roku.',
        ],
      },
      code: `function onRouteChange(route) {\n  controller?.abort(); // unregister previous route's tools\n  controller = new AbortController();\n\n  const toolsReady = Promise.all(\n    route.tools.map((tool) =>\n      document.modelContext.registerTool(tool, { signal: controller.signal })\n    )\n  );\n\n  // Agent waits (up to 10s) until the SPA finishes registering tools\n  document.modelContext.waitForToolsUntil?.(toolsReady);\n}`,
      callout: {
        en: 'Status: Chrome Built-in AI Early Preview (Chrome 160 Canary) — targeted ship date: early 2027.',
        pl: 'Status: Chrome Built-in AI Early Preview (Chrome 160 Canary) — docelowy shipping: początek 2027.',
      },
    },
    {
      id: 'ai-frontend',
      category: { en: 'AI × Frontend', pl: 'AI × Frontend' },
      accent: 'amber',
      title: {
        en: 'Agents miss 50% of best practices & the web looks the same',
        pl: 'Agenci mylą się w 50%, a sieć traci charakter',
      },
      paceSeconds: 75,
      speakerNotes: {
        en: [
          'The Chrome team benchmarked frontier coding agents on modern web best practices. Unguided, they only pass ~50% of checks (failing on accessibility, performance, and security). Add up-to-date guidance (Modern Web Guidance) and it jumps to ~90%.',
          'Plot twist from Evil Martians: across 3 public benchmarks, coding agents solved JS tasks at least as well as TypeScript tasks.',
          'On the design side, Ahmad Shadeed wrote “The web is losing its personality” — one-shot AI pages all look identical with emoji eyebrow pills, purple gradient headlines, and blurry blobs. Taste and craft matter again!',
        ],
        pl: [
          'Zespół Chrome przetestował topowe agenty kodujące na checkliście nowoczesnego webu. Bez wytycznych przechodzą tylko ~50% testów (wykładają się na dostępności, wydajności i bezpieczeństwie). Z Modern Web Guidance wynik skacze do ~90%.',
          'Ciekawostka od Evil Martians: na 3 publicznych benchmarkach agenci radzili sobie z zadaniami w JS co najmniej tak samo dobrze jak w TS.',
          'Od strony designu Ahmad Shadeed napisał „The web is losing its personality” — one-shot AI design sprawia, że wszystkie strony wyglądają identycznie (emoji pills, gradientowe nagłówki, bloby). Wraca wartość gustu i rzemiosła!',
        ],
      },
      cardsLayout: '2-col',
      cards: [
        {
          title: {
            en: 'Chrome Team: Top 10 things AI gets wrong',
            pl: 'Chrome Team: Top 10 błędów AI',
          },
          accent: 'amber',
          stats: [
            {
              value: '~50%',
              accent: 'coral',
              label: {
                en: 'unguided (a11y, perf, security)',
                pl: 'bez wytycznych (a11y, perf, security)',
              },
            },
            {
              value: '~90%',
              accent: 'lime',
              label: {
                en: 'with Modern Web Guidance',
                pl: 'z Modern Web Guidance',
              },
            },
          ],
          body: {
            en: 'Plot twist from Evil Martians: across 3 public benchmarks, coding agents solved JS tasks at least as well as TypeScript tasks.',
            pl: 'Ciekawostka od Evil Martians: na 3 publicznych benchmarkach agenci radzili sobie z zadaniami w JS co najmniej tak samo dobrze jak w TS.',
          },
        },
        {
          title: {
            en: 'Ahmad Shadeed: “The web is losing its personality”',
            pl: 'Ahmad Shadeed: „The web is losing its personality”',
          },
          accent: 'lime',
          bullets: [
            {
              en: 'Telltale signs of one-shot AI design: emoji eyebrow pills, gradient headlines, blurry blobs, clipped shadows.',
              pl: 'Symptomy one-shot AI designu: emoji eyebrow pills, gradientowe nagłówki, rozmyte bloby, ucięte cienie.',
            },
            {
              en: 'Every landing page is starting to look like the exact same template.',
              pl: 'Wszystkie landingi zaczynają wyglądać jak jeden szablon.',
            },
            {
              en: 'Andy Bell adds: developers are more than “code slingers” — taste and craft matter again.',
              pl: 'Andy Bell dopowiada: developerzy to nie tylko „code slingerzy” — wraca wartość gustu i rzemiosła.',
            },
          ],
          sources: [
            {
              label: 'Chrome Top 10',
              url: 'https://developer.chrome.com/blog/top-10-things-ai-gets-wrong-in-web-dev',
            },
            {
              label: 'iShadeed',
              url: 'https://ishadeed.com/article/web-personality/',
            },
          ],
        },
      ],
    },
    {
      id: 'dessert-gems',
      category: { en: 'For dessert', pl: 'Na deser' },
      accent: 'lime',
      title: {
        en: '3 fun things to click over a beer',
        pl: '3 rzeczy do poklikania przy piwie',
      },
      paceSeconds: 90,
      speakerNotes: {
        en: [
          'Wrapping up with 3 fun gems: first, Button Sounds by Josh Comeau — 50+ studio-recorded tactile clicks and toggles plus a useButtonSounds hook. Click the live demo buttons right on the slide so the room can hear them!',
          'Second: React Anatomy — a DevTools extension that explodes any live React page into 3D layers with live props (try the online demo without installing), paired with Generative Loaders.',
          'Third: unkernel (trynix.dev) — full Linux compiled to WebAssembly booting GUI apps and Firefox (2–32x faster than qemu-wasm), plus Kirupa’s 404 Arcade with 16 playable retro games.',
        ],
        pl: [
          'Na rozluźnienie 3 lekkie projekty: po pierwsze Button Sounds od Josha Comeau — 50+ profesjonalnie nagranych klików i przełączników + hook useButtonSounds. Kliknij przyciski testowe na slajdzie, żeby było słychać na sali!',
          'Po drugie: React Anatomy — rozszerzenie DevTools rozkładające działającą stronę Reactową na warstwy 3D z podglądem propsów na żywo + katalog Generative Loaders.',
          'Po trzecie: unkernel (trynix.dev) — cały Linux w WebAssembly odpalający GUI i Firefoksa (2–32× szybciej niż qemu-wasm) + Kirupa’s 404 Arcade (16 grywalnych gier retro na stronie 404).',
        ],
      },
      cardsLayout: '3-col',
      cards: [
        {
          title: { en: '🔊 Button Sounds', pl: '🔊 Button Sounds' },
          accent: 'lime',
          body: {
            en: 'Josh W. Comeau recorded 50+ tactile clicks & toggles (think mechanical keyboard thunks) as an npm package with a useButtonSounds hook.',
            pl: 'Josh W. Comeau nagrał 50+ dotykowych dźwięków klików i przełączników (jak dobra klawiatura mechaniczna) + paczka npm i hook useButtonSounds.',
          },
          soundDemo: true,
          sources: [
            {
              label: 'buttons.joshwcomeau.com',
              url: 'https://buttons.joshwcomeau.com/',
            },
          ],
        },
        {
          title: { en: '🧊 React Anatomy', pl: '🧊 React Anatomy' },
          accent: 'teal',
          body: {
            en: 'A DevTools extension that explodes any running React page into 3D layers showing components and live props on click. Pair it with Generative Loaders (~50 accessible “thinking” states for LLM UIs).',
            pl: 'Rozszerzenie DevTools, które rozkłada działającą stronę Reacta na warstwy 3D z podglądem komponentów i live propsów. Do pary: Generative Loaders (~50 stanów „myślenia” dla UI z LLM-ami).',
          },
          sources: [
            {
              label: 'react-anatomy.com',
              url: 'https://react-anatomy.com/#demo',
            },
            {
              label: 'generativeloaders.com',
              url: 'https://generativeloaders.com/',
            },
          ],
        },
        {
          title: {
            en: '🤯 Linux in WASM & 404 Arcade',
            pl: '🤯 Linux w WASM & 404 Arcade',
          },
          accent: 'amber',
          body: {
            en: 'unkernel (trynix.dev): Linux compiled to WebAssembly booting GUI apps & Firefox (2–32× faster than qemu-wasm). Plus Kirupa’s 404 Arcade: 16 playable retro classics hidden on a 404 page.',
            pl: 'unkernel (trynix.dev): Linux skompilowany do WebAssembly odpalający GUI i Firefoksa (2–32× szybciej niż qemu-wasm). Plus Kirupa’s 404 Arcade: 16 grywalnych klasyków retro na stronie 404.',
          },
          sources: [
            { label: 'trynix.dev', url: 'https://trynix.dev/' },
            {
              label: 'kirupa.com/arcade',
              url: 'https://www.kirupa.com/arcade/',
            },
          ],
        },
      ],
    },
  ],
  newsletterGroups: [
    {
      title: { en: 'The Weekly Essentials', pl: 'Cotygodniowy klasyk' },
      accent: 'lime',
      items: [
        {
          name: 'JavaScript Weekly',
          description: {
            en: 'releases, TC39 & deep dives',
            pl: 'wydania, TC39 i dobre artykuły',
          },
          url: 'https://javascriptweekly.com/',
          shortUrl: 'javascriptweekly.com',
        },
        {
          name: 'Frontend Focus',
          description: {
            en: 'browsers, HTML, CSS & web platform',
            pl: 'przeglądarki, HTML, CSS i web platform',
          },
          url: 'https://frontendfoc.us/',
          shortUrl: 'frontendfoc.us',
        },
        {
          name: 'React Status',
          description: {
            en: 'React, Next.js, TanStack & ecosystem',
            pl: 'React, Next.js, TanStack i ekosystem',
          },
          url: 'https://react.statuscode.com/',
          shortUrl: 'react.statuscode.com',
        },
        {
          name: 'Bytes',
          description: {
            en: 'funniest JS news & hot takes twice a week',
            pl: 'najzabawniejszy przegląd JS i hot takes 2× w tygodniu',
          },
          url: 'https://bytes.dev/',
          shortUrl: 'bytes.dev',
        },
      ],
    },
    {
      title: {
        en: 'Platform, Tooling & Local Picks',
        pl: 'Platforma, tooling i lokalne perełki',
      },
      accent: 'teal',
      items: [
        {
          name: 'Tales from the Void',
          description: {
            en: 'Vite, Vite+, Rolldown, Oxc & tsrs',
            pl: 'Vite, Vite+, Rolldown, Oxc i tsrs',
          },
          url: 'https://voidzero.dev/',
          shortUrl: 'voidzero.dev',
        },
        {
          name: 'web.dev Newsletter',
          description: {
            en: 'straight from the Chrome & Web Platform team',
            pl: 'prosto od zespołu Chrome i Web Platform',
          },
          url: 'https://web.dev/',
          shortUrl: 'web.dev',
        },
        {
          name: 'JS Pulse & vlt',
          description: {
            en: 'JS security incidents, npm supply chain & market data',
            pl: 'incydenty security, npm supply chain i rynek',
          },
          url: 'https://jsgurujobs.com/',
          shortUrl: 'jsgurujobs.com',
        },
        {
          name: 'Przeprogramowani',
          description: {
            en: 'top Polish dev & AI weekly',
            pl: 'mocny polski newsletter dev & AI',
          },
          url: 'https://przeprogramowani.substack.com/',
          shortUrl: 'przeprogramowani',
        },
      ],
    },
  ],
  discussionQuestions: [
    {
      title: { en: '1. Metaframeworks', pl: '1. Metaframeworki' },
      accent: 'lime',
      question: {
        en: 'Is Solid right to retire SolidStart — will a Vite plugin be enough for everyone in 2 years?',
        pl: 'Czy Solid ma rację kasując SolidStart i czy za 2 lata wszystkim wystarczy sam plugin Vite?',
      },
    },
    {
      title: { en: '2. 3rd-party scripts', pl: '2. 3rd-party skrypty' },
      accent: 'coral',
      question: {
        en: 'Do you actually know how many external scripts (analytics, A/B, chats) run on your prod site today?',
        pl: 'Kto z Was pamięta, ile zewnętrznych skryptów (analytics, A/B, chaty) ma dziś wpiętych na produkcji?',
      },
    },
    {
      title: { en: '3. AI vs craft', pl: '3. AI vs rzemiosło' },
      accent: 'teal',
      question: {
        en: 'Are you giving agents strict guardrails (oxlint / skills), or still losing afternoons to code review?',
        pl: 'Czy dajecie agentom własne reguły (np. oxlint / skills), czy dalej więcej czasu schodzi na code review?',
      },
    },
  ],
};
