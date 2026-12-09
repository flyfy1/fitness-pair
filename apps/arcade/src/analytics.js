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

/**
 * Internal visits (the owner's own devices): `?internal=1` on any integ.life page sets the cookie
 * `integ_internal=1` for .integ.life, `?internal=0` removes it; while it is set nothing is loaded or sent.
 * Copy of internalVisit in the shared loader ./gtm.ts (that file is loaded lazily, after this check must run);
 * keep the cookie string and regex identical.
 */
export function internalVisit(win = window) {
  try {
    const flag = new URLSearchParams(win.location.search).get('internal');
    const cookie = (value, age) =>
      (win.document.cookie = `integ_internal=${value}; Domain=.integ.life; Path=/; Max-Age=${age}; SameSite=Lax; Secure`);
    if (flag === '0') cookie('', 0);
    else if (flag !== null) cookie('1', 63072000);
    return /(?:^|;\s*)integ_internal=1(?:;|$)/.test(win.document.cookie);
  } catch {
    return false;
  }
}

// The family GTM loader (./gtm.ts), once analytics started on the production host; null otherwise.
let gtmReady = null;

/** Cross-site game conversion (game_start / game_complete) for the family container; no-op when analytics is off. */
export function trackGameRound(name, gameId) {
  gtmReady?.then((gtm) => gtm.gtmEvent(name, { item: gameId })).catch(() => {});
}

export function installGoogleAnalytics() {
  if (location.hostname !== PRODUCTION_HOSTNAME || internalVisit(window)) return;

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

  // The family GTM container and the universal events (shared ./gtm.ts). It never sends page_view; it gets the
  // same sanitized page fields as the page_view above (the config page_view takes the shell's document.title).
  const page = { page_location: pageLocation, page_title: document.title, page_referrer: pageReferrer };
  gtmReady = import('./gtm');
  gtmReady.then((gtm) => gtm.startGtm({ ga_id: MEASUREMENT_ID, kind: 'game', ...page })).catch(() => {});
}
