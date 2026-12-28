import {ChevronDown} from "lucide-react";
import {faqs} from "../../data/content.js";

export function FaqSection() {
    return (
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
    );
}

export default FaqSection;
