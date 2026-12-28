import {useEffect, useRef, useState} from "react";
import {CURRENCIES_ENDPOINT} from "../config/constants.js";
import {fetchCurrencies} from "../services/currencyApi.js";

export function useRatesPreview() {
    const [showRatesOnline, setShowRatesOnline] = useState(false);
    const [ratesStatus, setRatesStatus] = useState("idle"); // "idle" | "loading" | "success" | "error"
    const [ratesCode, setRatesCode] = useState("");
    const ratesAbortRef = useRef(null);

    useEffect(() => {
        return () => {
            ratesAbortRef.current?.abort();
        };
    }, []);

    const toggleRatesOnline = async (e) => {
        e.preventDefault();

        if (showRatesOnline) {
            ratesAbortRef.current?.abort();
            setShowRatesOnline(false);
            return;
        }

        ratesAbortRef.current?.abort();
        const controller = new AbortController();
        ratesAbortRef.current = controller;

        setShowRatesOnline(true);
        setRatesStatus("loading");
        setRatesCode(`/* ${CURRENCIES_ENDPOINT} */\nLoading...`);

        try {
            const data = await fetchCurrencies(controller.signal);
            const formatted = JSON.stringify(data, null, 2);
            setRatesCode(`/* ${CURRENCIES_ENDPOINT} */\n${formatted}`);
            setRatesStatus("success");
        } catch (err) {
            if (err?.name === "AbortError") return;

            const errorPayload = JSON.stringify(
                {
                    error: "Failed to load rates",
                    endpoint: CURRENCIES_ENDPOINT,
                    message: err instanceof Error ? err.message : String(err),
                },
                null,
                2
            );
            setRatesCode(`/* ${CURRENCIES_ENDPOINT} */\n${errorPayload}`);
            setRatesStatus("error");
        }
    };

    return {
        showRatesOnline,
        ratesStatus,
        ratesCode,
        toggleRatesOnline,
    };
}
