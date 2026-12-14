import { renderSuspended } from '@nuxt/test-utils/runtime';
import { cleanup, fireEvent, screen } from '@testing-library/vue';
import { afterEach, describe, expect, it } from 'vitest';
import type { SpeakerType } from '~~/src/types/speaker';
import SpeakersDirectory from './SpeakersDirectory.vue';

const speakers: SpeakerType[] = [
  {
    id: 1,
    name: 'Adrian',
    surname: 'Romański',
    slug: 'adrian-romanski',
    events_count: 10,
    url: 'https://crossweb.pl/speaker/adrian',
  },
  {
    id: 2,
    name: 'Zbyszek',
    surname: 'Tenerowicz',
    slug: 'zbyszek-tenerowicz',
    events_count: 12,
    url: 'https://crossweb.pl/speaker/zbyszek',
  },
  {
    id: 3,
    name: 'Anna',
    surname: 'Łukasik',
    slug: 'anna-lukasik',
    events_count: 4,
    url: 'https://crossweb.pl/speaker/anna',
  },
];

const renderDirectory = () =>
  renderSuspended(SpeakersDirectory, { props: { speakers } });

const names = () =>
  screen
    .queryAllByRole('heading', { level: 2 })
    .map((heading) => heading.textContent?.trim());

// Texts are matched by regex: in tests Tolgee appends invisible in-context
// editing markers to translations
const search = (value: string) =>
  fireEvent.update(screen.getByLabelText(/^Search speakers/), value);

describe('SpeakersDirectory', () => {
  afterEach(() => {
    cleanup();
  });

  it('sorts by most talks by default and disambiguates profile links', async () => {
    await renderDirectory();

    expect(names()).toEqual([
      'Zbyszek Tenerowicz',
      'Adrian Romański',
      'Anna Łukasik',
    ]);
    expect(
      screen.getByRole('link', {
        name: /^View profile on Crossweb.* — Adrian Romański$/,
      }),
    ).toHaveAttribute('href', 'https://crossweb.pl/speaker/adrian');
    expect(screen.getByRole('status')).toHaveTextContent(
      /^Showing 3 of 3 speakers.* — Most talks/,
    );
  });

  it('filters diacritic-insensitively and clears the search', async () => {
    await renderDirectory();

    await search('romanski');
    expect(names()).toEqual(['Adrian Romański']);
    expect(screen.getByText(/^Showing 1 of 3 speakers/)).toBeInTheDocument();

    // Polish ł matches a plain l
    await search('lukasik');
    expect(names()).toEqual(['Anna Łukasik']);

    await fireEvent.click(
      screen.getByRole('button', { name: /^Clear search/ }),
    );
    expect(names()).toHaveLength(3);
  });

  it('reorders speakers when the sort order changes', async () => {
    await renderDirectory();
    const sortSelect = screen.getByLabelText(/^Sort by/);

    await fireEvent.update(sortSelect, 'name_asc');
    expect(names()).toEqual([
      'Adrian Romański',
      'Anna Łukasik',
      'Zbyszek Tenerowicz',
    ]);

    await fireEvent.update(sortSelect, 'name_desc');
    expect(names()).toEqual([
      'Zbyszek Tenerowicz',
      'Anna Łukasik',
      'Adrian Romański',
    ]);
  });

  it('shows a message when no speaker matches the query', async () => {
    await renderDirectory();

    await search('nonexistent');

    expect(names()).toEqual([]);
    expect(
      screen.getByText(/^No speakers match "nonexistent"\./),
    ).toBeInTheDocument();
  });
});
