import i18next from 'i18next';
import type { i18n, ResourceLanguage } from 'i18next';
import { useEffect } from 'react';
import type { PropsWithChildren, ReactElement } from 'react';
import { I18nextProvider, initReactI18next } from 'react-i18next';
import Locale from '../constants/locale.js';
import useLocale from '../hooks/use-locale.js';
import enUs from '../translations/index--en-US.json' with { type: 'json' };

const RESOURCES: Record<Locale, ResourceLanguage> = {
  [Locale.Arabic]: { index: {} },
  [Locale.English]: { index: enUs },
  [Locale.Spanish]: { index: {} },
  [Locale.Filipino]: { index: {} },
  [Locale.Japanese]: { index: {} },
};

const REACT_I18N: i18n = i18next.use(initReactI18next);

const initReactI18n = async (locale: Locale): Promise<void> => {
  await REACT_I18N.init({
    defaultNS: 'index',
    fallbackLng: Locale.English,
    interpolation: { escapeValue: false },
    lng: locale,
    resources: RESOURCES,
    supportedLngs: Object.values(Locale),
  });
};

export default function I18nProvider({
  children,
}: Readonly<PropsWithChildren>): ReactElement {
  const [locale, setLocale] = useLocale();

  useEffect((): void => {
    const handleError = (err: unknown): void => {
      // If the English locale failed to initialize, I guess we give up.
      if (locale === Locale.English) {
        window.console.error(`Failed to initialize i18next for English.`, err);
        return;
      }

      // If a non-English locale failed to initialize, fallback to English.
      window.console.error(
        `Failed to initialize i18next for language "${locale}".`,
        err,
      );
      setLocale(Locale.English);
    };

    const updateLanguage = async (): Promise<void> => {
      try {
        if (REACT_I18N.isInitialized || REACT_I18N.isInitializing) {
          await REACT_I18N.changeLanguage(locale);
        } else {
          await initReactI18n(locale);
        }
      } catch (err: unknown) {
        handleError(err);
      }
    };

    void updateLanguage();
  }, [locale, setLocale]);

  return <I18nextProvider i18n={REACT_I18N}>{children}</I18nextProvider>;
}
