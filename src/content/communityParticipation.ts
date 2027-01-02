export interface CommunityItem {
  id: string;
  title: string;
  description: string;
  url: string;
  type: 'survey' | 'initiative' | 'research' | 'collaboration';
  status: 'active' | 'upcoming' | 'completed';
  startDate?: string;
  endDate?: string;
  organization: string;
  impact: string;
  ctaText: string;
  featured?: boolean;
  image?: string;
  tags: string[];
  pinned?: boolean;
}

export const COMMUNITY_PARTICIPATION: CommunityItem[] = [
  {
    id: 'ai-miners-8-2027',
    title: 'AI Miners #8',
    description:
      '8. edycja AI Miners w Katowicach — 13 stycznia 2027 (start 17:00) w Rawa.Ink. Spotkanie dla developerów, inżynierów, liderów technologicznych i osób z biznesu wdrażających AI na co dzień. Na scenie: Ola Nadaszkiewicz (AI w strategii firmy), Kuba Masztalski (AI w sprzedaży i marketingu B2B), Paweł Lipowczan / 200IQ LABS (agenci AI w pracy biurowej) oraz fireside chat Krzysztofa Tutaka i Tomasza Bartla (Vigil Guard) o budowaniu produktów z AI. Po prelekcjach pizza, networking i after party.',
    url: 'https://aiminers.pl/?utm_source=meetjs&utm_medium=community_partner&utm_campaign=ai-miners-8-2027',
    type: 'collaboration',
    status: 'upcoming',
    startDate: '2027-01-13',
    endDate: '2027-01-13',
    organization: 'AI Miners',
    impact:
      'Partnerstwo społecznościowe — 10% zniżki na bilety dla społeczności meet.js (naliczanej automatycznie z linku do 13 stycznia, godz. 17:30) oraz wzajemna promocja wydarzenia.',
    ctaText: 'Szczegóły i bilety',
    featured: true,
    image: '/partners/ai-miners.png',
    tags: [
      'AI',
      'Meetup',
      'Katowice',
      'Agents',
      'Business',
      'Networking',
      'Community Partnership',
    ],
  },
  {
    id: 'ai-engineering-amsterdam-2027',
    title: 'AI Engineering Amsterdam 2027',
    description:
      "Europe's largest AI-native event for engineers and tech leaders by GitNation — May 20, 2027 in Amsterdam (De Kromhouthal) & online. 80+ sessions on what's next in AI-powered software development and what already works in production, with Kent C. Dodds, Anna J McDougall, Vladimir Novick, Cole Medin, Dünya Kırkalı, Sajal Rustagi, and more.",
    url: 'https://aiengineeringamsterdam.com/?utm_source=meetjs&utm_medium=community_partner&utm_campaign=ai-engineering-amsterdam-2027',
    type: 'collaboration',
    status: 'upcoming',
    startDate: '2027-05-20',
    endDate: '2027-05-24',
    organization: 'GitNation',
    impact:
      'Media & community partnership — meet.js logo featured on the conference website, community raffle ticket, and MEETJS discount code active starting January 18, 2027.',
    ctaText: 'Learn more & get tickets',
    featured: true,
    image: '/discounts/ai-engineering-amsterdam-2027.png',
    tags: [
      'AI',
      'AI Engineering',
      'Conference',
      'Amsterdam',
      'Hybrid',
      'GitNation',
      'Community Partnership',
    ],
  },
  {
    id: 'react-summit-2027',
    title: 'React Summit 2027 (+ JSNation)',
    description:
      'The biggest React conference worldwide returns to Amsterdam (De Kromhouthal) & online on May 21 & 25, 2027 — co-located on the same day with JSNation 2027 so attendees get access to both events. Full-stack & AI-era agenda with the TanStack creator & maintainer, engineers from Vercel & GitHub, and 60+ speakers, plus boat tours and the WebDev party.',
    url: 'https://reactsummit.com/?utm_source=meetjs&utm_medium=community_partner&utm_campaign=react-summit-2027',
    type: 'collaboration',
    status: 'upcoming',
    startDate: '2027-05-21',
    endDate: '2027-05-25',
    organization: 'GitNation',
    impact:
      'Media & community partnership — meet.js logo featured on the conference website, community raffle ticket, and MEETJS discount code active starting January 18, 2027.',
    ctaText: 'Learn more & get tickets',
    featured: true,
    image: '/discounts/RS_Logo_Vertical_Color.png',
    tags: [
      'React',
      'JavaScript',
      'JSNation',
      'Conference',
      'Amsterdam',
      'Hybrid',
      'GitNation',
      'Community Partnership',
    ],
  },
  {
    id: 'cityai-london-2027',
    title: 'CityAI London 2027',
    description:
      'CityAI London comes to Kensington Town Hall on 21–23 April 2027 — hands-on workshops, a free community meetup, and a full day of talks on JavaScript, TypeScript, and building AI applications with speakers including Rachel-Lee Nabors, Daniel Roe, and Sara Vieira.',
    url: 'https://london.cityjsconf.org/?utm_source=meetjs&utm_medium=community_partner&utm_campaign=cityai-london-2027',
    type: 'collaboration',
    status: 'upcoming',
    startDate: '2027-04-21',
    endDate: '2027-04-23',
    organization: 'CityJS',
    impact:
      'Community partnership — exclusive meet.js discount code (meetjs) and cross-promotion across meetjs.pl, Discord, newsletter, and social media.',
    ctaText: 'Get tickets (code: meetjs)',
    featured: true,
    image: '/partners/cityjs.jpg',
    tags: [
      'JavaScript',
      'TypeScript',
      'AI',
      'Conference',
      'London',
      'Workshops',
      'Community Partnership',
    ],
  },
  {
    id: 'oh-my-hack-2026',
    title: 'Oh My Hack 2026',
    description:
      'Jedna z największych konferencji cybersecurity w Polsce — 2 grudnia 2026 na PGE Narodowym w Warszawie. W programie m.in. kulisy ataków na polski sektor energetyczny, podatności mObywatela i nadchodzącego EUDI Wallet, bezpieczeństwo IoT, OSINT oraz nowe wyzwania związane z AI. Na scenie m.in. Wojciech Dworakowski (Securing), Michał Bentkowski (Google), Kacper Szurek (szurek.tv), Grzegorz Tworek (Microsoft) i Marcin Dudek (CERT Polska). Z kodem MEETJS10 otrzymasz dodatkowe 10% rabatu na rejestracje indywidualne.',
    url: 'https://omhconf.pl/',
    type: 'collaboration',
    status: 'active',
    startDate: '2026-12-02',
    endDate: '2026-12-02',
    organization: 'PROIDEA',
    impact:
      'Partnerstwo społecznościowe – widoczność meet.js na stronie i w materiałach konferencji oraz dodatkowe 10% zniżki z kodem MEETJS10 na rejestracje indywidualne.',
    ctaText: 'Odbierz 10% zniżki z kodem MEETJS10',
    featured: true,
    image: '/partners/oh-my-hack.png',
    tags: [
      'Conference',
      'Cybersecurity',
      'Warszawa',
      'AI',
      'Discount',
      'Community Partnership',
    ],
  },
  {
    id: 'devoxx-poland-2027',
    title: 'Devoxx Poland 2027',
    description:
      'Jedna z największych konferencji developerskich w Polsce wraca do Krakowa 16–18 czerwca 2027 (ICE Kraków). Poza ścieżkami JVM na scenie pojawiają się też tematy webowe, architektura, cloud i praktyczne AI. Bilety są już w sprzedaży — 1497 zł netto do 31 stycznia 2027, a Call for Papers jest otwarty do 28 lutego 2027. meet.js jest partnerem medialnym wydarzenia.',
    url: 'https://devoxx.pl/',
    type: 'collaboration',
    status: 'upcoming',
    startDate: '2027-06-16',
    endDate: '2027-06-18',
    organization: 'Devoxx Poland',
    impact:
      'Partnerstwo medialne – wzajemna wymiana logo oraz promocja w newsletterach, na Discordzie i w social mediach.',
    ctaText: 'Dowiedz się więcej',
    featured: false,
    image: '/partners/devoxx-poland.svg',
    tags: [
      'Conference',
      'Kraków',
      'Web Development',
      'Architecture',
      'Media Partnership',
    ],
  },
  {
    id: 'smashingconf-amsterdam-2027',
    title: 'SmashingConf Amsterdam 2027',
    description:
      'In-person conference and workshops for designers, UI engineers and UX professionals by Smashing Magazine — May 18–21, 2027 at Pathé Tuschinski in Amsterdam (conference May 19–20, workshops May 18 & 21). Practical single-track sessions on design systems, modern CSS, accessibility, Figma, UX and AI-driven workflows. Use code welovecommunity for 15% off your ticket.',
    url: 'https://smashingconf.com/amsterdam-2027',
    type: 'collaboration',
    status: 'active',
    startDate: '2027-05-18',
    endDate: '2027-05-21',
    organization: 'Smashing Magazine',
    impact:
      'Media partnership with SmashingConf – meet.js logo on the Amsterdam partner page, feature in the Smashing newsletter, and a 15% discount for the meet.js community.',
    ctaText: 'Get 15% off with welovecommunity',
    featured: true,
    image: '/partners/smashingconf.svg',
    tags: [
      'UX',
      'Frontend',
      'CSS',
      'Design Systems',
      'Conference',
      'Amsterdam',
      'Smashing',
      'Discount',
    ],
  },
  {
    id: 'boiling-frogs-2027',
    title: 'Boiling Frogs 2027',
    description:
      'Jednodniowa konferencja poświęcona rzemiosłu programistycznemu (Software Craftsmanship) — 20 marca 2027 we Wrocławskim Centrum Kongresowym (ul. Wystawowa 1). Fundamenty architektury, jakości kodu i dobrych praktyk inżynierskich bez wojen technologicznych. Jako partner medialny mamy 1 darmową wejściówkę do rozdania w konkursie dla społeczności meet.js — wypatrujcie szczegółów na Discordzie!',
    url: 'https://2027.boilingfrogs.pl/',
    type: 'collaboration',
    status: 'active',
    startDate: '2027-03-20',
    endDate: '2027-03-20',
    organization: 'Boiling Frogs',
    impact:
      'Partnerstwo medialne – logo meet.js na stronie i materiałach konferencji, wzajemna promocja oraz darmowa wejściówka w konkursie dla społeczności.',
    ctaText: 'Dowiedz się więcej',
    featured: true,
    image: '/partners/boiling-frogs.png',
    tags: [
      'Conference',
      'Software Craftsmanship',
      'Architecture',
      'Wrocław',
      'Media Partnership',
      'Giveaway',
    ],
  },
  {
    id: 'state-of-js-2026',
    title: 'State of JS 2026 Survey',
    description:
      'The 2026 State of JavaScript survey is now open — the last Devographics survey of the year. Share your experience with the JS ecosystem, frameworks, runtimes, and tooling to help take the pulse of web development and inform browser and library roadmaps.',
    url: 'https://survey.devographics.com/en-US/survey/state-of-js/2026',
    type: 'survey',
    status: 'active',
    startDate: '2026-11-24',
    organization: 'Devographics',
    impact:
      'Your input helps developers and browser vendors worldwide understand JS trends and shape what ships next.',
    ctaText: 'Fill out the survey',
    featured: true,
    image: 'https://assets.devographics.com/surveys/js2026.png',
    tags: ['JavaScript', 'Survey', 'Community', 'Trends', 'Ecosystem'],
  },
  {
    id: 'gdg-devfest-wroclaw-2026',
    title: 'Google DevFest 2026 Wrocław',
    description:
      'Dwudniowy DevFest organizowany przez GDG Wrocław – 13–14 listopada 2026 na Uniwersytecie Ekonomicznym we Wrocławiu (ul. Komandorska 118/120). W piątek panele dyskusyjne o Web, Cloud, Mobile i AI z krótkimi keynote’ami, w sobotę cały dzień prelekcji i warsztatów: Gemini, agenci AI, WebMCP, Angular, Flutter, Android, Google Cloud i Firebase. Wstęp wolny po rejestracji.',
    url: 'https://gdg.community.dev/events/details/google-gdg-wroclaw-presents-google-devfest-2026-wroclaw/',
    type: 'collaboration',
    status: 'active',
    startDate: '2026-11-13',
    endDate: '2026-11-14',
    organization: 'GDG Wrocław',
    impact: 'Partnerstwo społecznościowe – meet.js jest partnerem wydarzenia.',
    ctaText: 'Zarejestruj się',
    featured: true,
    image: '/partners/devfest-wroclaw.png',
    tags: [
      'Conference',
      'Wrocław',
      'GDG',
      'Google',
      'Community',
      'AI',
      'Web Development',
      'Free',
    ],
  },
  {
    id: 'react-day-berlin-2026',
    title: 'React Day Berlin 2026',
    description:
      'Hybrid conference of all things React by GitNation — December 4 in-person at KOSMOS Berlin and December 7 remote. OSS authors, top trainers and speakers, and web engineers from across the globe meet to talk React, React Native, full-stack and AI-assisted development. Use code MEETJS for 15% off your ticket.',
    url: 'https://reactday.berlin/',
    type: 'collaboration',
    status: 'active',
    startDate: '2026-12-04',
    endDate: '2026-12-07',
    organization: 'GitNation',
    impact:
      'Community partnership – meet.js logo on the conference website, mutual social media promotion and a 15% discount for the meet.js community.',
    ctaText: 'Get 15% off with MEETJS',
    featured: true,
    image: '/discounts/react-day-berlin.svg',
    tags: ['React', 'Conference', 'Berlin', 'Hybrid', 'GitNation', 'Discount'],
  },
  {
    id: 'ai-coding-summit-berlin-2026',
    title: 'AI Coding Summit Berlin 2026',
    description:
      'A new in-person gathering for the European AI developer community by GitNation — December 4 at KOSMOS Berlin (co-located with React Day Berlin) and December 7 remote. No-hype, practitioner-led format: real workflows, repeatable techniques, and deep dives into the tools, agents and patterns that make AI-assisted development work at scale. Use code MEETJS for 15% off your ticket.',
    url: 'https://aicodingsummit.com/berlin/',
    type: 'collaboration',
    status: 'active',
    startDate: '2026-12-04',
    endDate: '2026-12-07',
    organization: 'GitNation',
    impact:
      'Community partnership – meet.js logo on the conference website, mutual social media promotion and a 15% discount for the meet.js community.',
    ctaText: 'Get 15% off with MEETJS',
    featured: true,
    image: '/discounts/ai-coding-summit-berlin.svg',
    tags: [
      'AI',
      'AI-Assisted Coding',
      'Conference',
      'Berlin',
      'Hybrid',
      'GitNation',
      'Discount',
    ],
  },
  {
    id: 'testerarmy-is-now-e2e-2026',
    title: 'TesterArmy is now e2e',
    description:
      'Our partner TesterArmy has retired its brand and hosted product and relaunched as e2e (e2e.com) — an open source, customizable TypeScript testing framework for web, mobile apps and more, with $8M in seed funding to build hosted infrastructure and model support around it. TesterArmy accounts keep working at tester.army until 15 January 2027, and an official migration tool moves existing tests to e2e. To try it, run `npx e2e init` in your project.',
    url: 'https://e2e.com/blog/seed',
    type: 'initiative',
    status: 'active',
    startDate: '2026-11-03',
    endDate: '2027-01-15',
    organization: 'e2e',
    impact:
      'Keep your TesterArmy tests working after the January 2027 shutdown and get started with an open source, agent-driven e2e testing framework.',
    ctaText: 'Read the announcement',
    featured: true,
    image: '/partners/e2e-logo.png',
    tags: ['Testing', 'E2E', 'Open Source', 'TypeScript', 'AI', 'Tools'],
  },
  {
    id: 'smashingconf-ai-2027',
    title: 'SmashingConf AI 2027 Conference (online)',
    description:
      'A friendly, practical online conference for designers and developers on AI by Smashing Magazine — December 1, 2026, live on Zoom, 5 PM–9 PM CET. Vitaly Friedman, Brad Frost, Christine Vallaure and TJ Pitre (Figma) show how to set up AI-ready design systems, run AI-driven research and design for trust in AI, with breakout sessions to tackle your own challenges. Tickets €50, all recordings included. We have a complimentary ticket to give away in the meet.js community — watch our Discord!',
    url: 'https://smashingconf.com/ai-2027-conference/',
    type: 'collaboration',
    status: 'active',
    startDate: '2026-12-01',
    endDate: '2026-12-01',
    organization: 'Smashing Magazine',
    impact:
      'Media partnership with SmashingConf – meet.js logo on the partner page, mutual promotion in the Smashing newsletter and social media, and a free ticket for the community.',
    ctaText: 'Learn more',
    featured: true,
    image: '/partners/smashingconf-ai-2027.svg',
    tags: ['AI', 'Design Systems', 'UX', 'Conference', 'Online', 'Smashing'],
  },
  {
    id: 'modern-css-relaunch-2026',
    title: 'The new modern.css: CSS audit & Baseline alerts',
    description:
      'modern.css has relaunched with two new tools. The CSS audit takes your stylesheet or website URL and shows what is already modern, which old tricks (floats, clearfix hacks, JS-driven layout) you could drop, and the simpler modern replacement for each. Baseline alerts send you one short email on the day a CSS feature ships in a browser or becomes available in all of them — pick only the features you care about. Alerts come with a free account (Google or GitHub, no password), which also lets you save snippets into collections, fork any snippet and keep your audits in projects.',
    url: 'https://modern-css.com/tools/css-audit/',
    type: 'initiative',
    status: 'active',
    startDate: '2026-11-03',
    organization: 'modern.css',
    impact:
      'Know when new CSS is safe to use in production and find legacy patterns in your own stylesheets worth replacing with :has(), container queries and other modern features.',
    ctaText: 'Audit your CSS',
    featured: true,
    image: '/partners/modern-css.png',
    tags: ['CSS', 'Tools', 'Baseline', 'Web Platform', 'Frontend'],
  },
  {
    id: 'state-of-html-2026',
    title: 'State of HTML 2026 Survey Results',
    description:
      'The State of HTML 2026 survey results are now out! Explore the latest web platform features, remaining pain points, and new insights on AI’s impact on accessibility.',
    url: 'https://2026.stateofhtml.com/en-US/',
    type: 'survey',
    status: 'completed',
    startDate: '2026-10-12',
    endDate: '2026-11-18',
    organization: 'Devographics',
    impact:
      'Browse the results to learn about HTML adoption, pain points, and web platform priorities across the industry.',
    ctaText: 'View Results',
    featured: false,
    image: 'https://assets.devographics.com/surveys/html2026.png',
    tags: ['HTML', 'Survey', 'Results', 'Community', 'Web Platform'],
  },
  {
    id: 'skill-sprint-2026',
    title: 'Skill Sprint 2026',
    description:
      'Bezpłatna konferencja karierowa dla studentów i absolwentów – 13 października 2026 (10:00–15:00) w Centrum Konferencyjnym Centrum Nauki Kopernik w Warszawie. Zamiast nudnych wykładów: 14-minutowe prelekcje ekspertów i praktyków branży, Sprint Pytań do rekruterów o rekrutacji, zarobkach i błędach w aplikacjach, networking z czołowymi firmami szukającymi młodych talentów, analiza CV i dopracowanie profilu LinkedIn, darmowa profesjonalna sesja zdjęciowa oraz konkursy z nagrodami za aktywność.',
    url: 'https://tinyurl.com/Skill-Sprint-8-meet-js',
    type: 'collaboration',
    status: 'active',
    startDate: '2026-10-13',
    endDate: '2026-10-13',
    organization: 'Skill Sprint',
    impact:
      'Community partnership – promocja bezpłatnego wydarzenia karierowego dla studentów i absolwentów w społeczności meet.js.',
    ctaText: 'Zarezerwuj darmowe miejsce',
    featured: true,
    image: '/partners/skill-sprint.png',
    tags: [
      'Career',
      'Conference',
      'Students',
      'Graduates',
      'Warsaw',
      'Networking',
      'Free Entry',
      'Community Partnership',
    ],
  },
  {
    id: 'codaro-coding-challenge-ii-2026',
    title: 'Codaro Coding Challenge II',
    description:
      'Jesteśmy partnerem Codaro Coding Challenge II - hackathonu organizowanego przez Codaro i GDG Warszawa, 20 sierpnia 2026 w Google for Startups Campus w Warszawie. Uczestnicy budują bazę aplikacji wcześniej, a o 16:00 dostają zmianę założeń i trzy godziny na przebudowę systemu na żywo. W trakcie dwa panele: "Kto odpowiada za kod, którego nikt nie napisał?" oraz "Suwerenność jako produkt. Czy klient za to zapłaci?".',
    url: 'https://codaro.dev/hackathon',
    type: 'collaboration',
    status: 'active',
    startDate: '2026-08-20',
    endDate: '2026-08-20',
    organization: 'Codaro & GDG Warszawa',
    impact:
      'Community partnership - promocja hackathonu w sieci meet.js oraz wsparcie wydarzenia dla zespołów budujących z użyciem modeli open source na GPU w UE.',
    ctaText: 'Zarejestruj się',
    featured: true,
    tags: [
      'Hackathon',
      'Warsaw',
      'AI',
      'Community Partnership',
      'Open Source',
      'Google for Startups',
    ],
  },
  {
    id: 'react-conf',
    title: 'React Conference 2025',
    description:
      'The official React Conference took place on October 7-8, 2025. Watch the recordings to learn about the latest React developments, best practices, and future roadmap.',
    url: 'https://conf.react.dev/',
    type: 'collaboration',
    status: 'completed',
    startDate: '2025-10-07',
    endDate: '2025-10-08',
    organization: 'React Team',
    impact:
      'Learn directly from the React core team and community experts about the future of React.',
    ctaText: 'Watch Recordings',
    featured: true,
    image: 'https://conf.react.dev/logo.svg',
    tags: ['React', 'Conference', 'Archive', 'JavaScript', 'Web Development'],
  },
  {
    id: 'state-of-react-native-2025',
    title: 'State of React Native 2025 Survey',
    description:
      "Let's wrap up 2025 — React Native marked 10 years, the New Architecture is now the default, React Foundation has been established, and React Native hit 4 million weekly downloads. Share how this impacts the way you build with React Native.",
    url: 'https://survey.stateofreactnative.com/',
    type: 'survey',
    status: 'active',
    startDate: '2025-12-05',
    organization: 'React Native Team',
    impact:
      'Your input helps the React Native community understand how the platform is used today and where it should go next.',
    ctaText: 'Fill out the survey',
    featured: true,
    image:
      'https://survey.stateofreactnative.com/surveys/state-of-react-native-logo.png',
    tags: [
      'React Native',
      'Survey',
      'Mobile',
      'Community',
      'New Architecture',
      'React Foundation',
    ],
  },
  {
    id: 'nextjs-conf-2025',
    title: 'Next.js Conf 2025',
    description:
      'Watch the recordings from Next.js Conf 2025. Learn about the latest Next.js features, best practices, and the future of React development from the Vercel team and community experts.',
    url: 'https://nextjs.org/conf',
    type: 'collaboration',
    status: 'completed',
    startDate: '2025-10-24',
    endDate: '2025-10-24',
    organization: 'Vercel',
    impact:
      'Learn about the future of Next.js and React development directly from the core team and community leaders.',
    ctaText: 'Watch Recordings',
    featured: true,
    image: '/nextjs-logo.svg',
    tags: [
      'Next.js',
      'Conference',
      'Archive',
      'React',
      'Web Development',
      'Vercel',
    ],
  },
  {
    id: 'state-of-js-2025',
    title: 'State of JS 2025 Survey',
    description:
      'The State of JS 2025 survey has concluded. Results are being compiled and will be published soon. Check back to see the latest trends and insights from the JavaScript community.',
    url: 'https://survey.devographics.com/en-US/survey/state-of-js/2025',
    type: 'survey',
    status: 'completed',
    startDate: '2025-08-01',
    endDate: '2025-11-11',
    organization: 'Devographics',
    impact:
      'Your input helps developers worldwide understand JS trends and make informed technology decisions.',
    ctaText: 'View Survey',
    featured: false,
    image: 'https://assets.devographics.com/surveys/js2025.png',
    tags: ['JavaScript', 'Survey', 'Community', 'Trends', 'Ecosystem'],
  },
  {
    id: 'state-of-html-2025-results',
    title: 'State of HTML 2025 Survey Results',
    description:
      'The State of HTML 2025 survey results are now available. The release took a bit longer due to the large amount of data collected, which enabled new ways of processing and browsing big question datasets.',
    url: 'https://survey.devographics.com/en-US/survey/state-of-html/2025',
    type: 'survey',
    startDate: '2025-12-16',
    endDate: '2025-12-16',
    status: 'completed',
    organization: 'Devographics',
    impact:
      'Browse the results to learn about HTML pain points and trends—and help spread the word so the community can benefit from the insights.',
    ctaText: 'View Results',
    featured: false,
    image: 'https://assets.devographics.com/surveys/html2025.png',
    tags: ['HTML', 'Survey', 'Results', 'Community', 'Web Platform'],
  },
  {
    id: 'state-of-react-2025',
    title: 'State of React 2025 Results',
    description:
      "The State of React 2025 survey results are finally here! Although participation was a little lower than expected, the survey still surfaced quite a few interesting insights. Check out Josh W. Comeau's Bluesky recap thread for a great TL;DR. Brought to you by Sacha Greif and Devographics, with support from Google Chrome team, TokyoDev, Frontend Masters, Algolia, Storyblok, Polypane, and WebStorm.",
    url: 'https://2024.stateofreact.com',
    type: 'survey',
    status: 'completed',
    startDate: '2026-02-01',
    endDate: '2026-02-01',
    organization: 'Devographics',
    impact:
      'Discover the latest React trends, tool adoption, and community insights to make informed decisions about your stack.',
    ctaText: 'View Results',
    featured: true,
    image: 'https://assets.devographics.com/surveys/react2025.png',
    tags: ['React', 'Survey', 'Results', 'Community', 'Trends', 'Ecosystem'],
  },
  {
    id: 'skkp-2025',
    title: 'Świąteczny Kalendarz Kariery Programisty 2025',
    description:
      'Darmowa wiedza przez 24 dni, każdego dnia przez innego eksperta z branży. Działamy przy tym charytatywnie.',
    url: 'https://kalendarzprogramisty.pl',
    type: 'initiative',
    status: 'active',
    startDate: '2025-12-01',
    endDate: '2025-12-24',
    organization: 'Kalendarz Programisty',
    impact: 'Promocja wiedzy i wsparcie charytatywne.',
    ctaText: 'Dołącz do akcji',
    featured: true,
    image: '/partners/skkp.png',
    tags: ['Christmas', 'Education', 'Charity', 'Community'],
  },
  {
    id: 'the5-live-initiative',
    title: 'THE 5. LIVE – Kup książkę i wesprzyj polskie lasy',
    description:
      'Premiera książki "The 5." już za nami, ale wciąż możesz dołączyć do misji ratowania polskich lasów. Cały zysk ze sprzedaży trafia na projekt Połączona Puszcza Polska.',
    url: 'https://the5.live?r=5VqoY',
    type: 'initiative',
    status: 'completed',
    startDate: '2025-12-10',
    endDate: '2025-12-10',
    organization: 'The 5. / BRAVE.courses',
    impact:
      'Kupując książkę wspierasz działania na rzecz ochrony polskich lasów i rozwój przedsiębiorczości w Polsce.',
    ctaText: 'Kup książkę i wspieraj lasy',
    featured: false,
    image: '/partners/the5.png',
    tags: [
      'Entrepreneurship',
      'Charity',
      'Book Launch',
      'Business',
      'Polish Market',
      'Forest Protection',
    ],
  },
  {
    id: 'advent-of-code-2025',
    title: 'Advent of Code 2025',
    description:
      'Join the annual Advent of Code programming challenge! Starting this year, there will be 12 days of puzzles in December. Solve daily puzzles, improve your problem-solving skills, and compete with developers worldwide.',
    url: 'https://adventofcode.com/2025',
    type: 'collaboration',
    status: 'active',
    startDate: '2025-12-01',
    endDate: '2025-12-12',
    organization: 'Advent of Code',
    impact:
      'Sharpen your programming skills with daily algorithmic challenges and join a global community of developers solving puzzles together.',
    ctaText: 'Start Solving',
    image: 'https://adventofcode.com/favicon.png',
    tags: [
      'Programming',
      'Algorithms',
      'Challenge',
      'Community',
      'Daily Puzzles',
      'Problem Solving',
    ],
  },
  {
    id: 'civil42',
    title: 'Civil42 – Obrona Cywilna Przyszłości',
    description:
      'Hackathon (11-12.04.2026, Lublin) + Konferencja (23.04.2026, Lublin). Ponad 24h kodowania systemów wczesnego ostrzegania, aplikacji ratunkowych i analizy OSINT. Konferencja praktyków: służby mundurowe, inżynierowie i decydenci debatują o odporności państwa i cyberbezpieczeństwie infrastruktury krytycznej. Patronat Honorowy Kancelarii Prezydenta RP.',
    url: 'https://civil42.pl/',
    type: 'collaboration',
    status: 'active',
    startDate: '2026-04-11',
    endDate: '2026-04-23',
    organization: 'Civil42',
    impact:
      'Tworzenie technologii ratujących życie i budowanie odporności społecznej w Polsce – łączność, AI, hardware, drony.',
    ctaText: 'Zarejestruj się',
    featured: true,
    image: '/partners/CIVIL42_na białym.svg',
    tags: [
      'Security',
      'Defense',
      'Hackathon',
      'Community',
      'Technology',
      'Poland',
      'Lublin',
    ],
  },
  {
    id: 'superteam-poland-2025',
    title: 'Superteam Poland – Rust & Web3 Workshop Series',
    description:
      'Superteam Poland organizuje bezpłatną serię eventów w Warszawie i Krakowie (marzec–kwiecień 2025): 2-dniowe warsztaty z Rusta w blockchainie, hackathon oraz pitch contest. Uczestnicy przejdą pełną ścieżkę – od nauki Rusta, przez budowanie projektu, aż do startu na globalnym hackathonie Colosseum.',
    url: 'https://pl.superteam.fun',
    type: 'collaboration',
    status: 'active',
    startDate: '2026-03-07',
    endDate: '2026-04-30',
    organization: 'Superteam Poland',
    impact:
      'Jedna z niewielu okazji w Polsce, żeby nauczyć się Rusta od podstaw – za darmo, w praktyczny sposób i z myślą o realnym projekcie w ekosystemie Web3/Solana.',
    ctaText: 'Dowiedz się więcej',
    featured: true,
    image: '/partners/SuperteamPL logo no background.png',
    tags: [
      'Rust',
      'Web3',
      'Blockchain',
      'Solana',
      'Hackathon',
      'Workshop',
      'Warsaw',
      'Kraków',
    ],
  },
  {
    id: 'ugotit-contest-2025',
    title: 'Konkurs technologiczny UGotIT',
    description:
      'Masz pomysł na projekt technologiczny? UGotIT to konkurs dla entuzjastów IT, biznesu i AI z pulą nagród 42 000 zł. Stwórz PoC, zmierz się z realnymi wyzwaniami biznesowymi i skorzystaj ze wsparcia mentorów oraz AWS.',
    url: 'https://www.ugotit.pl',
    type: 'initiative',
    status: 'active',
    startDate: '2025-11-24',
    endDate: '2026-03-26',
    organization: 'UGotIT',
    impact:
      'Możliwość wdrożenia projektu, nagrody finansowe i rozwój kompetencji chmurowych oraz biznesowych.',
    ctaText: 'Zgłoś się',
    featured: true,
    image: 'https://ugotit.pl/static/svg/u-got-it-logo.svg',
    tags: ['Contest', 'AI', 'Business', 'AWS', 'Innovation'],
  },
  {
    id: 'ai-sync-warsaw-2026',
    title: 'AI Sync Conference 2026',
    description:
      "A focused meetup for Warsaw's AI builders. One evening, four keynotes, 20th floor of Warsaw with panoramic views. 4 talks from founders & builders who've scaled AI and tech companies, Q&A after each talk, expert panel discussion, and 2+ hours of structured networking with drinks, food, and views. Curated room of 100 — founders, CTOs, senior devs, product leaders, early-stage investors.",
    url: 'https://www.aisyncconf.com',
    type: 'collaboration',
    status: 'active',
    startDate: '2026-05-27',
    endDate: '2026-05-27',
    organization: 'AI Sync',
    impact:
      'Connect with AI practitioners and founders in an intimate setting with high-quality networking and knowledge sharing.',
    ctaText: 'Get Tickets',
    featured: true,
    image: '/partners/ai-sync.svg',
    tags: [
      'AI',
      'Conference',
      'Warsaw',
      'Networking',
      'Founders',
      'Machine Learning',
    ],
  },
  {
    id: 'hackyeah-2026',
    title: 'HackYeah 2026',
    description:
      'Największy stacjonarny hackathon w Europie powraca 3-4 października 2026 roku w Krakowie. Przez 24 godziny setki programistów, designerów i pasjonatów nowych technologii zmierzą się z wyzwaniami wymagającymi szybkiego myślenia, współpracy i niebanalnych rozwiązań. Równolegle odbędzie się konferencja technologiczna z ekspertami IT. Mamy darmowe bilety dla społeczności meet.js – zapytaj lokalnego organizatora o kod!',
    url: 'https://hackyeah.pl/',
    type: 'collaboration',
    status: 'active',
    startDate: '2026-10-03',
    endDate: '2026-10-04',
    organization: 'Proidea',
    impact:
      'Media partnership – logo meet.js na stronie i planszach TV podczas wydarzenia, wzajemna promocja w social mediach, darmowe bilety dla społeczności.',
    ctaText: 'Dowiedz się więcej',
    featured: true,
    image: '/partners/hackyeah.png',
    tags: [
      'Hackathon',
      'Community',
      'Kraków',
      'Poland',
      'Free Tickets',
      'Media Partnership',
    ],
  },
  {
    id: 'tech-race-summit-2026',
    title: 'Tech Race Summit 2026',
    description:
      'Nowa konferencja technologiczna organizowana przez SOFTSWISS (centra rozwoju w Warszawie i Poznaniu). 10 września 2026, Warszawa. Eksperci AWS, Google, Oracle, Cloudflare, Fastly, Gcore, ScyllaDB i innych globalnych firm na jednej scenie. Keynote: Andrey Doronichev — były lider Google, założyciel Optic. meet.js jest oficjalnym patronem medialnym. Użyj kodu meetjs_15 lub dedykowanego linku, aby otrzymać 15% zniżki.',
    url: 'https://techracesummit.com/pl/?utm_source=meetjs-1&utm_medium=media&utm_campaign=tech_race_summit_2026',
    type: 'collaboration',
    status: 'active',
    startDate: '2026-09-10',
    endDate: '2026-09-10',
    organization: 'SOFTSWISS',
    impact:
      'Media partnership — promocja konferencji w społeczności meet.js, wzajemna widoczność w ekosystemie tech, 15% zniżki dla uczestników.',
    ctaText: 'Odbierz 15% zniżki',
    featured: true,
    image: '/partners/tech-race_vert_color on black_small_no descr.svg',
    tags: [
      'Conference',
      'Infrastructure',
      'AI',
      'Security',
      'Warsaw',
      'Media Partnership',
      'Discount',
    ],
  },
  {
    id: 'code-europe-2026',
    title: 'Code Europe 2026',
    description:
      'Największy polski festiwal technologiczny dla inżynierów powraca 14-15 września 2026. Dzień 1 online (streaming na całą Europę Środkowo-Wschodnią) z prelekcjami o AI Engineering, Cloud & DevOps, Software Architecture i bezpieczeństwie. Dzień 2 stacjonarnie na Stadionie Legii w Warszawie – networkking, afterparty i spotkania twarzą w twarz. Wystąpią eksperci z Microsoft, Google, AWS, Apple i innych światowych firm.',
    url: 'https://codeeurope.pl/',
    type: 'collaboration',
    status: 'active',
    startDate: '2026-09-14',
    endDate: '2026-09-15',
    organization: 'Code Europe',
    impact:
      'Media partnership – wzajemna promocja w kanałach społecznościowych, logo meet.js na stronie wydarzenia i materiałach.',
    ctaText: 'Zarezerwuj bilet',
    featured: true,
    image: '/partners/code europe.jpg',
    tags: [
      'Conference',
      'AI',
      'Cloud',
      'DevOps',
      'Warsaw',
      'Media Partnership',
      'Tech Festival',
    ],
  },
  {
    id: 'day-one-ukraine-2026',
    title: 'Day One Ukraine Hackathon 2026',
    description:
      '36-godzinny hackathon w Warszawie (22–23 czerwca), tuż przed Ukraine Recovery Conference w Gdańsku. 150 uczestników z całej Europy będzie budować realne rozwiązania dla odbudowy Ukrainy — od reintegracji weteranów, przez cyfrowe usługi publiczne, po infrastrukturę zdrowia psychicznego. Nagroda: €2 500 dla zwycięskiego zespołu. Jako partner społeczności mamy fast-track dla 1–2 zespołów z naszej sieci — odzywajcie się! W formularzu rejestracyjnym wpisz "meet.js" w polu "organizacja".',
    url: 'https://form.typeform.com/to/kOH7l0Pu',
    type: 'collaboration',
    status: 'active',
    startDate: '2026-06-22',
    endDate: '2026-06-23',
    organization: 'Econverse Foundation & Centre for International Relations',
    impact:
      'Media partnership – fast-track dla zespołów z meet.js, wzajemna promocja, logo meet.js na stronie wydarzenia.',
    ctaText: 'Zgłoś się',
    featured: true,
    image: '/partners/dayoneukrainelogo.png',
    tags: ['Hackathon', 'Warsaw', 'Ukraine', 'Community', 'Media Partnership'],
  },
  {
    id: 'testing-ground-2026',
    title: 'Testing Ground Conference 2026',
    description:
      'Największa polska konferencja łącząca świat jakości oprogramowania. Trzy ścieżki tematyczne: testowanie oprogramowania, cyberbezpieczeństwo oraz dostępność cyfrowa. 35 topowych ekspertów, blisko 500 uczestników, ponad 100 firm i 200 partnerów.',
    url: 'https://testingground.pl/',
    type: 'collaboration',
    status: 'active',
    startDate: '2026-10-05',
    endDate: '2026-10-06',
    organization: 'Testing Ground',
    impact:
      'Media partnership z meet.js - widoczność logo, możliwość ustawienia rollupa, ekskluzywny rabat 20% dla społeczności.',
    ctaText: 'Sprawdź szczegóły',
    featured: true,
    image: '/discounts/testinggroundconference.png',
    tags: [
      'QA',
      'Testing',
      'Security',
      'Accessibility',
      'Conference',
      'Warsaw',
      'Media Partnership',
    ],
  },
  {
    id: 'cityjs-cityai-athens-2026',
    title: 'CityJSCityAI Athens 2026',
    description:
      'A 3-day AI + JavaScript conference in Athens (21-23 October 2026). Deep talks, workshops and real-world case studies from engineers building real systems, with practical lessons on performance, scaling and modern JS architecture.',
    url: 'https://athens.cityjsconf.org/',
    type: 'collaboration',
    status: 'active',
    startDate: '2026-10-21',
    endDate: '2026-10-23',
    organization: 'CityJS',
    impact:
      'Community partnership — promote the conference in the meet.js network and get visibility among senior JS and AI developers.',
    ctaText: 'Register now',
    featured: true,
    image: '/partners/cityjs.jpg',
    tags: [
      'JavaScript',
      'AI',
      'Conference',
      'Athens',
      'Workshops',
      'Networking',
      'Community Partnership',
    ],
  },
  {
    id: 'hacknation-2026',
    title: 'HackNation 2026',
    description:
      'Druga edycja największego w Polsce hackathonu wdrożeniowego – 21-22 listopada 2026 w Bydgoszczy. 24 godziny na stworzenie rozwiązań, które mogą zmienić codzienne życie milionów Polaków: 17 wyzwań od 15 partnerów, realne problemy sektora publicznego, wsparcie ekspertów i mentorów, nagrody finansowe i szansa na wdrożenie. Organizatorzy: Ministerstwo Cyfryzacji, Departament GovTech Polska i Miasto Bydgoszcz.',
    url: 'https://hacknation.pl/',
    type: 'collaboration',
    status: 'active',
    startDate: '2026-11-21',
    endDate: '2026-11-22',
    organization: 'Ministerstwo Cyfryzacji & GovTech Polska & Miasto Bydgoszcz',
    impact:
      'Community partnership – promocja ogólnopolskiego hackathonu wdrożeniowego w społeczności meet.js.',
    ctaText: 'Zarejestruj się',
    featured: true,
    image: '/partners/hacknation.png',
    tags: [
      'Hackathon',
      'Bydgoszcz',
      'GovTech',
      'Public Sector',
      'Community',
      'Poland',
    ],
  },
  {
    id: 'gdg-devfest-warsaw-2026',
    title: 'GDG DevFest Warsaw 2026',
    description:
      'Jednodniowa konferencja technologiczna organizowana przez społeczność GDG Warszawa – 21 listopada 2026 w Google for Startups Campus Warsaw (Plac Konesera 10). Motyw przewodni "Real Work, Real Lessons": prelekcje, dema i warsztaty o praktycznym AI/ML, Google Cloud, web performance, Androidzie, open source i kulturze inżynierskiej. Z kodem MEETJS33 masz 33% zniżki na bilety LastBird.',
    url: 'https://warsaw.devfest.pl/',
    type: 'collaboration',
    status: 'active',
    startDate: '2026-11-21',
    endDate: '2026-11-21',
    organization: 'GDG Warszawa',
    impact:
      'Community partnership – promocja wydarzenia w społeczności meet.js.',
    ctaText: 'Dowiedz się więcej',
    featured: true,
    image: '/partners/devfest-warsaw.png',
    tags: [
      'Conference',
      'Warsaw',
      'GDG',
      'Google',
      'Community',
      'AI',
      'Web Development',
    ],
  },
];

