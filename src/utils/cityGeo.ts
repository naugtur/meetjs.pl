import { CITIES, UNMAPPED_CITY_PAGES } from '../content/cities';

export interface GeoCity {
  name: string;
  href: string;
  lat: number;
  lng: number;
  status: 'active' | 'paused' | 'coming-soon' | 'new' | 'unmapped';
}

export const GEO_CITIES: GeoCity[] = [
  ...CITIES.flatMap((city) =>
    city.geo
      ? [
          {
            name: city.name,
            href: city.href,
            lat: city.geo.lat,
            lng: city.geo.lng,
            status: city.status,
          },
        ]
      : [],
  ),
  ...UNMAPPED_CITY_PAGES.map((city) => ({
    ...city,
    status: 'unmapped' as const,
  })),
];

const toRadians = (deg: number) => (deg * Math.PI) / 180;

export const distanceKm = (
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number,
) => {
  const dLat = toRadians(lat2 - lat1);
  const dLng = toRadians(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(a));
};

export const findNearestCity = (lat: number, lng: number) =>
  GEO_CITIES.reduce((best, candidate) =>
    distanceKm(lat, lng, candidate.lat, candidate.lng) <
    distanceKm(lat, lng, best.lat, best.lng)
      ? candidate
      : best,
  );

export const findNearestCities = (lat: number, lng: number, limit = 3) =>
  GEO_CITIES.map((city) => ({
    city,
    distanceKm: Math.round(distanceKm(lat, lng, city.lat, city.lng)),
  }))
    .sort((a, b) => a.distanceKm - b.distanceKm)
    .slice(0, Math.max(1, limit));
