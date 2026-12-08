const MEASUREMENT_ID = 'G-H8EMFYZLZZ';
const GA_ROLLUP_ID = 'G-S3SWEL5RC8'; // shared integ.life rollup property (all sites, split by hostname)
const PRODUCTION_HOSTNAME = 'fitness.integ.life';
const PRODUCTION_ORIGIN = `https://${PRODUCTION_HOSTNAME}`;
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];

function reportPath(pathname) {
  if (/^\/clips\/[^/]+\/?$/.test(pathname)) return '/clips/:id';
  return pathname;
}

// integ.life convention (2026-12-08): keep only utm_* tags from the query string.
export function buildPageLocation(pathname, search) {
  const source = new URLSearchParams(search || '');
  const kept = new URLSearchParams();
  for (const key of UTM_KEYS) {
    const value = source.get(key);
    if (value !== null) kept.set(key, value);
  }
  const query = kept.toString();
  return PRODUCTION_ORIGIN + reportPath(pathname) + (query ? `?${query}` : '');
}

// External referrers are reduced to their origin; same-host or missing referrers report ''.
export function buildPageReferrer(referrer, hostname) {
  if (!referrer) return '';
  try {
    const url = new URL(referrer);
    if (url.hostname === hostname) return '';
    return `${url.origin}/`;
  } catch {
    return '';
  }
}

export function installGoogleAnalytics() {
  if (location.hostname !== PRODUCTION_HOSTNAME) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
  document.head.append(script);

  const pageLocation = buildPageLocation(location.pathname, location.search);
  const pageReferrer = buildPageReferrer(document.referrer, location.hostname);
  const params = { page_location: pageLocation, page_referrer: pageReferrer };
  window.gtag('js', new Date());
  window.gtag('config', MEASUREMENT_ID, params);
  window.gtag('config', GA_ROLLUP_ID, params);
}
