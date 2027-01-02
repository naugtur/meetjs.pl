/** Icon shown in the partnership header: an image or a Lucide icon. */
export type PartnershipIcon =
  | {
      type: 'image';
      src: string;
      alt: string;
      width: number;
      height: number;
      className?: string;
    }
  | {
      type: 'lucide';
      name:
        'Bot' | 'BookOpen' | 'Code' | 'Shield' | 'Sun' | 'TestTube' | 'Users';
      className: string;
    };

export interface Partnership {
  name: string;
  website: string;
  description: string;
  details: string[];
  goals: string[];
  location: string;
  contact: string;
  icon: PartnershipIcon;
  gradient: string;
  photos?: {
    src: string;
    alt: string;
    caption: string;
  }[];
  specialOffer?: {
    title: string;
    description: string;
    link: string;
    linkText: string;
  };
}

export const partnerships: Partnership[] = [
  {
    name: 'AI Miners #8',
    website: 'https://aiminers.pl/',
    description:
      '8. edycja AI Miners w Katowicach (13 stycznia 2027, Rawa.Ink) — spotkanie praktyków AI, developerów, inżynierów, liderów technologicznych i przedstawicieli biznesu wdrażających sztuczną inteligencję w firmach. meet.js jest partnerem społecznościowym wydarzenia.',
    details: [
      '13 stycznia 2027 (środa), start 17:00 (drzwi od 16:30), Rawa.Ink, Katowice',
      'Trzy prelekcje i fireside chat (wszystkie po polsku): Ola Nadaszkiewicz (AI w strategii firmy), Kuba Masztalski (AI w planowaniu sprzedaży i marketingu B2B), Paweł Lipowczan / 200IQ LABS (agenci AI w pracy biurowej) oraz rozmowa Krzysztofa Tutaka i Tomasza Bartla (Vigil Guard) o budowaniu produktów z wykorzystaniem AI',
      'Po wystąpieniach pizza, networking i after party',
      '10% zniżki na bilety dla społeczności meet.js przez dedykowany link (ważny do 13 stycznia 2027, godz. 17:30)',
    ],
    goals: [
      'Łączenie developerów i praktyków AI z biznesem w ramach śląskiej i ogólnopolskiej społeczności technologicznej',
      'Dzielenie się realnymi wdrożeniami AI, strategią oraz praktyką pracy z agentami AI',
      'Wzajemna promocja wydarzenia oraz dedykowana zniżka 10% dla społeczności meet.js',
    ],
    location: 'Katowice, Rawa.Ink',
    contact: 'https://aiminers.pl/',
    icon: {
      type: 'image',
      src: '/partners/ai-miners.png',
      alt: 'AI Miners',
      width: 32,
      height: 32,
    },
    gradient: 'from-orange-500 via-red-500 to-purple-600',
    specialOffer: {
      title: '10% zniżki dla społeczności meet.js',
      description:
        'Link automatycznie nalicza 10% zniżki na bilety na AI Miners #8 (działa do 13 stycznia 2027, godz. 17:30).',
      link: 'https://go.aiminers.pl/meetjs10?utm_source=meetjs&utm_medium=community_partner&utm_campaign=ai-miners-8-2027',
      linkText: 'Kup bilet ze zniżką 10%',
    },
  },
  {
    name: 'AI Engineering Amsterdam 2027',
    website: 'https://aiengineeringamsterdam.com/',
    description:
      "Europe's largest AI-native event for engineers and tech leaders by GitNation — 80+ sessions on what's next in AI-powered software development and what already works in production.",
    details: [
      'Hybrid format: May 20, 2027 in-person at De Kromhouthal, Amsterdam & online',
      '80+ sessions covering production AI engineering, developer tools, agents, and workflows',
      'Speakers include Kent C. Dodds (EpicAI), Anna J McDougall (HashiCorp / IBM), Vladimir Novick (Evos), Cole Medin (Dynamous), Dünya Kırkalı (Booking), and Sajal Rustagi (Meta)',
      'meet.js logo featured on aiengineeringamsterdam.com and community raffle ticket',
      'Community discount code MEETJS activates on January 18, 2027 (after the Early Bird period)',
    ],
    goals: [
      'Sharing practical, production-tested approaches to AI-powered software development',
      'Connecting meet.js community members with the European AI engineering ecosystem',
      'Cross-promotion across meetjs.pl, Discord, newsletter, and social media',
    ],
    location: 'Amsterdam, Netherlands & Online',
    contact: 'https://aiengineeringamsterdam.com/',
    icon: {
      type: 'image',
      src: '/discounts/ai-engineering-amsterdam-2027.png',
      alt: 'AI Engineering Amsterdam',
      width: 32,
      height: 32,
    },
    gradient: 'from-violet-700 to-fuchsia-600',
    specialOffer: {
      title: 'Community Code MEETJS (active from Jan 18)',
      description:
        'Early Bird pricing is open now; community code MEETJS activates on January 18, 2027',
      link: 'https://aiengineeringamsterdam.com/?utm_source=meetjs&utm_medium=community_partner&utm_campaign=ai-engineering-amsterdam-2027',
      linkText: 'Visit Website',
    },
  },
  {
    name: 'React Summit 2027 (+ JSNation)',
    website: 'https://reactsummit.com/',
    description:
      'The biggest React conference worldwide returns to Amsterdam & online on May 21 & 25, 2027 — co-located on the same day with JSNation 2027 so attendees get access to both events.',
    details: [
      'Hybrid format: May 21, 2027 in-person at De Kromhouthal, Amsterdam & May 25 online',
      'Co-located with JSNation 2027 on the same day — attendees get access to both conferences',
      'Full-stack & AI-era agenda with the TanStack creator & maintainer, engineers from Vercel & GitHub, and 60+ speakers',
      'Boat tours, the biggest web dev party, and spring vibes in Amsterdam',
      'Community discount code MEETJS activates on January 18, 2027 (after the Early Bird period)',
    ],
    goals: [
      'Connecting meet.js members with the global React and JavaScript community',
      'Showcasing full-stack, React, and AI-era web development practices',
      'Cross-promotion across meetjs.pl, Discord, newsletter, and social media',
    ],
    location: 'Amsterdam, Netherlands & Online',
    contact: 'https://reactsummit.com/',
    icon: {
      type: 'image',
      src: '/discounts/RS_Logo_Vertical_Color.png',
      alt: 'React Summit',
      width: 32,
      height: 32,
    },
    gradient: 'from-blue-600 to-cyan-500',
    specialOffer: {
      title: 'Community Code MEETJS (active from Jan 18)',
      description:
        'Early Bird pricing is open now; community code MEETJS activates on January 18, 2027',
      link: 'https://reactsummit.com/?utm_source=meetjs&utm_medium=community_partner&utm_campaign=react-summit-2027',
      linkText: 'Visit Website',
    },
  },
  {
    name: 'Oh My Hack 2026',
    website: 'https://omhconf.pl/',
    description:
      'Jedna z największych konferencji poświęconych cyberbezpieczeństwu w Polsce — 2 grudnia 2026 na PGE Narodowym w Warszawie. meet.js jest partnerem społecznościowym wydarzenia.',
    details: [
      '2 grudnia 2026, PGE Narodowy, Warszawa',
      'Tematy: ataki na polski sektor energetyczny, podatności mObywatela i EUDI Wallet, bezpieczeństwo IoT, OSINT oraz wyzwania AI',
      'Na scenie m.in. Wojciech Dworakowski (Securing), Michał Bentkowski (Google), Kacper Szurek (szurek.tv), Grzegorz Tworek (Microsoft) i Marcin Dudek (CERT Polska)',
      'Dodatkowe 10% zniżki na rejestracje indywidualne dla społeczności meet.js z kodem MEETJS10',
    ],
    goals: [
      'Promowanie praktycznej wiedzy z obszaru cybersecurity wśród społeczności developerów JavaScript',
      'Wzajemna widoczność meet.js na stronie i w materiałach Oh My Hack oraz promocja wydarzenia w kanałach meet.js',
      'Udostępnienie dedykowanego kodu rabatowego MEETJS10 (-10%) dla uczestników ze społeczności',
    ],
    location: 'Warszawa, PGE Narodowy',
    contact: 'https://omhconf.pl/',
    icon: {
      type: 'image',
      src: '/partners/oh-my-hack-white.png',
      alt: 'Oh My Hack',
      width: 112,
      height: 14,
      className: 'h-5 w-auto object-contain',
    },
    gradient: 'from-slate-900 via-fuchsia-700 to-teal-500',
    specialOffer: {
      title: '10% zniżki – kod MEETJS10',
      description:
        'Skorzystaj z dodatkowych 10% rabatu na rejestracje indywidualne na Oh My Hack 2026 z kodem MEETJS10!',
      link: 'https://eventory.cc/event/oh-my-hack-2026/tickets?utm_source=meetjs&utm_medium=community_partner&utm_campaign=oh-my-hack-2026',
      linkText: 'Kup bilet ze zniżką',
    },
  },
  {
    name: 'Devoxx Poland 2027',
    website: 'https://devoxx.pl/',
    description:
      'Jedna z największych konferencji dla developerów w Polsce — 16–18 czerwca 2027 w Krakowie (ICE Kraków). Choć wywodzi się z ekosystemu Java/JVM, obejmuje również ścieżki webowe, architekturę i AI. meet.js jest partnerem medialnym wydarzenia.',
    details: [
      '16–18 czerwca 2027, ICE Kraków Congress Centre, Kraków',
      'Bilety w sprzedaży na devoxx.pl — cena 1497 zł netto obowiązuje do 31 stycznia 2027',
      'Call for Papers otwarty do 28 lutego 2027 (zgłoszenia przez devoxx.pl)',
      'Ścieżki obejmujące m.in. technologie webowe, architekturę oprogramowania, cloud i AI',
      'Wzajemna wymiana logo na stronach internetowych oraz promocja w newsletterach, na Discordzie i w social mediach',
    ],
    goals: [
      'Wzajemna widoczność społeczności meet.js i Devoxx Poland w polskim ekosystemie IT',
      'Promocja ścieżek webowych i konferencji wśród developerów JavaScript, także podczas krakowskich meetupów',
      'Budowanie długofalowej współpracy z jednym z największych wydarzeń developerskich w kraju',
    ],
    location: 'Kraków, ICE Kraków',
    contact: 'https://devoxx.pl/',
    icon: {
      type: 'image',
      src: '/partners/devoxx-poland.svg',
      alt: 'Devoxx Poland',
      width: 64,
      height: 32,
      className: 'h-8 w-auto object-contain',
    },
    gradient: 'from-orange-500 to-amber-500',
  },
  {
    name: 'Boiling Frogs 2027',
    website: 'https://2027.boilingfrogs.pl/',
    description:
      'Konferencja poświęcona rzemiosłu programistycznemu (Software Craftsmanship) — 20 marca 2027 we Wrocławskim Centrum Kongresowym. meet.js jest oficjalnym partnerem medialnym wydarzenia.',
    details: [
      '20 marca 2027, Wrocławskie Centrum Kongresowe (ul. Wystawowa 1), Wrocław',
      'Jednodniowa konferencja IT skupiona na fundamentalnej wiedzy, architekturze, jakości kodu i dobrych praktykach niezależnych od konkretnych frameworków',
      'Logo meet.js na stronie partnerów oraz materiałach drukowanych (roll-up, plakat)',
      '1 darmowa wejściówka do rozdania w konkursie dla społeczności meet.js',
    ],
    goals: [
      'Promowanie rzemiosła programistycznego i dobrych praktyk inżynierskich w społeczności meet.js',
      'Wzajemna promocja w kanałach społecznościowych i podczas wrocławskich meetupów meet.js',
      'Konkurs z darmową wejściówką na konferencję dla członków społeczności',
    ],
    location: 'Wrocław, Wrocławskie Centrum Kongresowe',
    contact: 'https://2027.boilingfrogs.pl/',
    icon: {
      type: 'image',
      src: '/partners/boiling-frogs-icon.png',
      alt: 'Boiling Frogs',
      width: 32,
      height: 32,
      className: 'h-8 w-8 object-contain',
    },
    gradient: 'from-lime-500 to-cyan-500',
  },
  {
    name: 'Dzień Programisty',
    website: 'https://dzienprogramisty.pl/',
    description:
      'meet.js jest partnerem społecznościowym Dnia Programisty — inicjatywy łączącej programistów, entuzjastów technologii i społeczność IT.',
    details: [
      'Inicjatywa skierowana do osób związanych z programowaniem i nowymi technologiami',
      'Okazja do dzielenia się wiedzą, doświadczeniami i inspiracjami',
      'Współpraca społecznościowa między Dniem Programisty i meet.js',
    ],
    goals: [
      'Wzmacnianie społeczności programistycznej w Polsce',
      'Promowanie wymiany wiedzy i doświadczeń wśród developerów',
      'Wzajemna promocja inicjatyw skierowanych do społeczności IT',
    ],
    location: 'Polska i online',
    contact: 'https://dzienprogramisty.pl/',
    icon: {
      type: 'image',
      src: 'https://dzienprogramisty.pl/assets/images/logo_color.svg',
      alt: 'Dzień Programisty',
      width: 32,
      height: 32,
      className: 'h-8 w-8 object-contain',
    },
    gradient: 'from-cyan-600 to-blue-600',
  },
  {
    name: 'Cloud Native Days Poland 2026',
    website: 'https://cloudnativedayspoland.org/',
    description:
      'Społecznościowa, non-profit konferencja cloud native — 22 października 2026 w Varso Tower w Warszawie. Wydarzenie rozwijające się z KCD Warsaw 2025, wspierane przez Cloud Native Computing Foundation. meet.js jest oficjalnym Community Partnerem.',
    details: [
      '22 października 2026, Varso Tower (Chmielna 69), Warszawa',
      'Tematy: Cloud Native, Kubernetes, platform engineering, DevOps, observability, software architecture',
      'Prelegenci: maintainerzy projektów CNCF, CNCF Ambassadorzy i praktycy z firm takich jak Google, Microsoft, Elastic, Form3, Monzo',
      'Kontynuacja KCD Warsaw 2025 — pierwszego Kubernetes Community Days w Polsce (200+ uczestników)',
    ],
    goals: [
      'Wzmacnianie polskiej społeczności cloud native i platform engineering',
      'Wzajemna promocja — meet.js promuje konferencję w swoich kanałach społecznościowych',
      'Ekskluzywna 20% zniżka dla społeczności meet.js (kod meetjs_cnd26)',
    ],
    location: 'Warszawa, Varso Tower',
    contact: 'https://cloudnativedayspoland.org/contact/',
    icon: {
      type: 'image',
      src: '/partners/cnd-poland.svg',
      alt: 'Cloud Native Days Poland',
      width: 64,
      height: 40,
      className: 'h-8 w-auto object-contain',
    },
    gradient: 'from-sky-500 to-blue-600',
    specialOffer: {
      title: '20% zniżki – kod meetjs_cnd26',
      description:
        'Użyj kodu meetjs_cnd26 przy zakupie biletu na Cloud Native Days Poland 2026 i zaoszczędź 20%!',
      link: 'https://cnd2026.konfeo.com/',
      linkText: 'Kup bilet ze zniżką',
    },
  },
  {
    name: 'Codaro Coding Challenge II',
    website: 'https://codaro.dev/hackathon',
    description:
      'Jesteśmy partnerem Codaro Coding Challenge II - hackathonu organizowanego przez Codaro i GDG Warszawa, 20 sierpnia 2026 w Google for Startups Campus w Warszawie.',
    details: [
      'Format: bazę aplikacji budujesz w domu i przyjeżdżasz z czymś, co już działa',
      'O 16:00 organizatorzy ogłaszają, dla kogo system ma być - część założeń przestaje być prawdziwa i zostają trzy godziny na przerobienie kodu na żywo',
      'Każdy zespół dostaje darmowy dostęp do modeli open source na GPU w Unii Europejskiej, bez limitów na osobę',
      'Dwa panele w trakcie kodowania: "Kto odpowiada za kod, którego nikt nie napisał?" (16:30) oraz "Suwerenność jako produkt. Czy klient za to zapłaci?" (18:00)',
      '16 zespołów po 5 osób i 20 miejsc dla obserwatorów. Wydarzenie prowadzone po angielsku',
    ],
    goals: [
      'Wspieranie praktycznego budowania produktów pod presją zmieniających się wymagań',
      'Promocja hackathonu w społeczności meet.js i wśród developerów JS oraz AI',
      'Łączenie społeczności wokół open-source AI i nowoczesnego software engineeringu',
      'Zwiększenie widoczności inicjatyw Codaro i GDG Warszawa w ekosystemie meet.js',
    ],
    location: 'Warszawa, Google for Startups Campus',
    contact: 'https://codaro.dev/hackathon',
    icon: {
      type: 'lucide',
      name: 'Code',
      className: 'h-8 w-8 text-orange-300',
    },
    gradient: 'from-orange-500 via-red-500 to-amber-500',
    specialOffer: {
      title: 'Rejestracja na hackathon',
      description:
        'Zgłoś zespół lub zapisz się jako obserwator na Codaro Coding Challenge II.',
      link: 'https://codaro.dev/hackathon',
      linkText: 'Przejdź do rejestracji',
    },
  },
  {
    name: 'WAWTech+Summer 2026',
    website: 'https://wawtech.io/summer',
    description:
      'Letni festiwal technologiczny dla społeczności IT organizowany przez DOU — 18 lipca 2026 na Torze Służewiec w Warszawie. Oczekiwanych ~5 000 uczestników. meet.js jest oficjalnym Community Partnerem.',
    details: [
      'Prelekcje i panele dyskusyjne z ekspertami branżowymi',
      'Warsztaty i sesje live coding',
      'Strefa expo, networking i job speed dating',
      '5 000+ uczestników ze środowiska IT',
      'Tor Służewiec, Warszawa – 18 lipca 2026',
    ],
    goals: [
      'Łączenie społeczności tech podczas nieformalnego letniego festiwalu',
      'Wzajemna promocja wydarzeń i inicjatyw meet.js',
      'Ekskluzywna 15% zniżka dla społeczności meet.js (kod MEETJS15)',
      '2 darmowe bilety dla organizatorów meet.js',
    ],
    location: 'Warszawa, Tor Służewiec',
    contact: 'anna@wawtech.io',
    icon: { type: 'lucide', name: 'Sun', className: 'h-8 w-8 text-yellow-400' },
    gradient: 'from-yellow-400 via-orange-500 to-red-500',
    specialOffer: {
      title: '15% zniżki – kod MEETJS15',
      description:
        'Użyj kodu MEETJS15 przy zakupie biletu na WAWTech+Summer 2026 i zaoszczędź 15%!',
      link: 'https://wawtech.io/summer',
      linkText: 'Kup bilet ze zniżką',
    },
  },
  {
    name: 'SmashingConf Amsterdam 2027',
    website: 'https://smashingconf.com/amsterdam-2027',
    description:
      'In-person conference and workshops for designers, UI engineers and UX professionals by Smashing Magazine — May 18–21, 2027 at Pathé Tuschinski in Amsterdam. meet.js is an official media partner.',
    details: [
      'May 18–21, 2027 at Pathé Tuschinski, Amsterdam (conference May 19–20, full-day workshops May 18 & 21)',
      'Single-track practical sessions on design systems, modern CSS, accessibility, Figma, UX and AI-driven workflows',
      'meet.js logo on the SmashingConf Amsterdam partner page and featured in the Smashing Members newsletter (25K members)',
      'Exclusive 15% community discount for meet.js members (code welovecommunity)',
    ],
    goals: [
      'Continuing our long-term media partnership with Smashing Magazine across European editions',
      'Connecting Polish front-end developers and UI engineers with the international Smashing community',
      'Sharing an exclusive 15% ticket discount with meet.js members',
    ],
    location: 'Amsterdam, Netherlands (Pathé Tuschinski)',
    contact: 'https://smashingconf.com/amsterdam-2027',
    icon: {
      type: 'image',
      src: '/partners/smashingconf.svg',
      alt: 'SmashingConf Amsterdam 2027',
      width: 64,
      height: 32,
      className: 'h-8 w-auto object-contain',
    },
    gradient: 'from-red-600 to-amber-400',
    specialOffer: {
      title: '15% Discount - Code welovecommunity',
      description:
        'Use code welovecommunity for 15% off tickets to SmashingConf Amsterdam 2027',
      link: 'https://ti.to/smashingmagazine/smashingconf-amsterdam-2027/discount/welovecommunity?utm_source=meetjs&utm_medium=community_partner&utm_campaign=smashingconf-amsterdam-2027',
      linkText: 'Get 15% Off',
    },
  },
  {
    name: 'SmashingConf AI 2027 Conference',
    website: 'https://smashingconf.com/ai-2027-conference/',
    description:
      'Friendly, practical online conference for designers and developers on AI by Smashing Magazine — showing, not telling, how to integrate AI in daily work and what to expect in 2027.',
    details: [
      'December 1, 2026, live and online (Zoom), 5 PM–9 PM CET',
      'Speakers: Vitaly Friedman, Brad Frost, Christine Vallaure, TJ Pitre (Figma)',
      'AI-ready design systems, AI-driven research, designing for trust in AI, Figma MCPs',
      'Breakout sessions to answer your questions, access to all recordings, slides and toolkits',
      'Tickets €50; complimentary ticket for a meet.js community giveaway',
      'meet.js logo on the SmashingConf partner page and in the Smashing Members newsletter (25K members)',
    ],
    goals: [
      'Mutual promotion between meet.js and SmashingConf (AI 2027 Conference first, SmashingConf Amsterdam 2027 next)',
      'Bringing practical AI knowledge to Polish front-end developers and UI engineers',
      'Building a long-term media partnership with Smashing Magazine',
    ],
    location: 'Online',
    contact: 'https://smashingconf.com/ai-2027-conference/',
    icon: {
      type: 'image',
      src: '/partners/smashingconf-ai-2027.svg',
      alt: 'SmashingConf AI 2027 Conference',
      width: 32,
      height: 32,
    },
    gradient: 'from-red-600 to-amber-400',
  },
  {
    name: 'React Day Berlin 2026',
    website: 'https://reactday.berlin/',
    description:
      'Hybrid conference of all things React, gathering OSS authors, top trainers and speakers, and web engineers from across the globe in Berlin and online.',
    details: [
      'Hybrid format: December 4, 2026 in-person at KOSMOS Berlin (Karl-Marx-Allee 131A) and December 7 remote',
      'Talks on React, React Native, full-stack architecture and AI-assisted development',
      'Co-located with AI Coding Summit Berlin 2026',
      'meet.js logo in the partners section on reactday.berlin',
      'Mutual promotion on social media',
    ],
    goals: [
      'Bringing the European React community together for learning and networking',
      'Showcasing the latest trends and best practices in React development',
      'Building connections between meet.js members and the international React community',
    ],
    location: 'Berlin, Germany & Online',
    contact: 'https://reactday.berlin/',
    icon: {
      type: 'image',
      src: '/discounts/react-day-berlin.svg',
      alt: 'React Day Berlin',
      width: 32,
      height: 32,
    },
    gradient: 'from-sky-600 to-teal-400',
    specialOffer: {
      title: '15% Discount - Code MEETJS',
      description:
        'Use code MEETJS for 15% off tickets to React Day Berlin 2026',
      link: 'https://ti.to/gitnation/react-day-berlin-2026/discount/MEETJS',
      linkText: 'Get 15% Off',
    },
  },
  {
    name: 'AI Coding Summit Berlin 2026',
    website: 'https://aicodingsummit.com/berlin/',
    description:
      'A new in-person gathering for the European AI developer community — a no-hype, practitioner-led look at how AI-assisted development works at scale.',
    details: [
      'Hybrid format: December 4, 2026 in-person at KOSMOS Berlin (Karl-Marx-Allee 131A) and December 7 remote',
      'Real workflows, repeatable techniques and deep dives into AI coding tools, agents and patterns',
      'Co-located with React Day Berlin 2026',
      'meet.js logo in the partners section on aicodingsummit.com',
      'Mutual promotion on social media',
    ],
    goals: [
      'Sharing practical, production-tested approaches to AI-assisted software development',
      'Connecting European developers working with AI coding tools',
      'Building connections between meet.js members and the international AI developer community',
    ],
    location: 'Berlin, Germany & Online',
    contact: 'https://aicodingsummit.com/berlin/',
    icon: {
      type: 'image',
      src: '/discounts/ai-coding-summit-berlin.svg',
      alt: 'AI Coding Summit',
      width: 32,
      height: 32,
    },
    gradient: 'from-violet-700 to-fuchsia-600',
    specialOffer: {
      title: '15% Discount - Code MEETJS',
      description:
        'Use code MEETJS for 15% off tickets to AI Coding Summit Berlin 2026',
      link: 'https://ti.to/gitnation/ai-coding-summit-berlin-2026/discount/MEETJS',
      linkText: 'Get 15% Off',
    },
  },
  {
    name: 'React Summit 2026',
    website: 'https://reactsummit.com/',
    description:
      "The world's biggest React conference featuring 60+ speakers and thousands of developers, covering everything shaping the React ecosystem right now.",
    details: [
      '60+ world-class speakers including Kitze, Aurora Scharff (Vercel), Dominik Dorfmeister (React Query), Mark Erikson (Redux), Scott Tolinski (Syntax.fm)',
      'Deep dives into AI-Assisted Coding, React Server Components, Full-Stack Architecture, Performance, and Career Growth',
      'Amsterdam boat & walking tours, networking, food trucks, and after-party',
      'Hybrid format: June 12 & 16, 2026 in Amsterdam and online',
      'Social media presence on Bluesky, Twitter (X), Instagram, LinkedIn, and Facebook',
    ],
    goals: [
      'Bringing together the global React community for learning and networking',
      'Showcasing the latest trends and best practices in React development',
      'Providing platform for React experts to share knowledge and experiences',
      'Building connections between React developers worldwide',
    ],
    location: 'Amsterdam, Netherlands & Online',
    contact: 'https://reactsummit.com/',
    icon: {
      type: 'image',
      src: '/discounts/RS_Logo_Vertical_Color.png',
      alt: 'React Summit',
      width: 32,
      height: 32,
    },
    gradient: 'from-blue-600 to-cyan-500',
    specialOffer: {
      title: '10% Discount - Code FRIENDS',
      description:
        "Use code FRIENDS for 10% off tickets to the world's biggest React conference",
      link: 'https://ti.to/gitnation/react-summit-2026/discount/FRIENDS',
      linkText: 'Get 10% Off',
    },
  },
  {
    name: 'Testing Ground Conference 2026',
    website: 'https://testingground.pl/',
    description:
      'Największa polska konferencja łącząca świat jakości oprogramowania - testowanie, cyberbezpieczeństwo i dostępność cyfrowa.',
    details: [
      '05-06 października 2026 w Airport Hotel Okęcie w Warszawie',
      'Trzy ścieżki tematyczne: testowanie oprogramowania, cyberbezpieczeństwo, dostępność cyfrowa',
      '35 topowych ekspertów z całej Polski',
      'Blisko 500 uczestników i ponad 100 firm z różnych sektorów',
      'Ponad 200 partnerów wydarzenia',
      'Widoczność logo meet.js na stronie konferencji i materiałach promocyjnych',
      'Możliwość ustawienia rollupa meet.js podczas konferencji',
    ],
    goals: [
      'Promowanie jakości oprogramowania w społeczności developerskiej',
      'Wzajemna promocja - meet.js promuje konferencję, a TGC promuje meet.js',
      'Ekskluzywny rabat 20% dla społeczności meet.js (standard max 15%)',
      'Dostarczenie wartościowej edukacji z obszaru QA, security i accessibility',
    ],
    location: 'Warszawa, Polska',
    contact: 'kontakt@testingground.pl',
    icon: {
      type: 'lucide',
      name: 'TestTube',
      className: 'h-8 w-8 text-emerald-500',
    },
    gradient: 'from-emerald-500 to-teal-500',
    specialOffer: {
      title: '20% zniżki dla meet.js',
      description:
        'Ekskluzywny rabat 20% dla społeczności meet.js. Skontaktuj się z kontakt@testingground.pl lub zapytaj lokalnego organizatora o kod.',
      link: 'https://testingground.pl/',
      linkText: 'Sprawdź szczegóły',
    },
  },
  {
    name: 'FutureConf 2025',
    website: 'https://futureconf.tech/',
    description:
      'Two-day AI conference in Kraków focused on "AI in Production" with industry experts and practical use cases.',
    details: [
      'Expert talks on ML/AI, security, and practical AI production use cases',
      'Speakers from Hugging Face, Docker, Qdrant, mBank, and AGH University',
      'Networking opportunities with AI professionals and enthusiasts',
      'Workshops and hands-on sessions on AI implementation',
      'Located at International Cultural Centre on Main Square, Kraków',
    ],
    goals: [
      'Advancing AI knowledge and practical implementation',
      'Building connections in the AI and tech community',
      'Sharing real-world AI production experiences',
      'Supporting the growth of AI expertise in Poland',
    ],
    location: 'Kraków, Poland',
    contact: 'https://futureconf.tech/meetjs/',
    icon: { type: 'lucide', name: 'Bot', className: 'h-8 w-8 text-purple-500' },
    gradient: 'from-purple-600 to-blue-600',
    photos: [
      {
        src: 'https://futureconf.tech/assets/rozek.webp',
        alt: 'FutureConf 2024 conference atmosphere',
        caption: 'Conference atmosphere with hundreds of AI enthusiasts',
      },
      {
        src: 'https://futureconf.tech/assets/photobooth/uczestnik2.webp',
        alt: 'Conference speakers at FutureConf',
        caption: 'Industry experts sharing AI knowledge',
      },
      {
        src: 'https://futureconf.tech/assets/photobooth/uczestnik.webp',
        alt: 'Conference attendees networking',
        caption: 'Active networking and knowledge exchange',
      },
      {
        src: 'https://futureconf.tech/assets/ludzie-10.webp',
        alt: 'FutureConf community gathering',
        caption: 'Building the AI community in Poland',
      },
    ],
    specialOffer: {
      title: 'Group Discount System',
      description: 'Up to 50% off through meet.js partnership',
      link: 'https://futureconf.tech/meetjs/',
      linkText: 'Get Group Discount',
    },
  },
  {
    name: 'Młodzi 4IT 2.0',
    website: 'https://www.mlodzi4it.com/',
    description:
      'Educational project focused on digital awareness and safe technology usage for youth and seniors.',
    details: [
      'Free educational workshops in schools, libraries, and cultural centers',
      'Personal data protection and internet privacy education',
      'Responsible AI usage training',
      'Cybercrime prevention (including phone scams and fake messages)',
      'Creating free educational materials (flyers, quizzes, e-books, presentations)',
    ],
    goals: [
      'Building digital awareness among children and seniors',
      'Teaching safe internet usage and data protection',
      'Explaining AI technology and its responsible use',
      'Preventing cybercrime through education',
    ],
    location: 'Bielsko-Biała and surrounding areas',
    contact: 'mlodzi4it@gmail.com',
    icon: {
      type: 'lucide',
      name: 'BookOpen',
      className: 'h-8 w-8 text-blue-500',
    },
    gradient: 'from-blue-500 to-purple-600',
    photos: [
      {
        src: '/partnerships/mlodzi4it-workshop-1.jpg',
        alt: 'Młodzi 4IT workshop with students in classroom',
        caption: 'Educational workshop on digital awareness and cybersecurity',
      },
      {
        src: '/partnerships/mlodzi4it-workshop-2.jpg',
        alt: 'Interactive presentation about AI and technology',
        caption: 'Teaching responsible AI usage to young students',
      },
      {
        src: '/partnerships/mlodzi4it-workshop-3.jpg',
        alt: 'Students participating in cybersecurity training',
        caption: 'Hands-on cybersecurity education session',
      },
      {
        src: '/partnerships/mlodzi4it-workshop-4.jpg',
        alt: 'Group activity during digital literacy workshop',
        caption: 'Interactive learning about internet safety',
      },
      {
        src: '/partnerships/mlodzi4it-workshop-5.jpg',
        alt: 'Młodzi 4IT team presenting educational materials',
        caption: 'Presenting educational materials and resources',
      },
    ],
  },
  {
    name: 'Civil42 – Obrona Cywilna Przyszłości',
    website: 'https://civil42.pl/',
    description:
      'Największe w Polsce wydarzenie łączące technologie Dual Use z realnymi wyzwaniami bezpieczeństwa ludności. Konferencja skupia programistów, elektroników, służby mundurowe, ekspertów cyberbezpieczeństwa i organizacje pozarządowe wokół tematyki obrony cywilnej i odporności społecznej. Patronat Honorowy Kancelarii Prezydenta RP.',
    details: [
      'HACKATHON 11-12.04.2026 – Fermentownia No.2 (Tytonie), Lublin: ponad 24h kodowania systemów wczesnego ostrzegania, aplikacji ratunkowych i analizy OSINT',
      'Tematy hackathonu: łączność, AI, hardware, drony',
      'KONFERENCJA 23.04.2026 – Lubelskie Centrum Konferencyjne, Lublin: spotkanie praktyków ze służb mundurowych, inżynierów i decydentów',
      'Debaty o odporności państwa, schronach i cyberbezpieczeństwie infrastruktury krytycznej',
      'Prezentacja najlepszych rozwiązań opracowanych na hackathonie',
    ],
    goals: [
      'Budowanie odporności społecznej i świadomości obronnej',
      'Tworzenie technologii ratujących życie – systemy wczesnego ostrzegania i aplikacje ratunkowe',
      'Edukacja w zakresie obrony cywilnej i cyberbezpieczeństwa',
      'Integracja środowisk IT, służb mundurowych i organizacji pozarządowych',
    ],
    location: 'Lublin, Polska',
    contact: 'https://civil42.pl/',
    icon: {
      type: 'lucide',
      name: 'Shield',
      className: 'h-8 w-8 text-green-400',
    },
    gradient: 'from-green-700 to-emerald-500',
    specialOffer: {
      title: 'Weź udział w hackathonie',
      description:
        'Zarejestruj się na hackathon (11-12.04.2026) lub konferencję (23.04.2026) w Lublinie.',
      link: 'https://civil42.pl/',
      linkText: 'Zarejestruj się',
    },
  },
  {
    name: 'Women in Tech Summit 2026',
    website: 'https://summit.perspektywy.org/2026/',
    description:
      'Największe wydarzenie technologiczne dla kobiet w Europie – 10-11 czerwca 2026 w Warszawie (EXPO XXI) pod hasłem "Unleash New Energy". meet.js jest oficjalnym Community Partnerem.',
    details: [
      '10 000+ uczestniczek i uczestników, 500+ ekspertów, 100 największych firm technologicznych',
      '150 inspirujących prelegentek i prelegentów z całego świata',
      'Tematy: AI, Robotyka, Biotechnologia, Vibe coding, Przyszłość pracy, Odpowiedzialna AI',
      'Targi kariery, warsztaty, sesje mentoringowe i networking',
      '5 darmowych biletów dla meet.js + pula biletów 50% zniżki dla społeczności',
    ],
    goals: [
      'Wspieranie kobiet w technologii i budowanie inkluzywnej społeczności',
      'Łączenie developerów z ekspertkami i liderkami branży tech',
      'Promowanie różnorodności i innowacji w Polsce i Europie',
      'Wzajemna promocja wydarzeń i inicjatyw społecznościowych',
    ],
    location: 'Warszawa, EXPO XXI',
    contact: 'p.ceglarska@perspektywy.pl',
    icon: { type: 'lucide', name: 'Users', className: 'h-8 w-8 text-pink-500' },
    gradient: 'from-pink-500 to-purple-600',
    specialOffer: {
      title: '50% zniżki – kod MEETJS_SUMMIT',
      description:
        'Użyj kodu MEETJS_SUMMIT przy zakupie biletu. Limit 500 biletów ze zniżką 50%!',
      link: 'https://go.womenintechsummit.pl/buy',
      linkText: 'Kup bilet ze zniżką',
    },
  },
  {
    name: 'Tech Race Summit 2026',
    website:
      'https://techracesummit.com/pl/?utm_source=meetjs-1&utm_medium=media&utm_campaign=tech_race_summit_2026',
    description:
      'Nowa konferencja technologiczna organizowana przez SOFTSWISS (centra rozwoju w Warszawie i Poznaniu). 10 września 2026, Warszawa. meet.js jest oficjalnym patronem medialnym.',
    details: [
      'Eksperci AWS, Google, Oracle, Cloudflare, Fastly, Gcore, ScyllaDB i innych globalnych firm na jednej scenie',
      'Keynote: Andrey Doronichev — były lider Google, założyciel Optic',
      'Trzy ścieżki: Vision Track, Solution Track, Experiment Track',
      'Tematy: AI, infrastruktura IT, cyberbezpieczeństwo, strategia technologiczna, nowoczesne systemy cyfrowe',
      'Oczekiwanych ~1000 uczestników',
    ],
    goals: [
      'Łączenie liderów technologicznych i inżynierów budujących systemy na dużą skalę',
      'Dzielenie się praktyczną wiedzą o infrastrukturze i architekturze systemów',
      'Promocja Polski jako centrum innowacji technologicznych w Europie',
      'Wzajemna promocja wydarzeń i inicjatyw społeczności tech',
    ],
    location: 'Warszawa, Polska',
    contact:
      'https://techracesummit.com/pl/?utm_source=meetjs-1&utm_medium=media&utm_campaign=tech_race_summit_2026',
    icon: {
      type: 'image',
      src: '/partners/tech-race_vert_color on black_small_no descr.svg',
      alt: 'Tech Race Summit',
      width: 48,
      height: 48,
    },
    gradient: 'from-gray-900 to-gray-800',
    specialOffer: {
      title: '15% zniżki dla meet.js',
      description:
        'Użyj dedykowanego linku lub kodu meetjs_15, aby otrzymać 15% zniżki na bilet na Tech Race Summit 2026.',
      link: 'https://fienta.com/tech-race-summit/discount/meetjs_15',
      linkText: 'Odbierz 15% zniżki',
    },
  },
  {
    name: 'HackYeah 2025',
    website: 'https://hackyeah.pl/',
    description:
      "Europe's largest in-person hackathon bringing together hundreds of programmers, designers, and tech enthusiasts for 24 hours of coding and innovation.",
    details: [
      '24-hour hackathon with challenges in biohacking, travel, defense, and real-world solutions',
      'Parallel tech conference with IT experts and industry leaders',
      'Mentorship support available on-site and via Discord',
      'Teams of up to 6 people or individual participation welcome',
      'Located at TAURON Arena Kraków with full facilities',
    ],
    goals: [
      'Fostering innovation and creative problem-solving',
      'Building connections between developers, designers, and tech enthusiasts',
      'Providing platform for rapid prototyping and idea validation',
      "Supporting the growth of Poland's tech ecosystem",
    ],
    location: 'Kraków, Poland',
    contact: 'https://hackyeah.pl/',
    icon: {
      type: 'lucide',
      name: 'Code',
      className: 'h-8 w-8 text-orange-500',
    },
    gradient: 'from-orange-600 to-pink-600',
    specialOffer: {
      title: 'Free Participation',
      description: 'Completely free to participate - just register early!',
      link: 'https://hackyeah.pl/',
      linkText: 'Register Now',
    },
  },
];
