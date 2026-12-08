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
