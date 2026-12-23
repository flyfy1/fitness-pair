// Shared Integ.Life top bar (@integ-life/ui 0.8.3): product switcher, wordmark, app actions,
// language and the account area. The bar renders its own localized labels, so the
// document localizer skips it (data-no-i18n) and this module updates it on language change.
import '@integ-life/ui/static';
import '@integ-life/ui/styles.css';
import {readLanguage, saveLanguage, subscribeLanguage} from '../../../packages/gameplay/locale.js';
import {message} from '../../../packages/gameplay/i18n.js';
import {addFeedback} from './feedback-bar.js';
import {accountAPI, getSession, loginURL} from './account.js';

const svg = paths => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
const galleryIcon = svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9.5 5 2.5-5 2.5z"/>');
const playIcon = svg('<path d="M7 9h10a4 4 0 0 1 0 8 3 3 0 0 1-2.4-1.2L13.5 14h-3l-1.1 1.8A3 3 0 0 1 7 17a4 4 0 0 1 0-8Z"/><path d="M8.5 11.5v3M7 13h3M16 12.5h.01M17.5 14h.01"/>');

export const familyBarMarkup = () => `<integ-family-bar product="fitness" home-href="/" appearance="none" locale="${readLanguage()}" data-no-i18n translate="no"></integ-family-bar>`;

export function mountFamilyBar() {
  const bar = document.querySelector('integ-family-bar');
  if (!bar) return;
  let session = null;
  // Feedback in words, then the two icon links as one slot (the bar keeps two slots on a phone).
  // The report names the kind of page: an address or title here can identify somebody's clip.
  const page = `/${location.pathname.split('/')[1] || ''}`;
  const place = page === '/play' ? location.pathname : page;
  const paintFeedback = addFeedback(bar, {lang: readLanguage, item: () => `Hopmodo ${place}`, path: () => place});
  const links = document.createElement('div');
  links.className = 'il-actions';
  bar.querySelector('[data-il-actions]').append(links);
  async function signOut() {
    try {
      await accountAPI('/api/auth/logout', {method: 'POST', headers: {'X-CSRF-Token': session?.csrfToken || ''}});
      location.assign(location.pathname === '/shared' ? '/shared' : location.href);
    } catch { location.assign('/shared'); }
  }
  function render() {
    const language = readLanguage();
    bar.setAttribute('locale', language);
    bar.language = {value: language, options: [{value: 'en', label: 'English'}, {value: 'zh', label: '简体中文'}], onChange: value => saveLanguage(value)};
    links.innerHTML = [['/#arcade', message('landing.letsPlay'), playIcon], ['/gallery', message('landing.gallery'), galleryIcon]]
      .map(([href, label, icon]) => `<a class="il-control il-action" href="${href}" title="${label}" aria-label="${label}">${icon}</a>`).join('');
    paintFeedback();
    if (session?.user) {
      bar.signIn = null;
      bar.account = {
        // The session carries only an email; its local part stands in for a display name.
        name: session.user.name || String(session.user.email || '').split('@')[0], email: session.user.email,
        items: [{label: message('landing.mySharedClips'), href: '/shared'}, {label: message('landing.myClips'), href: '/library'}],
        signOutLabel: message('account.logout'), onSignOut: signOut,
      };
    } else {
      bar.account = null;
      // Accounts disabled: no sign-in. Session check failed: the account page explains and retries.
      bar.signIn = session === false ? {href: '/shared'} : session?.enabled ? {href: loginURL()} : null;
    }
  }
  render();
  subscribeLanguage(render);
  // data-session marks the settled account area (signed in, signed out or unavailable) for tests.
  const settle = value => { session = value; render(); bar.dataset.session = value?.user ? 'user' : 'none'; };
  getSession().then(settle, () => settle(false));
}
