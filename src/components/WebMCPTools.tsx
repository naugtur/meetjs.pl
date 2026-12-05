'use client';

import { useRouter } from 'next/navigation';
import type { Route } from 'next';
import { setLanguage } from '@/tolgee/language';
import { ALL_LANGUAGES } from '@/tolgee/shared';
import { useWebMCPTool } from '@/hooks/useWebMCPTool';
import { createTextToolResult } from '@/lib/webmcp';
import { GEO_CITIES, findNearestCities } from '@/utils/cityGeo';

export type WebMCPDiscountCategory = 'events' | 'software' | 'learning';

export interface WebMCPDiscountItem {
  id: string;
  name: string;
  category: WebMCPDiscountCategory;
  message: string;
  description?: string;
  country?: string;
  city?: string;
  discountCode?: string;
  ticketLink: string;
  eventLink?: string;
  expiresAt: string;
  workshopDescription?: string;
  workshopDiscountCode?: string;
  workshopLink?: string;
}

interface WebMCPToolsProps {
  activeDiscounts: WebMCPDiscountItem[];
  currentLanguage: string;
}

const STATIC_ROUTES = new Set<string>([
  '/',
  '/about',
  '/brand',
  '/community',
  '/community-partnerships',
  '/discounts',
  '/events',
  '/how-to-become-an-organizer',
  '/how-to-become-an-organizer/tools',
  '/media',
  '/open-source',
  '/organizers',
  '/passport',
  '/speakers',
  '/videos',
  '/30-years-of-javascript',
]);

const CITY_ROUTES = new Set<string>(GEO_CITIES.map((city) => city.href));

const isAllowedInternalPath = (rawPath: string): boolean => {
  if (!rawPath.startsWith('/') || rawPath.startsWith('//')) {
    return false;
  }

  try {
    const parsed = new URL(rawPath, 'https://meetjs.pl');
    if (parsed.origin !== 'https://meetjs.pl') {
      return false;
    }

    const pathname =
      parsed.pathname.length > 1 && parsed.pathname.endsWith('/')
        ? parsed.pathname.slice(0, -1)
        : parsed.pathname;

    return (
      STATIC_ROUTES.has(pathname) ||
      CITY_ROUTES.has(pathname) ||
      /^\/passport\/[a-z0-9-]+$/i.test(pathname)
    );
  } catch {
    return false;
  }
};

