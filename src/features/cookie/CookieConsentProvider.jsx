'use client';

import { CookieConsent } from './CookieConsent';

export function CookieConsentProvider() {
  const handleConsentChange = (prefs) => {
    if (prefs.analytics) {
      // Enable analytics tracking here
    }
    if (prefs.marketing) {
      // Enable marketing/attribution tags here
    }
  };

  return (
    <CookieConsent
      storageKey="cookie-consent"
      version="1"
      privacyHref="/privacy"
      onChange={handleConsentChange}
    />
  );
}
