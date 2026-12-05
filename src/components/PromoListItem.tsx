'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { Promo } from '@/types/promo';
import {
  Calendar,
  MapPin,
  ChevronDown,
  ExternalLink,
  Copy,
  Check,
  Clock,
  Sparkles,
  Link2,
} from 'lucide-react';
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard';
import {
  extractDiscountBadge,
  getExpiryInfo,
  getRedemptionType,
  type PromoCategory,
} from '@/utils/promoUtils';
import WorkshopInfo from './WorkshopInfo';

interface PromoListItemProps {
  promo: Promo;
  variant: PromoCategory;
  nowMs: number;
  showDescriptionPreview?: boolean;
}

type VariantStyle = {
  iconBg: string;
  defaultIcon: string;
  ctaGradient: string;
  badgeClasses: string;
  codeBorder: string;
};

const variantStyles: Record<PromoCategory, VariantStyle> = {
  event: {
    iconBg: 'bg-gradient-to-br from-purple-500 to-pink-600',
    defaultIcon: '🎟️',
    ctaGradient:
      'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700',
    badgeClasses: 'bg-purple-100 text-purple-800 border-purple-200',
    codeBorder:
      'border-purple-300 bg-purple-50/70 text-purple-900 hover:bg-purple-100',
  },
  software: {
    iconBg: 'bg-gradient-to-br from-indigo-500 to-purple-600',
    defaultIcon: '🖥️',
    ctaGradient:
      'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700',
    badgeClasses: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    codeBorder:
      'border-indigo-300 bg-indigo-50/70 text-indigo-900 hover:bg-indigo-100',
  },
  learning: {
    iconBg: 'bg-gradient-to-br from-green-600 to-teal-600',
    defaultIcon: '📚',
    ctaGradient:
      'bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700',
    badgeClasses: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    codeBorder:
      'border-emerald-300 bg-emerald-50/70 text-emerald-900 hover:bg-emerald-100',
  },
};

