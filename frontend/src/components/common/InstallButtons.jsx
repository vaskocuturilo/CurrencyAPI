import {browsers} from "../../data/browsers.js";

export function InstallButtons() {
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

export default InstallButtons;
