import {
  render,
  screen,
  fireEvent,
  cleanup,
  waitFor,
} from '@testing-library/react';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { PromoListItem } from './PromoListItem';
import type { Promo } from '@/types/promo';

const basePromo: Promo = {
  id: 'cyberfolks-2026',
  name: 'cyber_Folks',
  message: '20% off hosting & domains — support meet.js!',
  cta: '🌐 Get 20% Off',
  ticketLink: 'https://cyberfolks.pl/?ref=MEETJS',
  eventLink: 'https://cyberfolks.pl/',
  expiresAt: '2026-12-07T23:59:59Z',
  description: 'Buy a domain or hosting at cyber_Folks with code MEETJS.',
  gradient: 'bg-[#FFCC00]',
  discountCode: 'MEETJS',
};

describe('PromoListItem', () => {
  const nowMs = new Date('2026-12-05T12:00:00Z').getTime();
  const writeText = vi.fn().mockResolvedValue(undefined);

  beforeEach(() => {
    writeText.mockClear();
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });
  });

  afterEach(() => {
    cleanup();
  });

  it('renders discount badge, urgency label, and deep-link id', () => {
    const { container } = render(
      <PromoListItem promo={basePromo} variant="software" nowMs={nowMs} />,
    );

    expect(container.querySelector('#cyberfolks-2026')).toBeTruthy();
    expect(screen.getByText('20% OFF')).toBeInTheDocument();
    expect(screen.getByText(/Expires in 3 days/i)).toBeInTheDocument();
  });

  it('copies discount code with visible feedback when clicked', async () => {
    render(
      <PromoListItem promo={basePromo} variant="software" nowMs={nowMs} />,
    );

    const copyBtn = screen.getByRole('button', {
      name: /Copy discount code MEETJS/i,
    });
    fireEvent.click(copyBtn);

    expect(writeText).toHaveBeenCalledWith('MEETJS');
    await waitFor(() => {
      expect(screen.getByText('Copied!')).toBeInTheDocument();
    });
  });

  it('copies discount code when clicking primary CTA', async () => {
    render(
      <PromoListItem promo={basePromo} variant="software" nowMs={nowMs} />,
    );

    const ctaLink = screen.getByRole('link', { name: /Get 20% Off/i });
    fireEvent.click(ctaLink);

    expect(writeText).toHaveBeenCalledWith('MEETJS');
    await waitFor(() => {
      expect(screen.getByText('Copied!')).toBeInTheDocument();
    });
  });

  it('toggles accessible details disclosure', () => {
    render(
      <PromoListItem promo={basePromo} variant="software" nowMs={nowMs} />,
    );

    const toggleBtn = screen.getByRole('button', {
      name: /Full details & how to redeem/i,
    });
    expect(toggleBtn).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(toggleBtn);
    expect(toggleBtn).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText(/Hide details/i)).toBeInTheDocument();
  });

  it('hides details toggle when no description or eventLink is present', () => {
    render(
      <PromoListItem
        promo={{ ...basePromo, description: undefined, eventLink: undefined }}
        variant="software"
        nowMs={nowMs}
      />,
    );

    expect(
      screen.queryByRole('button', { name: /Full details & how to redeem/i }),
    ).not.toBeInTheDocument();
  });
});
