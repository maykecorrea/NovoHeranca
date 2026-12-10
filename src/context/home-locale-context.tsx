"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  countryToLocale,
  LOCALE_COOKIE_NAME,
  LOCALE_META,
  normalizeCountryCode,
  type DetectedLocaleResult,
  type LocaleDetectionSource,
  type SupportedLocale,
} from "@/lib/i18n/geo-locale";
import {
  HOME_TRANSLATIONS,
  type HomeTranslations,
} from "@/lib/i18n/home-translations";

interface HomeLocaleContextValue {
  locale: SupportedLocale;
  t: HomeTranslations;
  detectedCountry: string | null;
  source: LocaleDetectionSource;
  isManualOverride: boolean;
  isInteractiveProvider: boolean;
  setLocale: (next: SupportedLocale) => void;
  resetToAutoIp: () => Promise<void>;
}

const DEFAULT_CONTEXT: HomeLocaleContextValue = {
  locale: "pt",
  t: HOME_TRANSLATIONS.pt,
  detectedCountry: null,
  source: "default",
  isManualOverride: false,
  isInteractiveProvider: false,
  setLocale: () => {},
  resetToAutoIp: async () => {},
};

const HomeLocaleContext = createContext<HomeLocaleContextValue>(DEFAULT_CONTEXT);

function writeLocaleCookie(locale: SupportedLocale | null) {
  if (typeof document === "undefined") return;
  if (!locale) {
    document.cookie = `${LOCALE_COOKIE_NAME}=; path=/; max-age=0; SameSite=Lax`;
    return;
  }
  const oneYearSeconds = 60 * 60 * 24 * 365;
  document.cookie = `${LOCALE_COOKIE_NAME}=${locale}; path=/; max-age=${oneYearSeconds}; SameSite=Lax`;
}

async function fetchClientPublicCountry(): Promise<string | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 2500);
  try {
    const res = await fetch("https://get.geojs.io/v1/ip/country.json", {
      signal: controller.signal,
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { country?: string };
    return normalizeCountryCode(data?.country);
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export function HomeLocaleProvider({
  initialLocale,
  initialCountry,
  initialSource,
  initialIpDetected,
  children,
}: {
  initialLocale: SupportedLocale;
  initialCountry: string | null;
  initialSource: LocaleDetectionSource;
  initialIpDetected: boolean;
  children: React.ReactNode;
}) {
  const [locale, setLocaleState] = useState<SupportedLocale>(initialLocale);
  const [detectedCountry, setDetectedCountry] = useState<string | null>(
    initialCountry
  );
  const [source, setSource] = useState<LocaleDetectionSource>(initialSource);

  const isManualOverride = source === "cookie" || source === "query";

  // Keep <html lang="..."> and document.title in sync on the Home Page
  useEffect(() => {
    if (typeof document === "undefined") return;
    const meta = LOCALE_META[locale];
    document.documentElement.lang = meta.htmlLang;
    document.title = HOME_TRANSLATIONS[locale].meta.title;
  }, [locale]);

  // If SSR could not see a public IP (e.g., localhost or proxy without geo headers)
  // and user has not manually chosen a language, detect public IP country from client once.
  useEffect(() => {
    if (
      initialIpDetected ||
      initialSource === "cookie" ||
      initialSource === "query" ||
      initialSource === "bot-default"
    ) {
      return;
    }

    let cancelled = false;
    (async () => {
      const country = await fetchClientPublicCountry();
      if (cancelled || !country) return;
      const nextLocale = countryToLocale(country);
      setDetectedCountry(country);
      setLocaleState(nextLocale);
      setSource("client-ip");
    })();

    return () => {
      cancelled = true;
    };
  }, [initialIpDetected, initialSource]);

  const setLocale = useCallback((next: SupportedLocale) => {
    writeLocaleCookie(next);
    setLocaleState(next);
    setSource("cookie");
  }, []);

  const resetToAutoIp = useCallback(async () => {
    writeLocaleCookie(null);
    try {
      const res = await fetch("/api/geo?auto=1", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as DetectedLocaleResult;
        if (data.ipDetected && data.country) {
          setDetectedCountry(data.country);
          setLocaleState(data.locale);
          setSource(data.source);
          return;
        }
      }
    } catch {
      // Fall through to client public IP lookup
    }

    const clientCountry = await fetchClientPublicCountry();
    if (clientCountry) {
      setDetectedCountry(clientCountry);
      setLocaleState(countryToLocale(clientCountry));
      setSource("client-ip");
      return;
    }

    setDetectedCountry(null);
    setLocaleState("pt");
    setSource("default");
  }, []);

  const value = useMemo<HomeLocaleContextValue>(
    () => ({
      locale,
      t: HOME_TRANSLATIONS[locale],
      detectedCountry,
      source,
      isManualOverride,
      isInteractiveProvider: true,
      setLocale,
      resetToAutoIp,
    }),
    [
      locale,
      detectedCountry,
      source,
      isManualOverride,
      setLocale,
      resetToAutoIp,
    ]
  );

  return (
    <HomeLocaleContext.Provider value={value}>
      {children}
    </HomeLocaleContext.Provider>
  );
}

export function useHomeLocale(): HomeLocaleContextValue {
  return useContext(HomeLocaleContext);
}
