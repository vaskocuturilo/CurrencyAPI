import {Globe} from "lucide-react";
import {browsers} from "../../data/browsers.js";

export function BrowsersSection() {
    return (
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
    );
}

export default BrowsersSection;
