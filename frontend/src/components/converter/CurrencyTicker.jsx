import {currencies} from "../../data/currencies.js";

export function CurrencyTicker() {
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

export default CurrencyTicker;
