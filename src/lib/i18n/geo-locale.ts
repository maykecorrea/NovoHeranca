export type SupportedLocale = "pt" | "en" | "es" | "fr" | "de" | "it";

export interface LocaleMeta {
  code: SupportedLocale;
  shortLabel: string;
  nativeName: string;
  flag: string;
  htmlLang: string;
  ogLocale: string;
}

export const SUPPORTED_LOCALES: SupportedLocale[] = [
  "pt",
  "en",
  "es",
  "fr",
  "de",
  "it",
];

export const LOCALE_META: Record<SupportedLocale, LocaleMeta> = {
  pt: {
    code: "pt",
    shortLabel: "PT",
    nativeName: "Português",
    flag: "🇧🇷",
    htmlLang: "pt-BR",
    ogLocale: "pt_BR",
  },
  en: {
    code: "en",
    shortLabel: "EN",
    nativeName: "English",
    flag: "🇺🇸",
    htmlLang: "en",
    ogLocale: "en_US",
  },
  es: {
    code: "es",
    shortLabel: "ES",
    nativeName: "Español",
    flag: "🇪🇸",
    htmlLang: "es",
    ogLocale: "es_ES",
  },
  fr: {
    code: "fr",
    shortLabel: "FR",
    nativeName: "Français",
    flag: "🇫🇷",
    htmlLang: "fr",
    ogLocale: "fr_FR",
  },
  de: {
    code: "de",
    shortLabel: "DE",
    nativeName: "Deutsch",
    flag: "🇩🇪",
    htmlLang: "de",
    ogLocale: "de_DE",
  },
  it: {
    code: "it",
    shortLabel: "IT",
    nativeName: "Italiano",
    flag: "🇮🇹",
    htmlLang: "it",
    ogLocale: "it_IT",
  },
};

export const LOCALE_COOKIE_NAME = "mhd_locale";

// ISO 3166-1 alpha-2 country code -> supported site language
// Countries not listed here automatically map to "en" (international English).
const COUNTRY_TO_LOCALE: Record<string, SupportedLocale> = {
  // Portuguese (CPLP)
  BR: "pt",
  PT: "pt",
  AO: "pt",
  MZ: "pt",
  CV: "pt",
  GW: "pt",
  ST: "pt",
  TL: "pt",
  MO: "pt",

  // Spanish
  ES: "es",
  MX: "es",
  AR: "es",
  CO: "es",
  CL: "es",
  PE: "es",
  VE: "es",
  EC: "es",
  GT: "es",
  CU: "es",
  BO: "es",
  DO: "es",
  HN: "es",
  PY: "es",
  SV: "es",
  NI: "es",
  CR: "es",
  PA: "es",
  UY: "es",
  PR: "es",
  GQ: "es",

  // French
  FR: "fr",
  BE: "fr",
  MC: "fr",
  LU: "fr",
  SN: "fr",
  CI: "fr",
  CM: "fr",
  MG: "fr",
  HT: "fr",
  CD: "fr",
  CG: "fr",
  ML: "fr",
  BF: "fr",
  NE: "fr",
  TD: "fr",
  GA: "fr",
  BJ: "fr",
  TG: "fr",
  GN: "fr",
  RE: "fr",
  GP: "fr",
  MQ: "fr",
  GF: "fr",
  PF: "fr",
  NC: "fr",

  // German
  DE: "de",
  AT: "de",
  CH: "de",
  LI: "de",

  // Italian
  IT: "it",
  SM: "it",
  VA: "it",

  // Explicit English (also default for all other countries)
  US: "en",
  GB: "en",
  CA: "en",
  AU: "en",
  NZ: "en",
  IE: "en",
  ZA: "en",
  SG: "en",
  IN: "en",
  PH: "en",
};

export type LocaleDetectionSource =
  | "query"
  | "cookie"
  | "bot-default"
  | "edge-header"
  | "ip-api"
  | "client-ip"
  | "accept-language"
  | "default";

export interface DetectedLocaleResult {
  locale: SupportedLocale;
  country: string | null;
  source: LocaleDetectionSource;
  ipDetected: boolean;
}

export function parseLocale(value?: string | null): SupportedLocale | null {
  if (!value) return null;
  const normalized = value.trim().toLowerCase().slice(0, 2);
  if ((SUPPORTED_LOCALES as string[]).includes(normalized)) {
    return normalized as SupportedLocale;
  }
  return null;
}

