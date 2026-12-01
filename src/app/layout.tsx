import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Montserrat } from 'next/font/google';
import './globals.css';
import type { ReactNode } from 'react';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { SchemaMarkup } from '@/components/SchemaMarkup';
import {
  WebMCPTools,
  type WebMCPDiscountCategory,
  type WebMCPDiscountItem,
} from '@/components/WebMCPTools';
import { eventsDiscounts } from '@/content/events-discounts';
import { softwareDiscounts } from '@/content/software-discounts';
import { learningDiscounts } from '@/content/learning-discounts';
import { isPromoExpired } from '@/utils/promos';
import type { Promo } from '@/types/promo';
import { env } from '@/env';
import { TolgeeNextProvider } from '@/tolgee/client';
import { getTolgee } from '@/tolgee/server';
import { getLanguage } from '@/tolgee/language';

const serializeActiveDiscounts = (
  promos: Promo[],
  category: WebMCPDiscountCategory,
): WebMCPDiscountItem[] =>
  promos
    .filter((promo) => !isPromoExpired(promo))
    .map((promo) => ({
      id: promo.id,
      name: promo.name,
      category,
      message: promo.message,
      ...(promo.description ? { description: promo.description } : {}),
      ...(promo.country ? { country: promo.country } : {}),
      ...(promo.city ? { city: promo.city } : {}),
      ...(promo.discountCode ? { discountCode: promo.discountCode } : {}),
      ticketLink: promo.ticketLink,
      ...(promo.eventLink ? { eventLink: promo.eventLink } : {}),
      expiresAt: promo.expiresAt,
      ...(promo.workshopDescription
        ? { workshopDescription: promo.workshopDescription }
        : {}),
      ...(promo.workshopDiscountCode
        ? { workshopDiscountCode: promo.workshopDiscountCode }
        : {}),
      ...(promo.workshopLink ? { workshopLink: promo.workshopLink } : {}),
    }));

const montserrat = Montserrat({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-montserrat',
});

export const metadata: Metadata = {
  metadataBase: new URL(env.SITE_URL),
  title: 'meet.js - JavaScript Meetups in Poland',
  description:
    'Join the largest JavaScript community in Poland. Regular meetups, expert talks, networking opportunities and knowledge sharing.',
  applicationName: 'meet.js',
  keywords: [
    'JavaScript',
    'meetup',
    'Poland',
    'programming',
    'web development',
    'tech events',
  ],
  authors: [{ name: 'meet.js community' }],
  creator: 'meet.js',
  publisher: 'meet.js',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/favicon.ico',
  },
  openGraph: {
    title: 'meet.js - JavaScript Meetups in Poland',
    description:
      'Join the largest JavaScript community in Poland. Regular meetups, expert talks, networking opportunities and knowledge sharing.',
    type: 'website',
    locale: 'en_US',
    url: env.SITE_URL,
    siteName: 'meet.js',
    images: [
      {
        url: `${env.SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'meet.js | JavaScript meetups in Poland',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@meetjs',
    creator: '@meetjs',
    title: 'meet.js - JavaScript Meetups in Poland',
    description:
      'Join the largest JavaScript community in Poland. Regular meetups, expert talks, networking opportunities and knowledge sharing.',
    images: [
      {
        url: `${env.SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'meet.js | JavaScript meetups in Poland',
      },
    ],
  },
  alternates: {
    canonical: env.SITE_URL,
  },
  category: 'technology',
};

const RootLayout = async ({
  children,
}: Readonly<{
  children: ReactNode;
}>) => {
  const locale = await getLanguage();
  const tolgee = await getTolgee();

  // serializable data that are passed to client components
  const staticData = await tolgee.loadRequired();
  const activeDiscounts: WebMCPDiscountItem[] = [
    ...serializeActiveDiscounts(eventsDiscounts, 'events'),
    ...serializeActiveDiscounts(softwareDiscounts, 'software'),
    ...serializeActiveDiscounts(learningDiscounts, 'learning'),
  ];

  return (
    <html
      lang={locale}
      className={`${montserrat.variable} scroll-smooth`}
      data-scroll-behavior="smooth"
    >
      {env.WEBMCP_ORIGIN_TRIAL_TOKEN ? (
        <head>
          <meta
            httpEquiv="origin-trial"
            content={env.WEBMCP_ORIGIN_TRIAL_TOKEN}
          />
        </head>
      ) : null}
      <body>
        <TolgeeNextProvider language={locale} staticData={staticData}>
          <Navigation />
          {children}
          <Footer />
        </TolgeeNextProvider>
        <WebMCPTools
          activeDiscounts={activeDiscounts}
          currentLanguage={locale}
        />
        <Analytics />
        <SpeedInsights />
        <SchemaMarkup />
      </body>
    </html>
  );
};

export default RootLayout;
