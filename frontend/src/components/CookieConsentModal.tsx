// @ts-ignore
import React, { useEffect, useState } from 'react';

const CookieConsentModal: React.FC = () => {
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const consentGiven = localStorage.getItem('cookie_consent');
    if (!consentGiven) {
      setTimeout(() => setShowModal(true), 1000); // Show after 1 sec
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie_consent', 'true');
    setShowModal(false);
  };

  if (!showModal) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 bg-white shadow-xl border rounded-lg p-4 z-50 max-w-sm">
      <h2 className="text-lg font-semibold mb-2">This website uses cookies</h2>
      <p className="text-sm text-gray-700 mb-4">
        We use cookies to ensure you get the best experience on our website.
      </p>
      <div className="text-right">
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          onClick={handleAccept}
        >
          Got it
        </button>
      </div>
    </div>
  );
};

export default CookieConsentModal;