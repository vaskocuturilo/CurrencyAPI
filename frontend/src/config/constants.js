export const BASE_URL = (import.meta.env.VITE_BASE_URL ?? "").replace(/\/+$/, "");
export const CURRENCIES_ENDPOINT = `${BASE_URL}/api/v1/currencies`;
export const GITHUB_REPO = "vaskocuturilo/CurrencyAPI";
export const GITHUB_FALLBACK_STARS = "2,223";
export const GITHUB_STARS_CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour
export const GITHUB_RATE_LIMIT_FALLBACK_MS = 15 * 60 * 1000; // 15 min if reset header missing
