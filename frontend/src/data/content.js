import {ArrowRightLeft, Radar, ShieldCheck, Zap} from "lucide-react";

export const features = [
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

export const howItWorksSteps = [
    "Install the extension in Google Chrome, Firefox, or Edge.",
    "Pick your preferred local currency.",
    "Browse normally — prices convert automatically in place.",
];

export const faqs = [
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
