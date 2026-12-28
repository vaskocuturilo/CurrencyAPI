import {CURRENCIES_ENDPOINT} from "../config/constants.js";

export async function fetchCurrencies(signal) {
    const res = await fetch(CURRENCIES_ENDPOINT, {
        signal,
        cache: "no-store",
    });

    if (!res.ok) {
        throw new Error(`HTTP ${res.status} ${res.statusText}`.trim());
    }

    return res.json();
}

export function parseEurRates(rows) {
    if (!Array.isArray(rows)) {
        throw new TypeError("Invalid rates payload");
    }

    const liveRatesFromEUR = {EUR: 1};
    for (const item of rows) {
        if (
            item &&
            typeof item.quote === "string" &&
            typeof item.rate === "number" &&
            Number.isFinite(item.rate) &&
            item.rate > 0
        ) {
            const base = typeof item.base === "string" ? item.base.toUpperCase() : "EUR";
            if (base === "EUR") {
                liveRatesFromEUR[item.quote.toUpperCase()] = item.rate;
            }
        }
    }

    return liveRatesFromEUR;
}
