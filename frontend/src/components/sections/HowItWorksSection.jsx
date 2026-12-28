import {howItWorksSteps} from "../../data/content.js";

export function HowItWorksSection() {
    return (
        <section id="how" className="bg-primary py-20 text-primary-foreground">
            <div className="mx-auto max-w-6xl px-6">
                <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                    Up and running in seconds
                </h2>
                <ol className="mt-10 grid gap-8 md:grid-cols-3">
                    {howItWorksSteps.map((s, i) => (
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
    );
}

export default HowItWorksSection;
