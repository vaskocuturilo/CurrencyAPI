import InstallButtons from "../common/InstallButtons.jsx";
import HeroPreviewCard from "../converter/HeroPreviewCard.jsx";

export function HeroSection() {
    return (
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
    );
}

export default HeroSection;