export function normalizeCountryCode(value?: string | null): string | null {
  if (!value) return null;
  const code = value.trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(code)) return null;
  // Ignore unknown/placeholder CDN country codes
  if (code === "ZZ" || code === "XX" || code === "T1") return null;
  return code;
}

export function countryToLocale(countryCode?: string | null): SupportedLocale {
  const normalized = normalizeCountryCode(countryCode);
  if (!normalized) return "pt";
  return COUNTRY_TO_LOCALE[normalized] ?? "en";
}

export function isBotUserAgent(userAgent?: string | null): boolean {
  if (!userAgent) return false;
  return /googlebot|bingbot|duckduckbot|yandex|baiduspider|gptbot|oai-searchbot|chatgpt-user|perplexitybot|claudebot|anthropic-ai|applebot|facebookexternalhit|twitterbot|linkedinbot|whatsapp|slackbot|telegrambot|discordbot|pinterest|ahrefsbot|semrushbot/i.test(
    userAgent
  );
}

function isPrivateOrLocalIp(rawIp: string): boolean {
  const ip = rawIp.trim().replace(/^::ffff:/i, "");
  if (!ip) return true;
  if (
    ip === "127.0.0.1" ||
    ip === "::1" ||
    ip === "0.0.0.0" ||
    ip === "localhost"
  ) {
    return true;
  }
  if (/^10\./.test(ip)) return true;
  if (/^192\.168\./.test(ip)) return true;
  if (/^172\.(1[6-9]|2\d|3[0-1])\./.test(ip)) return true;
  if (/^169\.254\./.test(ip)) return true;
  if (/^100\.(6[4-9]|[7-9]\d|1[0-1]\d|12[0-7])\./.test(ip)) return true;
  if (/^(fc|fd|fe80)/i.test(ip)) return true;
  return false;
}

function cleanIpToken(token: string): string {
  let ip = token.trim();
  // Strip IPv6 brackets and optional port: [2001:db8::1]:443
  if (ip.startsWith("[")) {
    const closeIdx = ip.indexOf("]");
    if (closeIdx !== -1) ip = ip.slice(1, closeIdx);
  } else if (/^\d{1,3}(\.\d{1,3}){3}:\d+$/.test(ip)) {
    ip = ip.split(":")[0];
  }
  return ip.replace(/^::ffff:/i, "");
}

export function extractClientIp(headersList: Headers): string | null {
  const candidates: string[] = [];

  const cfIp = headersList.get("cf-connecting-ip");
  if (cfIp) candidates.push(cfIp);

  const fastlyIp = headersList.get("fastly-client-ip");
  if (fastlyIp) candidates.push(fastlyIp);

  const gaeIp = headersList.get("x-appengine-user-ip");
  if (gaeIp) candidates.push(gaeIp);

  const xff = headersList.get("x-forwarded-for");
  if (xff) {
    for (const part of xff.split(",")) {
      if (part.trim()) candidates.push(part);
    }
  }

  const realIp = headersList.get("x-real-ip");
  if (realIp) candidates.push(realIp);

  for (const raw of candidates) {
    const cleaned = cleanIpToken(raw);
    if (cleaned && !isPrivateOrLocalIp(cleaned)) {
      return cleaned;
    }
  }

  return null;
}

export function extractGeoCountryFromHeaders(
  headersList: Headers
): string | null {
  const headerNames = [
    "x-appengine-country",
    "cf-ipcountry",
    "x-vercel-ip-country",
    "x-firebase-app-hosting-country",
    "fastly-client-country",
    "x-country-code",
    "x-geo-country",
  ];

  for (const name of headerNames) {
    const code = normalizeCountryCode(headersList.get(name));
    if (code) return code;
  }

  return null;
}

export function parseAcceptLanguage(
  acceptLanguage?: string | null
): SupportedLocale | null {
  if (!acceptLanguage) return null;
  const parts = acceptLanguage
    .split(",")
    .map((part) => {
      const [langPart, qPart] = part.trim().split(";");
      const q = qPart?.trim().startsWith("q=")
        ? parseFloat(qPart.trim().slice(2))
        : 1;
      return { lang: langPart.trim().toLowerCase(), q: Number.isNaN(q) ? 0 : q };
    })
    .sort((a, b) => b.q - a.q);

  for (const { lang } of parts) {
    const parsed = parseLocale(lang);
    if (parsed) return parsed;
  }
  return null;
}

// 24h in-memory LRU cache to avoid redundant IP API lookups
const IP_CACHE_TTL_MS = 24 * 60 * 60 * 1000;
const IP_CACHE_MAX_SIZE = 2000;
const ipCountryCache = new Map<
  string,
  { country: string | null; expiresAt: number }