export function PromoListItem({
  promo,
  variant,
  nowMs,
  showDescriptionPreview = true,
}: PromoListItemProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const { copied, copyToClipboard } = useCopyToClipboard();
  const { copied: linkCopied, copyToClipboard: copyLink } =
    useCopyToClipboard();

  const styles = variantStyles[variant];
  const discountBadge = extractDiscountBadge(promo);
  const redemptionType = getRedemptionType(promo);
  const expiry = getExpiryInfo(promo.expiresAt, nowMs);
  const hasDetails = Boolean(
    promo.description || promo.eventLink || promo.workshopDescription,
  );
  const detailsId = `promo-details-${promo.id}`;

  const handleCopyCode = () => {
    if (promo.discountCode) {
      void copyToClipboard(promo.discountCode);
    }
  };

  const handleCtaClick = () => {
    if (promo.discountCode) {
      void copyToClipboard(promo.discountCode);
    }
  };

  const handleShareLink = () => {
    if (typeof window !== 'undefined') {
      const url = `${window.location.origin}${window.location.pathname}#${promo.id}`;
      void copyLink(url);
    }
  };

  return (
    <article
      id={promo.id}
      className={`scroll-mt-24 rounded-xl border border-gray-200 bg-white shadow-sm transition-all hover:border-gray-300 hover:shadow-md ${
        isExpanded ? 'ring-1 ring-gray-300' : ''
      }`}
    >
      <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-start sm:justify-between sm:p-5">
        {/* Left: Logo + Info */}
        <div className="flex min-w-0 flex-1 items-start gap-3.5">
          {promo.image ? (
            <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-lg border border-gray-200 bg-white p-1">
              <Image
                src={promo.image}
                alt={`${promo.name} logo`}
                fill
                sizes="48px"
                className="object-contain p-1"
              />
            </div>
          ) : (
            <div
              className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg text-xl text-white ${styles.iconBg}`}
              aria-hidden="true"
            >
              {promo.icon || styles.defaultIcon}
            </div>
          )}

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-semibold text-gray-900">
                {promo.name}
              </h3>
              {discountBadge && (
                <span
                  className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-bold tracking-wide ${styles.badgeClasses}`}
                >
                  {discountBadge}
                </span>
              )}
            </div>

            <p className="mt-0.5 text-sm font-medium text-gray-700">
              {promo.message}
            </p>

            {/* Visible SEO-friendly description preview when collapsed */}
            {showDescriptionPreview && promo.description && !isExpanded && (
              <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-gray-500">
                {promo.description}
              </p>
            )}

            {/* Metadata row */}
            <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500">
              {expiry.isExpiringSoon ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 font-medium text-amber-800 ring-1 ring-inset ring-amber-200">
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  {expiry.daysLeft <= 1
                    ? 'Expires today'
                    : `Expires in ${expiry.daysLeft} days`}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  Valid until {expiry.formattedDate}
                </span>
              )}

              {promo.city && variant === 'event' && (
                <span
                  className="inline-flex items-center gap-1"
                  title={
                    promo.country
                      ? `${promo.city}, ${promo.country}`
                      : promo.city
                  }
                >
                  <MapPin
                    className="h-3.5 w-3.5 flex-shrink-0"
                    aria-hidden="true"
                  />
                  <span>{promo.city}</span>
                </span>
              )}

              <button
                type="button"
                onClick={handleShareLink}
                aria-label={`Copy direct link to ${promo.name} discount`}
                className="inline-flex items-center gap-1 text-gray-400 transition-colors hover:text-gray-700"
              >
                {linkCopied ? (
                  <>
                    <Check
                      className="h-3.5 w-3.5 text-emerald-600"
                      aria-hidden="true"
                    />
                    <span className="text-emerald-700">Link copied</span>
                  </>
                ) : (
                  <>
                    <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Share</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Right: Code-first action zone */}
        <div className="flex flex-col gap-2 sm:w-48 sm:flex-shrink-0">
          {promo.discountCode ? (
            <button
              type="button"
              onClick={handleCopyCode}
              aria-label={`Copy discount code ${promo.discountCode} for ${promo.name}`}
              className={`group flex w-full items-center justify-between gap-2 rounded-lg border-2 border-dashed px-3 py-1.5 font-mono text-sm font-bold transition-colors ${
                copied
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                  : styles.codeBorder
              }`}
            >
              <span className="truncate">{promo.discountCode}</span>
              <span className="inline-flex flex-shrink-0 items-center gap-1 font-sans text-xs font-medium">
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy
                      className="h-3.5 w-3.5 opacity-70 transition-opacity group-hover:opacity-100"
                      aria-hidden="true"
                    />
                    Copy
                  </>
                )}
              </span>
            </button>
          ) : (
            <div className="flex items-center justify-center gap-1.5 rounded-lg border border-gray-200 bg-gray-50 px-2.5 py-1.5 text-xs font-medium text-gray-600">
              <Sparkles
                className="h-3.5 w-3.5 text-gray-500"
                aria-hidden="true"
              />
              {redemptionType === 'ppp'
                ? 'Regional pricing (Poland)'
                : redemptionType === 'auto-applied'
                  ? 'Auto-applied via link'
                  : 'No code needed'}
            </div>
          )}

          {promo.ticketLink ? (
            <a
              href={promo.ticketLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleCtaClick}
              className={`inline-flex w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 py-2 text-center text-sm font-semibold text-white shadow-sm transition-all ${styles.ctaGradient}`}
            >
              <span>{promo.cta}</span>
            </a>
          ) : (
            <span className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-lg bg-gray-100 px-3.5 py-2 text-sm font-medium text-gray-500">
              {promo.cta}
            </span>
          )}
        </div>
      </div>

      {/* Expandable full details */}
      {hasDetails && (
        <>
          <div
            id={detailsId}
            className={`overflow-hidden transition-all duration-200 ${
              isExpanded ? 'max-h-[32rem] opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            <div className="border-t border-gray-100 bg-gray-50/60 px-4 py-4 sm:px-5">
              {promo.description && (
                <p className="text-sm leading-relaxed text-gray-700">
                  {promo.description}
                </p>
              )}

              {variant === 'event' && (
                <div className="mt-3">
                  <WorkshopInfo
                    workshopDescription={promo.workshopDescription}
                    workshopDiscountCode={promo.workshopDiscountCode}
                    workshopLink={promo.workshopLink}
                  />
                </div>
              )}

              {promo.eventLink && (
                <a
                  href={promo.eventLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 transition-colors hover:text-gray-900"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  Visit official website
                </a>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            aria-expanded={isExpanded}
            aria-controls={detailsId}
            className="flex w-full items-center justify-center gap-1.5 border-t border-gray-100 py-2 text-xs font-medium text-gray-500 transition-colors hover:bg-gray-50 hover:text-gray-700"
          >
            <span>
              {isExpanded ? 'Hide details' : 'Full details & how to redeem'}
            </span>
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-200 ${
                isExpanded ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>
        </>
      )}
    </article>
  );
}
