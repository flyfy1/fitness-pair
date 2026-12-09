import test from 'node:test';
import assert from 'node:assert/strict';
import {buildPageLocation, buildPageReferrer} from '../apps/arcade/src/analytics.js';

test('external Google referrer is reduced to its origin', () => {
  assert.equal(buildPageReferrer('https://www.google.com/search?q=x', 'fitness.integ.life'), 'https://www.google.com/');
});

test('same-host and empty referrers report empty', () => {
  assert.equal(buildPageReferrer('https://fitness.integ.life/clips/abc', 'fitness.integ.life'), '');
  assert.equal(buildPageReferrer('', 'fitness.integ.life'), '');
  assert.equal(buildPageReferrer('not a url', 'fitness.integ.life'), '');
});

test('page_location keeps utm tags in canonical order and drops other params', () => {
  assert.equal(
    buildPageLocation('/', '?foo=bar&utm_medium=test&utm_source=sitecheck'),
    'https://fitness.integ.life/?utm_source=sitecheck&utm_medium=test',
  );
  assert.equal(buildPageLocation('/', '?foo=bar'), 'https://fitness.integ.life/');
  assert.equal(buildPageLocation('/clips/xyz', '?utm_campaign=c'), 'https://fitness.integ.life/clips/:id?utm_campaign=c');
});

test('internal visits: ?internal=1 sets the family cookie, ?internal=0 clears it', async () => {
  const {internalVisit} = await import('../apps/arcade/src/analytics.js');
  const writes = [];
  let jar = '';
  const fake = (search) => ({
    location: {search},
    document: {
      get cookie() { return jar; },
      set cookie(value) { writes.push(value); jar = value.startsWith('integ_internal=1;') ? 'integ_internal=1' : ''; },
    },
  });
  assert.equal(internalVisit(fake('')), false);
  assert.equal(internalVisit(fake('?internal=1')), true);
  assert.equal(writes.at(-1), 'integ_internal=1; Domain=.integ.life; Path=/; Max-Age=63072000; SameSite=Lax; Secure');
  assert.equal(internalVisit(fake('')), true);
  assert.equal(internalVisit(fake('?internal=0')), false);
  assert.equal(writes.at(-1), 'integ_internal=; Domain=.integ.life; Path=/; Max-Age=0; SameSite=Lax; Secure');
});
