import {GITHUB_FALLBACK_STARS, GITHUB_REPO} from "../../config/constants.js";
import {useGitHubStars} from "../../hooks/useGitHubStars.js";
import {useRatesPreview} from "../../hooks/useRatesPreview.js";

export function GitHubSection() {
    const ghStars = useGitHubStars(GITHUB_REPO, GITHUB_FALLBACK_STARS);
    const {showRatesOnline, ratesStatus, ratesCode, toggleRatesOnline} = useRatesPreview();

    return (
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
                    onClick={toggleRatesOnline}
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
    );
}

export default GitHubSection;
