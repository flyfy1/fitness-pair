// "Feedback" in the Integ.Life family bar: opens the shared panel of discuss.integ.life (integ-life/integ-feedback,
// docs/widget.md). The panel's script is fetched on the first press; until then this is only a button.
const TEXT = {
  en: ['Feedback', 'Try again'], zh: ['反馈', '再试一次'], ja: ['ご意見', 'もう一度'], es: ['Opinión', 'Reintentar'],
  fr: ['Avis', 'Réessayer'], hi: ['प्रतिक्रिया', 'फिर कोशिश करें'], ar: ['ملاحظات', 'أعد المحاولة'], id: ['Masukan', 'Coba lagi'],
}
let loading
const load = () => window.IntegFeedback ? Promise.resolve() : (loading ||= new Promise((resolve, reject) => {
  const script = document.createElement('script')
  script.src = 'https://discuss.integ.life/v1/embed.js?v=2'
  script.dataset.placement = 'manual'
  script.onload = () => resolve()
  script.onerror = () => { script.remove(); loading = undefined; reject(new Error('feedback')) }
  document.head.append(script)
}))
/** Adds the button to a family bar. `lang` and `item` (what the report is about) are asked at every press. Returns a repaint for language changes. */
export function addFeedback(bar, { lang, item, path }) {
  const text = () => TEXT[String(lang()).toLowerCase().split('-')[0]] || TEXT.en
  const button = document.createElement('button')
  button.type = 'button'
  button.className = 'il-control header-feedback'
  button.style.cssText = 'flex:none;min-height:36px;margin:0;margin-inline-end:4px;padding:0 10px;border:1px solid var(--il-text);border-radius:10px;background:transparent;color:var(--il-text);font:600 14px/1.2 system-ui,-apple-system,sans-serif;white-space:nowrap'
  const paint = (failed) => { button.textContent = text()[failed === true ? 1 : 0] }
  button.addEventListener('click', () => {
    paint()
    load().then(() => window.IntegFeedback.open({ item: item ? item() : '', path: path ? path() : undefined, lang: lang(), theme: document.documentElement.dataset.integTheme || '' })).catch(() => paint(true))
  })
  paint()
  const actions = document.createElement('div')
  actions.setAttribute('data-il-actions', '')
  actions.append(button)
  ;(bar.querySelector('.il-bar-actions') || bar).prepend(actions) // the bar keeps this node through its own redraws
  return paint
}
