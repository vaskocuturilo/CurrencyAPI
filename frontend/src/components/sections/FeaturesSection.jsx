import {features} from "../../data/content.js";

export function FeaturesSection() {
    return (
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
    );
}

export default FeaturesSection;
