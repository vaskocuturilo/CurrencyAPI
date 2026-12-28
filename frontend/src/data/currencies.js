export const currencies = [
    {symbol: "$", code: "USD", rateFromUSD: 1},
    {symbol: "€", code: "EUR", rateFromUSD: 0.924},
    {symbol: "£", code: "GBP", rateFromUSD: 0.791},
    {symbol: "¥", code: "JPY", rateFromUSD: 154.2},
    {symbol: "Fr", code: "CHF", rateFromUSD: 0.882},
    {symbol: "$", code: "CAD", rateFromUSD: 1.385},
    {symbol: "$", code: "AUD", rateFromUSD: 1.524},
    {symbol: "¥", code: "CNY", rateFromUSD: 7.24},
    {symbol: "₹", code: "INR", rateFromUSD: 84.4},
    {symbol: "R$", code: "BRL", rateFromUSD: 5.78},
    {symbol: "$", code: "MXN", rateFromUSD: 20.15},
    {symbol: "₩", code: "KRW", rateFromUSD: 1395.0},
    {symbol: "kr", code: "SEK", rateFromUSD: 10.68},
    {symbol: "zł", code: "PLN", rateFromUSD: 4.02},
    {symbol: "₺", code: "TRY", rateFromUSD: 34.45},
    {symbol: "R", code: "ZAR", rateFromUSD: 17.92},
];

const eurAnchor = currencies.find((c) => c.code === "EUR")?.rateFromUSD ?? 1;

export const fallbackRatesFromEUR = Object.fromEntries(
    currencies.map((c) => [c.code, c.rateFromUSD / eurAnchor])
);
