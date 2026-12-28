import {
    GITHUB_RATE_LIMIT_FALLBACK_MS,
    GITHUB_STARS_CACHE_TTL_MS,
} from "../config/constants.js";

const CACHE_KEY_PREFIX = "github_stars:";
const inFlightRequests = new Map();

function readCache(repo) {
    try {
        const raw = localStorage.getItem(`${CACHE_KEY_PREFIX}${repo}`);
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}

function writeCache(repo, entry) {
    try {
        localStorage.setItem(`${CACHE_KEY_PREFIX}${repo}`, JSON.stringify(entry));
    } catch {
        // Ignore storage errors in restricted browsing contexts
    }
}

export function getCachedRepoStars(repo) {
    const cached = readCache(repo);
    return typeof cached?.stars === "number" ? cached.stars : null;
}

function getRateLimitResetMs(res) {
    const resetHeader = res.headers.get("x-ratelimit-reset");
    const resetSeconds = resetHeader ? Number.parseInt(resetHeader, 10) : Number.NaN;
    if (Number.isFinite(resetSeconds) && resetSeconds > 0) {
        return resetSeconds * 1000;
    }
    return Date.now() + GITHUB_RATE_LIMIT_FALLBACK_MS;
}

async function isRateLimitResponse(res) {
    if (res.status === 429) return true;
    if (res.status !== 403) return false;

    const remaining = res.headers.get("x-ratelimit-remaining");
    if (remaining === "0") return true;

    if (remaining === null) {
        try {
            const payload = await res.clone().json();
            return typeof payload?.message === "string" && payload.message.toLowerCase().includes("rate limit");
        } catch {
            return false;
        }
    }

    return false;
}

export async function fetchRepoStars(repo) {
    const now = Date.now();
    const cached = readCache(repo);
    const cachedStars = typeof cached?.stars === "number" ? cached.stars : null;

    if (cached && typeof cached.expiresAt === "number" && now < cached.expiresAt && cachedStars !== null) {
        return cachedStars;
    }

    if (cached && typeof cached.rateLimitedUntil === "number" && now < cached.rateLimitedUntil) {
        return cachedStars;
    }

    if (inFlightRequests.has(repo)) {
        return inFlightRequests.get(repo);
    }

    const request = (async () => {
        try {
            const res = await fetch(`https://api.github.com/repos/${repo}`, {
                headers: {
                    Accept: "application/vnd.github+json",
                },
            });

            if (await isRateLimitResponse(res)) {
                writeCache(repo, {
                    stars: cachedStars,
                    expiresAt: 0,
                    rateLimitedUntil: getRateLimitResetMs(res),
                });
                return cachedStars;
            }

            if (!res.ok) {
                throw new Error(`HTTP ${res.status}`);
            }

            const data = await res.json();
            const stars = typeof data?.stargazers_count === "number" ? data.stargazers_count : null;

            if (stars !== null) {
                writeCache(repo, {
                    stars,
                    expiresAt: Date.now() + GITHUB_STARS_CACHE_TTL_MS,
                    rateLimitedUntil: 0,
                });
            }

            return stars ?? cachedStars;
        } finally {
            inFlightRequests.delete(repo);
        }
    })();

    inFlightRequests.set(repo, request);
    return request;
}
