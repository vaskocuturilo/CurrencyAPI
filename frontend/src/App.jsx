import {useState, useEffect, useRef} from "react";
import {ArrowRightLeft, ArrowDownUp, Globe, Radar, Zap, ShieldCheck, ChevronDown} from "lucide-react";
import CookieConsentModal from "./components/CookieConsentModal.jsx";

const BASE_URL = (import.meta.env.VITE_BASE_URL ?? "").replace(/\/+$/, "");
const CURRENCIES_ENDPOINT = `${BASE_URL}/api/v1/currencies`;
const GITHUB_REPO = "vaskocuturilo/CurrencyAPI";
const GITHUB_FALLBACK_STARS = "2,223";

const browsers = [
    {name: "Chrome", href: "#install"},
    {name: "Firefox", href: "#install"},
    {name: "Edge", href: "#install"},
];

const currencies = [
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
const fallbackRatesFromEUR = Object.fromEntries(
    currencies.map((c) => [c.code, c.rateFromUSD / eurAnchor])
);

const features = [
    {
        icon: Radar,
        t: "Automatic detection",
        d: "Finds prices and currency amounts on any webpage — no clicks or manual highlighting needed.",
    },
    {
        icon: Zap,
        t: "Live exchange rates",
        d: "Exchange rates refresh continuously so your converted prices always stay accurate.",
    },
    {
        icon: ArrowRightLeft,
        t: "Converts in place",
        d: "Amounts update right where they appear on the page, keeping layouts clean and readable.",
    },
    {
        icon: ShieldCheck,
        t: "Lightweight & private",
        d: "Tiny browser footprint. Detection and conversion run locally so your browsing stays on your device.",
    },
];

const faqs = [
    {
        q: "Is it free?",
        a: "Yes, the extension is completely free to install and use across Google Chrome, Firefox, and Edge.",
    },
    {
        q: "Which currencies are supported?",
        a: "All major world currencies, including USD, EUR, GBP, JPY, PLN, CAD, AUD, CHF, and many more.",
    },
    {
        q: "How often are rates updated?",
        a: "Live exchange rates are refreshed automatically throughout the day to reflect current market values.",
    },
    {
        q: "Does it collect my data?",
        a: "No. Page scanning and currency conversion happen locally in your browser without tracking your browsing history.",
    },
    {
        q: "Can I turn it off on certain sites?",
        a: "Yes, you can easily pause or toggle conversion for any website with a single click in the extension menu.",
    },
];

function InstallButtons() {
    return (
        <div className="flex flex-wrap gap-3">
            {browsers.map((b, i) => (
                <a
                    key={b.name}
                    href={b.href}
                    className={
                        i === 0
                            ? "rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-soft transition hover:opacity-90"
                            : "rounded-full border border-border bg-card px-6 py-3 font-semibold text-foreground transition hover:bg-secondary"
                    }
                >
                    Add to {b.name}
                </a>
            ))}
        </div>
    );
}

function CurrencyTicker() {
    const repeated = [...currencies, ...currencies];
    return (
        <div className="overflow-hidden border-y border-[var(--ink)]/10 py-4" aria-hidden="true">
            <div
                className="animate-ticker flex w-max gap-10 whitespace-nowrap text-sm"
                style={{fontFamily: "var(--font-mono)"}}
            >
                {repeated.map((c, idx) => (
                    <span key={`${c.code}-${idx}`} className="flex items-center gap-2">
                        <span className="font-semibold text-[var(--brass)]">{c.symbol}</span>
                        <span className="tracking-widest">{c.code}</span>
                    </span>
                ))}
            </div>
        </div>
    );
}

function getFallbackRate(fromCurrency, toCurrency) {
    if (fromCurrency === toCurrency) return 1;
    const fromRate = fallbackRatesFromEUR[fromCurrency] ?? 1;
    const toRate = fallbackRatesFromEUR[toCurrency] ?? 1;
    return toRate / fromRate;
}

function HeroPreviewCard() {
    const [amount, setAmount] = useState("100.00");
    const [fromCurrency, setFromCurrency] = useState("USD");
    const [toCurrency, setToCurrency] = useState("EUR");
    const [rotation, setRotation] = useState(0);
    const [exchangeRate, setExchangeRate] = useState(() => getFallbackRate("USD", "EUR"));
    const [rateSource, setRateSource] = useState("loading"); // "loading" | "live" | "fallback"

    useEffect(() => {
        if (fromCurrency === toCurrency) {
            return;
        }

        const controller = new AbortController();

        fetch(CURRENCIES_ENDPOINT, {
            signal: controller.signal,
            cache: "no-store",
        })
            .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))))
            .then((rows) => {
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

                const fromRate = liveRatesFromEUR[fromCurrency];
                const toRate = liveRatesFromEUR[toCurrency];

                if (typeof fromRate === "number" && typeof toRate === "number") {
                    setExchangeRate(toRate / fromRate);
                    setRateSource("live");
                } else {
                    setExchangeRate(getFallbackRate(fromCurrency, toCurrency));
                    setRateSource("fallback");
                }
            })
            .catch((err) => {
                if (err?.name === "AbortError") return;
                setExchangeRate(getFallbackRate(fromCurrency, toCurrency));
                setRateSource("fallback");
            });

        return () => {
            controller.abort();
        };
    }, [fromCurrency, toCurrency]);

    const effectiveExchangeRate = fromCurrency === toCurrency ? 1 : exchangeRate;
    const effectiveRateSource = fromCurrency === toCurrency ? "live" : rateSource;

    const numericAmount = Number.parseFloat(amount.replace(",", "."));
    const isZeroDecimal = toCurrency === "JPY" || toCurrency === "KRW";
    const convertedDisplay =
        !Number.isNaN(numericAmount) && numericAmount >= 0
            ? (numericAmount * effectiveExchangeRate).toLocaleString("en-US", {
                minimumFractionDigits: isZeroDecimal ? 0 : 2,
                maximumFractionDigits: isZeroDecimal ? 0 : 2,
            })
            : "—";

    const handleSwap = () => {
        setRotation((prev) => prev + 180);
        setFromCurrency(toCurrency);
        setToCurrency(fromCurrency);
    };

    const handleAmountChange = (e) => {
        const val = e.target.value;
        if (val === "" || /^\d*([.,]\d*)?$/.test(val)) {
            setAmount(val);
        }
    };

    const statusLabel =
        effectiveRateSource === "live"
            ? "Live rate"
            : effectiveRateSource === "loading"
                ? "Checking..."
                : "Fallback rate";

    const statusDotClass =
        effectiveRateSource === "live"
            ? "bg-emerald-400"
            : effectiveRateSource === "loading"
                ? "bg-amber-400 animate-pulse"
                : "bg-[var(--brass)]";

    return (
        <div
            className="relative rounded-[1.75rem] p-7 shadow-[0_30px_60px_-30px_rgba(20,33,28,0.5)]"
            style={{background: "var(--ink)", color: "var(--paper)"}}
        >
            <div className="flex items-center justify-between">
                <span
                    className="text-xs uppercase tracking-[0.2em] text-[var(--paper)]/50"
                    style={{fontFamily: "var(--font-mono)"}}
                >
                    Live Converter
                </span>
                <span className="flex items-center gap-2" aria-hidden="true">
                    <span className="size-2 rounded-full bg-[var(--paper)]/20"/>
                    <span className="size-2 rounded-full bg-[var(--paper)]/20"/>
                    <span className="size-2 rounded-full bg-[var(--brass)]"/>
                </span>
            </div>

            <div
                className="mt-5 rounded-2xl bg-[var(--paper)]/[0.06] px-5 py-4 focus-within:ring-1 focus-within:ring-[var(--brass)]"
            >
                <label htmlFor="send-amount" className="block text-xs text-[var(--paper)]/50">
                    You add:
                </label>
                <div className="mt-1 flex items-center justify-between gap-4">
                    <input
                        id="send-amount"
                        type="text"
                        inputMode="decimal"
                        value={amount}
                        onChange={handleAmountChange}
                        placeholder="0.00"
                        aria-label="Amount to convert"
                        className="w-full min-w-0 bg-transparent text-3xl font-medium tabular-nums text-[var(--paper)] placeholder:text-[var(--paper)]/30 focus:outline-none"
                        style={{fontFamily: "var(--font-mono)"}}
                    />
                    <select
                        aria-label="From currency"
                        value={fromCurrency}
                        onChange={(e) => {
                            const nextFrom = e.target.value;
                            if (nextFrom !== toCurrency) setRateSource("loading");
                            setFromCurrency(nextFrom);
                        }}
                        className="shrink-0 cursor-pointer rounded-full bg-[var(--paper)] px-3 py-1 text-sm font-semibold tracking-widest text-[var(--ink)] focus:outline-2 focus:outline-offset-2 focus:outline-[var(--brass)]"
                        style={{fontFamily: "var(--font-mono)"}}
                    >
                        {currencies.map((c) => (
                            <option key={c.code} value={c.code}>
                                {c.code}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="relative my-1 flex justify-center">
                <div className="absolute inset-x-0 top-1/2 h-px bg-[var(--paper)]/10"/>
                <button
                    type="button"
                    aria-label="Swap currencies"
                    onClick={handleSwap}
                    className="relative grid size-11 cursor-pointer place-items-center rounded-full bg-[var(--brass)] text-[var(--ink)] transition-transform duration-500 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--paper)]"
                    style={{transform: `rotate(${rotation}deg)`}}
                >
                    <ArrowDownUp className="size-5" aria-hidden="true"/>
                </button>
            </div>

            <div className="mt-5 rounded-2xl bg-[var(--paper)]/[0.06] px-5 py-4">
                <div className="text-xs text-[var(--paper)]/50">Rate:</div>
                <div className="mt-1 flex items-center justify-between gap-4">
                    <span
                        className={`truncate text-3xl font-medium tabular-nums ${
                            convertedDisplay === "—" ? "text-[var(--paper)]/40" : "text-[var(--paper)]"
                        }`}
                        style={{fontFamily: "var(--font-mono)"}}
                    >
                        {convertedDisplay}
                    </span>
                    <select
                        aria-label="To currency"
                        value={toCurrency}
                        onChange={(e) => {
                            const nextTo = e.target.value;
                            if (nextTo !== fromCurrency) setRateSource("loading");
                            setToCurrency(nextTo);
                        }}
                        className="shrink-0 cursor-pointer rounded-full bg-[var(--paper)] px-3 py-1 text-sm font-semibold tracking-widest text-[var(--ink)] focus:outline-2 focus:outline-offset-2 focus:outline-[var(--brass)]"
                        style={{fontFamily: "var(--font-mono)"}}
                    >
                        {currencies.map((c) => (
                            <option key={c.code} value={c.code}>
                                {c.code}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div
                className="mt-6 flex items-center justify-between rounded-xl border border-dashed border-[var(--paper)]/20 px-4 py-3 text-xs text-[var(--paper)]/70"
                style={{fontFamily: "var(--font-mono)"}}
            >
                <span>
                    1 {fromCurrency} = {effectiveExchangeRate.toFixed(4)} {toCurrency}
                </span>
                <span className="flex items-center gap-1.5 text-[var(--paper)]/50">
                    <span className={`size-1.5 rounded-full ${statusDotClass}`}/>
                    {statusLabel}
                </span>
            </div>
            <CurrencyTicker/>
        </div>
    );
}

export function App() {
    const [ghStars, setGhStars] = useState(GITHUB_FALLBACK_STARS);
    const [showRatesOnline, setShowRatesOnline] = useState(false);
    const [ratesStatus, setRatesStatus] = useState("idle"); // "idle" | "loading" | "success" | "error"
    const [ratesCode, setRatesCode] = useState("");
    const ratesAbortRef = useRef(null);

    useEffect(() => {
        const controller = new AbortController();

        fetch(`https://api.github.com/repos/${GITHUB_REPO}`, {
            signal: controller.signal,
        })
            .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))))
            .then((data) => {
                if (typeof data?.stargazers_count === "number") {
                    setGhStars(data.stargazers_count.toLocaleString("en-US"));
                }
            })
            .catch((err) => {
                if (err?.name === "AbortError") return;
            });

        return () => controller.abort();
    }, []);

    useEffect(() => {
        return () => {
            ratesAbortRef.current?.abort();
        };
    }, []);

    const handleRatesOnlineClick = async (e) => {
        e.preventDefault();

        if (showRatesOnline) {
            ratesAbortRef.current?.abort();
            setShowRatesOnline(false);
            return;
        }

        ratesAbortRef.current?.abort();
        const controller = new AbortController();
        ratesAbortRef.current = controller;

        setShowRatesOnline(true);
        setRatesStatus("loading");
        setRatesCode(`/* ${CURRENCIES_ENDPOINT} */\nLoading...`);

        try {
            const res = await fetch(CURRENCIES_ENDPOINT, {
                signal: controller.signal,
                cache: "no-store",
            });

            if (!res.ok) {
                throw new Error(`HTTP ${res.status} ${res.statusText}`.trim());
            }

            const data = await res.json();
            const formatted = JSON.stringify(data, null, 2);
            setRatesCode(`/* ${CURRENCIES_ENDPOINT} */\n${formatted}`);
            setRatesStatus("success");
        } catch (err) {
            if (err?.name === "AbortError") return;

            const errorPayload = JSON.stringify(
                {
                    error: "Failed to load rates",
                    endpoint: CURRENCIES_ENDPOINT,
                    message: err instanceof Error ? err.message : String(err),
                },
                null,
                2
            );
            setRatesCode(`/* ${CURRENCIES_ENDPOINT} */\n${errorPayload}`);
            setRatesStatus("error");
        }
    };

    return (
        <div className="min-h-screen font-sans">
            <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
                <a href="#" className="flex items-center gap-2.5 font-display text-lg font-bold">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground">
                        <ArrowRightLeft size={18}/>
                    </span>
                    Currency Converter
                </a>
                <nav className="hidden gap-8 text-sm font-medium text-muted-foreground md:flex">
                    <a href="#features" className="transition hover:text-foreground">
                        Features
                    </a>
                    <a href="#how" className="transition hover:text-foreground">
                        How it works
                    </a>
                    <a href="#faq" className="transition hover:text-foreground">
                        FAQ
                    </a>
                    <a href="#github" className="transition hover:text-foreground">
                        GitHub
                    </a>
                </nav>
                <a
                    href="#install"
                    className="rounded-full bg-accent px-5 py-2 text-sm font-semibold text-accent-foreground transition hover:opacity-90"
                >
                    Add to browser
                </a>
            </header>

            <main>
                <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
                    <div>
                        <p className="mb-4 inline-block rounded-full bg-secondary px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-secondary-foreground">
                            Lightweight Browser Add-on
                        </p>
                        <h1 className="font-display text-5xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
                            Every price, <span className="text-primary">in your currency.</span>
                        </h1>
                        <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
                            A lightweight browser add‑on that instantly converts any currency value on a
                            webpage to your preferred currency. It automatically detects amounts, applies live
                            exchange rates, and updates conversions in place—making price comparison and
                            international browsing effortless across Google Chrome, Firefox, and Edge.
                        </p>
                        <div className="mt-8">
                            <InstallButtons/>
                        </div>
                    </div>

                    <HeroPreviewCard/>
                </section>

                <section id="features" className="mx-auto max-w-6xl px-6 py-16">
                    <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                        Built for effortless browsing
                    </h2>
                    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {features.map(({icon: Icon, t, d}) => (
                            <div
                                key={t}
                                className="rounded-2xl border border-border bg-card p-6 transition hover:shadow-soft"
                            >
                                <div className="inline-flex rounded-xl bg-accent/60 p-2.5 text-primary">
                                    <Icon size={22}/>
                                </div>
                                <h3 className="mt-4 font-display text-lg font-semibold">{t}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section id="how" className="bg-primary py-20 text-primary-foreground">
                    <div className="mx-auto max-w-6xl px-6">
                        <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                            Up and running in seconds
                        </h2>
                        <ol className="mt-10 grid gap-8 md:grid-cols-3">
                            {[
                                "Install the extension in Google Chrome, Firefox, or Edge.",
                                "Pick your preferred local currency.",
                                "Browse normally — prices convert automatically in place.",
                            ].map((s, i) => (
                                <li key={s} className="rounded-2xl bg-white/5 p-6 backdrop-blur-xs">
                                    <span className="font-display text-5xl font-extrabold text-accent">
                                        0{i + 1}
                                    </span>
                                    <p className="mt-4 text-lg leading-snug">{s}</p>
                                </li>
                            ))}
                        </ol>
                    </div>
                </section>

                <section className="mx-auto max-w-6xl px-6 py-16 text-center">
                    <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                        Works seamlessly on
                    </p>
                    <div className="mt-5 flex flex-wrap justify-center gap-4">
                        {browsers.map((b) => (
                            <span
                                key={b.name}
                                className="flex items-center gap-2 rounded-full border border-border bg-card px-6 py-2.5 font-display font-semibold shadow-2xs"
                            >
                                <Globe size={16} className="text-primary"/>
                                {b.name}
                            </span>
                        ))}
                    </div>
                </section>

                <section id="faq" className="mx-auto max-w-3xl px-6 py-16">
                    <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                        Frequently asked questions
                    </h2>
                    <div className="mt-8 divide-y divide-border rounded-2xl border border-border bg-card">
                        {faqs.map((f) => (
                            <details key={f.q} className="group p-5">
                                <summary
                                    className="flex cursor-pointer list-none items-center justify-between font-display font-semibold">
                                    <span>{f.q}</span>
                                    <ChevronDown
                                        size={18}
                                        className="text-muted-foreground transition-transform duration-200 group-open:rotate-180"
                                    />
                                </summary>
                                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </section>

                <section id="github" className="mx-auto max-w-3xl px-6 py-16 text-center">
                    <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                        GitHub
                    </h2>
                    <div
                        className="project-links mt-8 flex flex-wrap items-center justify-center gap-3"
                        data-nosnippet=""
                    >
                        <a
                            className="btn-outline gh-star-btn inline-flex items-center gap-2.5 rounded-full border border-border bg-card px-5 py-2.5 font-display text-sm font-semibold text-foreground shadow-2xs transition hover:bg-secondary"
                            href={`https://github.com/${GITHUB_REPO}`}
                            target="_blank"
                            rel="noreferrer"
                            data-repo={GITHUB_REPO}
                            aria-label={`GitHub repository (${ghStars} stars)`}
                        >
                            <svg
                                viewBox="0 0 16 16"
                                fill="currentColor"
                                className="h-4 w-4 shrink-0"
                                aria-hidden="true"
                            >
                                <path
                                    d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"
                                />
                            </svg>
                            <span
                                className="star-count border-l border-border pl-2.5 text-xs tabular-nums text-muted-foreground"
                                style={{fontFamily: "var(--font-mono)", minWidth: "36.1875px"}}
                            >
                                {ghStars}
                            </span>
                        </a>
                        <a
                            href="/rates/"
                            onClick={handleRatesOnlineClick}
                            aria-expanded={showRatesOnline}
                            aria-controls="rates-online-output"
                            className="inline-flex items-center rounded-full border border-border bg-card px-5 py-2.5 font-display text-sm font-semibold text-foreground shadow-2xs transition hover:bg-secondary"
                        >
                            Rates Online
                        </a>
                    </div>

                    {showRatesOnline && (
                        <div id="rates-online-output" className="mt-6 text-left">
                            <pre
                                className={`max-h-96 overflow-auto rounded-2xl border p-5 text-xs leading-relaxed shadow-soft ${
                                    ratesStatus === "error"
                                        ? "border-red-500/40 bg-slate-950 text-red-300"
                                        : "border-border bg-slate-950 text-slate-100"
                                }`}
                                style={{fontFamily: "var(--font-mono)"}}
                            >
                                <code
                                    className="language-json hljs"
                                    data-full-path="/api/v1/currencies"
                                    data-highlighted="yes"
                                >
                                    {ratesCode}
                                </code>
                            </pre>
                        </div>
                    )}
                </section>

                <section id="install" className="mx-auto max-w-6xl px-6 pb-20">
                    <div className="rounded-3xl bg-secondary p-10 text-center md:p-16">
                        <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                            Stop converting in your head.
                        </h2>
                        <p className="mt-3 text-muted-foreground">
                            Free and lightweight for Google Chrome, Firefox, and Edge.
                        </p>
                        <div className="mt-8 flex justify-center">
                            <InstallButtons/>
                        </div>
                    </div>
                </section>
            </main>
            <CookieConsentModal/>
            <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
                © {new Date().getFullYear()} Real-time Currency Converter Extension
            </footer>
        </div>
    );
}

export default App;
