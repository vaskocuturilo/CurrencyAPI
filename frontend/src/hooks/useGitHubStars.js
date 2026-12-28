import {useEffect, useState} from "react";
import {fetchRepoStars, getCachedRepoStars} from "../services/githubApi.js";

export function useGitHubStars(repo, fallbackStars) {
    const [stars, setStars] = useState(() => {
        const cached = getCachedRepoStars(repo);
        return cached !== null ? cached.toLocaleString("en-US") : fallbackStars;
    });

    useEffect(() => {
        let active = true;

        fetchRepoStars(repo)
            .then((count) => {
                if (active && typeof count === "number") {
                    setStars(count.toLocaleString("en-US"));
                }
            })
            .catch(() => {
                // Keep cached or fallback star count
            });

        return () => {
            active = false;
        };
    }, [repo]);

    return stars;
}
