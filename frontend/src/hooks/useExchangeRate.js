import {useEffect, useState} from "react";
import {fetchCurrencies, parseEurRates} from "../services/currencyApi.js";
import {getFallbackRate} from "../utils/currency.js";

export function useExchangeRate(fromCurrency, toCurrency) {
    const pairKey = `${fromCurrency}:${toCurrency}`;
    const [rateState, setRateState] = useState({
        pairKey: null,
        rate: null,
        source: "loading", // "loading" | "live" | "fallback"
    });

    useEffect(() => {
        if (fromCurrency === toCurrency) {
            return;
        }

        const controller = new AbortController();

        fetchCurrencies(controller.signal)
            .then((rows) => {
                const liveRatesFromEUR = parseEurRates(rows);
                const fromRate = liveRatesFromEUR[fromCurrency];
                const toRate = liveRatesFromEUR[toCurrency];

                if (typeof fromRate === "number" && typeof toRate === "number") {
                    setRateState({pairKey, rate: toRate / fromRate, source: "live"});
                } else {
                    setRateState({
                        pairKey,
                        rate: getFallbackRate(fromCurrency, toCurrency),
                        source: "fallback",
                    });
                }
            })
            .catch((err) => {
                if (err?.name === "AbortError") return;
                setRateState({
                    pairKey,
                    rate: getFallbackRate(fromCurrency, toCurrency),
                    source: "fallback",
                });
            });

        return () => {
            controller.abort();
        };
    }, [fromCurrency, toCurrency, pairKey]);

    if (fromCurrency === toCurrency) {
        return {exchangeRate: 1, rateSource: "live"};
    }

    if (rateState.pairKey !== pairKey) {
        return {
            exchangeRate: getFallbackRate(fromCurrency, toCurrency),
            rateSource: "loading",
        };
    }

    return {exchangeRate: rateState.rate, rateSource: rateState.source};
}
