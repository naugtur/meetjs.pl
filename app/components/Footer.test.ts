import { renderSuspended } from '@nuxt/test-utils/runtime';
import { cleanup, screen } from '@testing-library/vue';
import { afterEach, describe, expect, it } from 'vitest';
import Footer from './Footer.vue';
import LanguageSwitcher from './LanguageSwitcher.vue';

const COMMUNITY_URL = 'https://app.tolgee.io/projects/20172/community';

describe('Tolgee community translation setup', () => {
  afterEach(() => {
    cleanup();
  });

  it('configures Tolgee with apiUrl and projectId without exposing apiKey', () => {
    const options = useNuxtApp().$tolgee.getInitialOptions();

    expect(options.apiUrl).toBe('https://app.tolgee.io');
    expect(options.projectId).toBe(20172);
    expect(options.apiKey).toBeUndefined();
  });

  it('renders the Translate with Tolgee badge link in Footer', async () => {
    await renderSuspended(Footer);

    const link = screen.getByRole('link', { name: /Translate with Tolgee/i });
    expect(link).toHaveAttribute('href', COMMUNITY_URL);
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener');
  });

  it('renders the Help translate link in mobile LanguageSwitcher', async () => {
    await renderSuspended(LanguageSwitcher, { props: { variant: 'mobile' } });

    const link = screen.getByRole('link', { name: /Help translate/i });
    expect(link).toHaveAttribute('href', COMMUNITY_URL);
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener');
  });
});
