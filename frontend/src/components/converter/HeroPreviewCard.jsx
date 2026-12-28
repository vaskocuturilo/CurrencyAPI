import {useState} from "react";
import {ArrowDownUp} from "lucide-react";
import {currencies} from "../../data/currencies.js";
import {useExchangeRate} from "../../hooks/useExchangeRate.js";
import {formatConvertedAmount, isValidAmountInput} from "../../utils/currency.js";
import CurrencyTicker from "./CurrencyTicker.jsx";

export function HeroPreviewCard() {
    const [amount, setAmount] = useState("100.00");
    const [fromCurrency, setFromCurrency] = useState("USD");
    const [toCurrency, setToCurrency] = useState("EUR");
    const [rotation, setRotation] = useState(0);

    const {exchangeRate, rateSource} = useExchangeRate(fromCurrency, toCurrency);
    const convertedDisplay = formatConvertedAmount(amount, exchangeRate, toCurrency);

    const handleSwap = () => {
        setRotation((prev) => prev + 180);
        setFromCurrency(toCurrency);
        setToCurrency(fromCurrency);
    };

    const handleAmountChange = (e) => {
        const val = e.target.value;
        if (isValidAmountInput(val)) {
            setAmount(val);
        }
    };

    const statusLabel =
        rateSource === "live"
            ? "Live rate"
            : rateSource === "loading"
                ? "Checking..."
                : "Fallback rate";

    const statusDotClass =
        rateSource === "live"
            ? "bg-emerald-400"
            : rateSource === "loading"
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
                        onChange={(e) => setFromCurrency(e.target.value)}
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
                        onChange={(e) => setToCurrency(e.target.value)}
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
                    1 {fromCurrency} = {exchangeRate.toFixed(4)} {toCurrency}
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

export default HeroPreviewCard;