export const WebMCPTools = ({
  activeDiscounts,
  currentLanguage,
}: WebMCPToolsProps) => {
  const router = useRouter();

  useWebMCPTool<{ status?: string }>({
    name: 'list_cities',
    title: 'List meet.js Cities',
    description:
      'List meet.js JavaScript community chapters in Poland, including their activity status, page URL, and coordinates. Optionally filter by status.',
    inputSchema: {
      type: 'object',
      properties: {
        status: {
          type: 'string',
          description:
            'Optional chapter status filter (active, new, paused, coming-soon, or unmapped).',
          enum: ['active', 'new', 'paused', 'coming-soon', 'unmapped'],
        },
      },
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: true,
      idempotentHint: true,
    },
    execute: ({ status }) => {
      const cities = status
        ? GEO_CITIES.filter((city) => city.status === status)
        : GEO_CITIES;

      return createTextToolResult({
        count: cities.length,
        cities: cities.map((city) => ({
          name: city.name,
          status: city.status,
          url: city.href,
          geo: { lat: city.lat, lng: city.lng },
        })),
      });
    },
  });

  useWebMCPTool<{ latitude: number; longitude: number; limit?: number }>({
    name: 'find_nearest_city',
    title: 'Find Nearest meet.js City',
    description:
      'Find the closest meet.js local chapter in Poland to the given geographic coordinates (latitude and longitude).',
    inputSchema: {
      type: 'object',
      properties: {
        latitude: {
          type: 'number',
          description:
            'Latitude in decimal degrees (e.g., 52.2297 for Warsaw).',
          minimum: -90,
          maximum: 90,
        },
        longitude: {
          type: 'number',
          description:
            'Longitude in decimal degrees (e.g., 21.0122 for Warsaw).',
          minimum: -180,
          maximum: 180,
        },
        limit: {
          type: 'integer',
          description:
            'Maximum number of nearest cities to return (defaults to 3, max 10).',
          minimum: 1,
          maximum: 10,
        },
      },
      required: ['latitude', 'longitude'],
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: true,
      idempotentHint: true,
    },
    execute: ({ latitude, longitude, limit = 3 }) => {
      if (
        typeof latitude !== 'number' ||
        typeof longitude !== 'number' ||
        Number.isNaN(latitude) ||
        Number.isNaN(longitude)
      ) {
        return createTextToolResult(
          { error: 'Valid numeric latitude and longitude are required.' },
          true,
        );
      }

      const clampedLimit = Math.min(Math.max(1, Math.trunc(limit)), 10);
      const nearest = findNearestCities(latitude, longitude, clampedLimit);

      return createTextToolResult({
        nearest: nearest[0]
          ? {
              name: nearest[0].city.name,
              url: nearest[0].city.href,
              status: nearest[0].city.status,
              distanceKm: nearest[0].distanceKm,
            }
          : null,
        candidates: nearest.map(({ city, distanceKm }) => ({
          name: city.name,
          url: city.href,
          status: city.status,
          distanceKm,
        })),
      });
    },
  });

  useWebMCPTool<{ category?: string; country?: string }>({
    name: 'get_discounts',
    title: 'Get Community Discounts',
    description:
      'Return active meet.js community discounts and partner offers across conferences/events, software tools, and learning resources, including promo codes and ticket links.',
    inputSchema: {
      type: 'object',
      properties: {
        category: {
          type: 'string',
          description:
            'Filter by discount category: all (default), events, software, or learning.',
          enum: ['all', 'events', 'software', 'learning'],
        },
        country: {
          type: 'string',
          description:
            'Optional case-insensitive country filter for conference/event discounts (e.g., Poland, Germany, Netherlands).',
        },
      },
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: true,
      idempotentHint: true,
    },
    execute: ({ category = 'all', country }) => {
      const normalizedCountry = country?.trim().toLowerCase();

      const filtered = activeDiscounts.filter((discount) => {
        if (category !== 'all' && discount.category !== category) {
          return false;
        }
        if (normalizedCountry) {
          return (
            discount.country?.toLowerCase().includes(normalizedCountry) ?? false
          );
        }
        return true;
      });

      return createTextToolResult({
        count: filtered.length,
        discounts: filtered,
      });
    },
  });

  useWebMCPTool<{ path: string }>({
    name: 'navigate_to_page',
    title: 'Navigate on meetjs.pl',
    description:
      'Navigate the browser to a page on meetjs.pl, such as /events, /events?city=Warszawa, /speakers, /discounts, /passport, /about, /organizers, or a city page like /warszawa, /krakow, /poznan.',
    inputSchema: {
      type: 'object',
      properties: {
        path: {
          type: 'string',
          description:
            'Relative path on meetjs.pl starting with "/" (e.g., "/events", "/events?city=Kraków", "/speakers", "/discounts", "/poznan").',
        },
      },
      required: ['path'],
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: false,
      idempotentHint: true,
    },
    execute: ({ path }) => {
      const trimmedPath = typeof path === 'string' ? path.trim() : '';
      if (!isAllowedInternalPath(trimmedPath)) {
        return createTextToolResult(
          {
            error: `Unsupported or invalid meetjs.pl route: "${trimmedPath}". Use a known relative path such as /events, /speakers, /discounts, /passport, /about, or a city route like /warszawa.`,
          },
          true,
        );
      }

      router.push(trimmedPath as Route);

      return createTextToolResult({
        navigatedTo: trimmedPath,
      });
    },
  });

  useWebMCPTool<{ locale: string }>({
    name: 'switch_language',
    title: 'Switch Website Language',
    description:
      'Switch the meetjs.pl interface language between English ("en") and Polish ("pl").',
    inputSchema: {
      type: 'object',
      properties: {
        locale: {
          type: 'string',
          description: 'Target language code: "en" (English) or "pl" (Polski).',
          enum: [...ALL_LANGUAGES],
        },
      },
      required: ['locale'],
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: false,
      idempotentHint: true,
    },
    execute: async ({ locale }) => {
      if (!ALL_LANGUAGES.includes(locale)) {
        return createTextToolResult(
          {
            error: `Unsupported locale "${locale}". Supported values: ${ALL_LANGUAGES.join(', ')}.`,
          },
          true,
        );
      }

      if (locale === currentLanguage) {
        return createTextToolResult({
          locale,
          changed: false,
          message: `Website language is already set to "${locale}".`,
        });
      }

      await setLanguage(locale);
      window.setTimeout(() => {
        window.location.reload();
      }, 50);

      return createTextToolResult({
        locale,
        changed: true,
        message: `Language switched to "${locale}". Reloading page to apply translations.`,
      });
    },
  });

  return null;
};