>();

function getCachedCountry(ip: string): string | null | undefined {
  const entry = ipCountryCache.get(ip);
  if (!entry) return undefined;
  if (Date.now() > entry.expiresAt) {
    ipCountryCache.delete(ip);
    return undefined;
  }
  return entry.country;
}

function setCachedCountry(ip: string, country: string | null) {
  if (ipCountryCache.size >= IP_CACHE_MAX_SIZE) {
    const oldestKey = ipCountryCache.keys().next().value;
    if (oldestKey) ipCountryCache.delete(oldestKey);
  }
  ipCountryCache.set(ip, { country, expiresAt: Date.now() + IP_CACHE_TTL_MS });
}

async function fetchJsonWithTimeout<T>(
  url: string,
  timeoutMs = 1500
): Promise<T | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      cache: "no-store",
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function lookupCountryByIp(ip: string): Promise<string | null> {
  const cached = getCachedCountry(ip);
  if (cached !== undefined) return cached;

  // Provider 1: ipwho.is (HTTPS, free, IPv4 & IPv6, no key required)
  const primary = await fetchJsonWithTimeout<{
    success?: boolean;
    country_code?: string;
  }>(`https://ipwho.is/${encodeURIComponent(ip)}?fields=success,country_code`, 1500);

  if (primary?.success) {
    const code = normalizeCountryCode(primary.country_code);
    if (code) {
      setCachedCountry(ip, code);
      return code;
    }
  }

  // Provider 2: GeoJS (Cloudflare-backed HTTPS fallback)
  const fallback = await fetchJsonWithTimeout<{ country?: string }>(
    `https://get.geojs.io/v1/ip/country/${encodeURIComponent(ip)}.json`,
    1500
  );
  const fallbackCode = normalizeCountryCode(fallback?.country);
  if (fallbackCode) {
    setCachedCountry(ip, fallbackCode);
    return fallbackCode;
  }

  setCachedCountry(ip, null);
  return null;
}

export async function detectLocaleFromHeaders(
  headersList: Headers,
  options?: {
    queryLang?: string | null;
    cookieLang?: string | null;
  }
): Promise<DetectedLocaleResult> {
  // 1. Explicit URL override (?lang=en) — great for testing & direct localized links
  const fromQuery = parseLocale(options?.queryLang);
  if (fromQuery) {
    return {
      locale: fromQuery,
      country: extractGeoCountryFromHeaders(headersList),
      source: "query",
      ipDetected: false,
    };
  }

  // 2. Explicit user cookie override (saved when visitor manually picks a language)
  const fromCookie = parseLocale(options?.cookieLang);
  if (fromCookie) {
    return {
      locale: fromCookie,
      country: extractGeoCountryFromHeaders(headersList),
      source: "cookie",
      ipDetected: false,
    };
  }

  // 3. Preserve canonical pt-BR for Search Engine & AI crawlers (Googlebot crawls from US IPs!)
  const userAgent = headersList.get("user-agent");
  if (isBotUserAgent(userAgent)) {
    return {
      locale: "pt",
      country: "BR",
      source: "bot-default",
      ipDetected: false,
    };
  }

  // 4. Instant Edge / CDN / Firebase App Hosting Geo Country Header (0ms)
  const edgeCountry = extractGeoCountryFromHeaders(headersList);
  if (edgeCountry) {
    return {
      locale: countryToLocale(edgeCountry),
      country: edgeCountry,
      source: "edge-header",
      ipDetected: true,
    };
  }

  // 5. Real Visitor Public IP Geolocation Lookup (cached 24h in memory)
  const clientIp = extractClientIp(headersList);
  if (clientIp) {
    const ipCountry = await lookupCountryByIp(clientIp);
    if (ipCountry) {
      return {
        locale: countryToLocale(ipCountry),
        country: ipCountry,
        source: "ip-api",
        ipDetected: true,
      };
    }
  }

  // 6. Graceful fallback to browser Accept-Language header
  const fromAcceptLang = parseAcceptLanguage(
    headersList.get("accept-language")
  );
  if (fromAcceptLang) {
    return {
      locale: fromAcceptLang,
      country: null,
      source: "accept-language",
      ipDetected: false,
    };
  }

  // 7. Final default: Portuguese
  return {
    locale: "pt",
    country: null,
    source: "default",
    ipDetected: false,
  };
}
