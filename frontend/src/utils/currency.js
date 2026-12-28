import {fallbackRatesFromEUR} from "../data/currencies.js";

const ZERO_DECIMAL_CURRENCIES = new Set(["JPY", "KRW"]);

export function getFallbackRate(fromCurrency, toCurrency) {
    if (fromCurrency === toCurrency) return 1;
    const fromRate = fallbackRatesFromEUR[fromCurrency] ?? 1;
    const toRate = fallbackRatesFromEUR[toCurrency] ?? 1;
    return toRate / fromRate;
}

export function isValidAmountInput(value) {
    return value === "" || /^\d*([.,]\d*)?$/.test(value);
}

export function formatConvertedAmount(amount, exchangeRate, toCurrency) {
    const numericAmount = Number.parseFloat(amount.replace(",", "."));
    if (Number.isNaN(numericAmount) || numericAmount < 0) {
        return "—";
    }

    const isZeroDecimal = ZERO_DECIMAL_CURRENCIES.has(toCurrency);
    return (numericAmount * exchangeRate).toLocaleString("en-US", {
        minimumFractionDigits: isZeroDecimal ? 0 : 2,
        maximumFractionDigits: isZeroDecimal ? 0 : 2,
    });
}
