// The site language lives in the shared Integ.Life bar: a bar control when signed out,
// an item in the avatar menu when signed in.
export const siteLanguage = page => page.locator('integ-family-bar [data-il-language]');
export async function chooseLanguage(page, value) {
  const bar = page.locator('integ-family-bar[data-session]');
  await bar.waitFor({state: 'attached'});
  if (await bar.getAttribute('data-session') !== 'user') return siteLanguage(page).selectOption(value);
  await page.locator('integ-family-bar [data-il-menu-trigger]').click();
  await page.locator('integ-family-bar [data-il-menu] [data-il-language]').selectOption(value);
  await page.keyboard.press('Escape');
}
