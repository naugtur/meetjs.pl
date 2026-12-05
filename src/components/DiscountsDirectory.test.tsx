import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { describe, it, expect, afterEach } from 'vitest';
import { DiscountsDirectory } from './DiscountsDirectory';
import type { Promo } from '@/types/promo';

const eventPromo: Promo = {
  id: 'react-day-berlin-2026',
  name: 'React Day Berlin 2026',
  message: '10% off with code FRIENDS!',
  cta: '👉 Get 10% Off',
  ticketLink: 'https://ti.to/gitnation/react-day-berlin-2026/discount/FRIENDS',
  expiresAt: '2026-12-07T23:59:59Z',
  description: 'A hybrid React conference in Berlin.',
  gradient: 'bg-sky-600',
  city: 'Berlin',
  country: 'Germany',
  discountCode: 'FRIENDS',
};

const softwarePromo: Promo = {
  id: 'e2e-2026',
  name: 'e2e (formerly TesterArmy)',
  message: 'Earn free test runs!',
  cta: '🧪 Earn Free Runs',
  ticketLink: 'https://tester.army/sign-up?ref=abc',
  expiresAt: '2027-01-15T23:59:59Z',
  description: 'Open source TypeScript testing framework.',
  gradient: 'bg-blue-600',
};

const learningPromo: Promo = {
  id: 'aiforui-2026',
  name: 'AI for UI',
  message: '40% off in Poland with code B7C1LR2W!',
  cta: '🎨 Get 40% Off',
  ticketLink: 'https://aiforui.dev/',
  expiresAt: '2026-12-31T23:59:59Z',
  description: 'Course by Emil Kowalski.',
  gradient: 'bg-indigo-600',
  discountCode: 'B7C1LR2W',
};

const defaultLabels = {
  eventsTitle: 'Events & Conferences',
  softwareTitle: 'Software & Tools',
  learningTitle: 'Courses & Learning',
  emptyEventsTitle: 'No events',
  emptyEventsDescription: 'Check back soon',
  emptySoftwareTitle: 'No software',
  emptySoftwareDescription: 'Check back soon',
  emptyLearningTitle: 'No learning',
  emptyLearningDescription: 'Check back soon',
};

describe('DiscountsDirectory', () => {
  const nowMs = new Date('2026-12-05T12:00:00Z').getTime();

  afterEach(() => {
    cleanup();
  });

  it('renders all active deals across categories by default', () => {
    render(
      <DiscountsDirectory
        events={[eventPromo]}
        software={[softwarePromo]}
        learning={[learningPromo]}
        nowMs={nowMs}
        labels={defaultLabels}
      />,
    );

    expect(screen.getByText('React Day Berlin 2026')).toBeInTheDocument();
    expect(screen.getByText('e2e (formerly TesterArmy)')).toBeInTheDocument();
    expect(screen.getByText('AI for UI')).toBeInTheDocument();
  });

  it('filters by category tab', () => {
    render(
      <DiscountsDirectory
        events={[eventPromo]}
        software={[softwarePromo]}
        learning={[learningPromo]}
        nowMs={nowMs}
        labels={defaultLabels}
      />,
    );

    fireEvent.click(
      screen.getByRole('button', { name: /Courses & Learning/i }),
    );

    expect(screen.getByText('AI for UI')).toBeInTheDocument();
    expect(screen.queryByText('React Day Berlin 2026')).not.toBeInTheDocument();
    expect(
      screen.queryByText('e2e (formerly TesterArmy)'),
    ).not.toBeInTheDocument();
  });

  it('filters by promo codes only toggle', () => {
    render(
      <DiscountsDirectory
        events={[eventPromo]}
        software={[softwarePromo]}
        learning={[learningPromo]}
        nowMs={nowMs}
        labels={defaultLabels}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: /Promo codes only/i }));

    expect(screen.getByText('React Day Berlin 2026')).toBeInTheDocument();
    expect(screen.getByText('AI for UI')).toBeInTheDocument();
    expect(
      screen.queryByText('e2e (formerly TesterArmy)'),
    ).not.toBeInTheDocument();
  });

  it('searches by city, name, or code and allows resetting filters', () => {
    render(
      <DiscountsDirectory
        events={[eventPromo]}
        software={[softwarePromo]}
        learning={[learningPromo]}
        nowMs={nowMs}
        labels={defaultLabels}
      />,
    );

    const searchInput = screen.getByRole('searchbox');
    fireEvent.change(searchInput, { target: { value: 'Berlin' } });

    expect(screen.getByText('React Day Berlin 2026')).toBeInTheDocument();
    expect(screen.queryByText('AI for UI')).not.toBeInTheDocument();

    fireEvent.change(searchInput, { target: { value: 'nonexistent-xyz' } });
    expect(screen.getByText('No matching discounts found')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Reset filters/i }));
    expect(screen.getByText('AI for UI')).toBeInTheDocument();
  });
});