const sortByNewest = (items: CommunityItem[]): CommunityItem[] => {
  return items.sort((a, b) => {
    // Check for pinned items first
    if (a.pinned && !b.pinned) return -1;
    if (!a.pinned && b.pinned) return 1;

    const dateA = new Date(a.startDate || 0).getTime();
    const dateB = new Date(b.startDate || 0).getTime();
    return dateB - dateA; // Newest first
  });
};

// An item is "past" once its endDate has elapsed. Items without an endDate
// (e.g. open-ended surveys) never expire automatically.
const isPastEvent = (item: CommunityItem): boolean =>
  item.endDate ? new Date(item.endDate) < new Date() : false;

// Currency is derived from the date, not only the manually-set status, so
// items don't need their status flipped by hand once they finish.
const isCurrentlyActive = (item: CommunityItem): boolean =>
  item.status === 'active' && !isPastEvent(item);

export const getActiveCommunityItems = (): CommunityItem[] => {
  return sortByNewest(COMMUNITY_PARTICIPATION.filter(isCurrentlyActive));
};

export const getFeaturedCommunityItems = (): CommunityItem[] => {
  return sortByNewest(
    COMMUNITY_PARTICIPATION.filter(
      (item) => item.featured && isCurrentlyActive(item),
    ),
  );
};

// Full archive: every item, past and present. Used by the /community page,
// which intentionally lists completed initiatives alongside current ones.
export const getCombinedCommunityItems = (): CommunityItem[] => {
  return sortByNewest([...COMMUNITY_PARTICIPATION]);
};

export const getNewestCommunityItems = (limit: number = 3): CommunityItem[] => {
  const allItems = getCombinedCommunityItems();

  // Only surface featured items that haven't already ended, so a finished
  // event (with a now-dead "register" CTA) never shows up on the homepage.
  return allItems
    .filter((item) => item.featured && !isPastEvent(item))
    .slice(0, limit);
};
