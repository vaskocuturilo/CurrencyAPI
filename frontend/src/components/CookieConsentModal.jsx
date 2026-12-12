import { useEffect, useState } from "react";

const CookieConsentModal = () => {
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    let consentGiven;
    try {
      consentGiven = localStorage.getItem("cookie_consent");
    } catch {
      consentGiven = null;
    }

    if (!consentGiven) {
      const timer = setTimeout(() => setShowModal(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    try {
      localStorage.setItem("cookie_consent", "true");
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
    setShowModal(false);
  };

  if (!showModal) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 max-w-sm rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-soft md:left-auto md:right-4">
      <h2 className="mb-2 font-display text-lg font-semibold">This website uses cookies</h2>
      <p className="mb-4 text-sm text-muted-foreground">
        We use cookies to ensure you get the best experience on our website.
      </p>
      <div className="text-right">
        <button
          type="button"
          className="cursor-pointer rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
          onClick={handleAccept}
        >
          Got it
        </button>
      </div>
    </div>
  );
};

export default CookieConsentModal;
