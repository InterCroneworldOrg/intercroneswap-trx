import english from '../public/locales/en.json';

describe('i18next startup', () => {
  const originalFetch = globalThis.fetch;

  afterAll(() => {
    globalThis.fetch = originalFetch;
  });

  it('loads the English catalog and interpolates values through the React binding', async () => {
    const fetchCatalog = jest.fn().mockResolvedValue({
      ok: true,
      status: 200,
      text: async () => JSON.stringify(english),
    });
    globalThis.fetch = fetchCatalog;
    const { default: i18n, i18nReady } = await import('./i18n');
    await i18nReady;
    const { getI18n } = await import('react-i18next');

    expect(fetchCatalog).toHaveBeenCalledWith('./locales/en.json', expect.anything());
    expect(getI18n()).toBe(i18n);
    expect(i18n.resolvedLanguage).toBe('en');
    expect(i18n.t('selectToken')).toBe('Select a token');
    expect(i18n.t('balance', { balanceInput: '12 TRX' })).toBe('Balance: 12 TRX');
    expect(i18n.t('tokenSearchPlaceholder')).toBe(english.tokenSearchPlaceholder);
  });
});
