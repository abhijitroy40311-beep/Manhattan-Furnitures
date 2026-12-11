/**
 * Initializes optional Google Analytics 4 (GA4) or Google Tag Manager (GTM)
 * only when valid environment variables are supplied at build/runtime.
 * Never hardcodes placeholder or fabricated tracking IDs.
 */
export function initAnalytics(): void {
  if (typeof window === 'undefined') return;

  const ga4Id = (import.meta.env.VITE_GA4_MEASUREMENT_ID || '').trim();
  const gtmId = (import.meta.env.VITE_GTM_ID || '').trim();

  const w = window as unknown as {
    dataLayer?: Array<Record<string, unknown> | unknown[]>;
    gtag?: (...args: unknown[]) => void;
  };

  if (!Array.isArray(w.dataLayer)) {
    w.dataLayer = [];
  }

  if (ga4Id && /^G-[A-Z0-9]+$/i.test(ga4Id)) {
    const existing = document.querySelector(`script[src*="googletagmanager.com/gtag/js?id=${ga4Id}"]`);
    if (!existing) {
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`;
      document.head.appendChild(script);
    }
    w.gtag = (...args: unknown[]) => {
      w.dataLayer?.push(args);
    };
    w.gtag('js', new Date());
    w.gtag('config', ga4Id);
  }

  if (gtmId && /^GTM-[A-Z0-9]+$/i.test(gtmId)) {
    const existing = document.querySelector(`script[src*="googletagmanager.com/gtm.js?id=${gtmId}"]`);
    if (!existing) {
      w.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
      document.head.appendChild(script);
    }
  }
}
