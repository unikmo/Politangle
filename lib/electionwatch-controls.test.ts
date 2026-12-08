import { test } from 'node:test';
import assert from 'node:assert/strict';
import { canonicalQuery, controls, readFilters, shortcuts } from './electionwatch/controls.mjs';

test('clean ElectionWatch URLs restore every control to its default', () => {
  assert.deepEqual(readFilters(''), { q: '', topic: '', country: '', party: '', year: '', sort: 'newest' });
  assert.deepEqual(readFilters('?q=Infrastructure&topic=transport&country=US&party=Democratic&year=2016&sort=oldest'), {
    q: 'Infrastructure', topic: 'transport', country: 'US', party: 'Democratic', year: '2016', sort: 'oldest',
  });
  assert.deepEqual(readFilters('?partei=CDU%2FCSU&periode=2013'), {
    q: 'Mindestlohn', topic: '', country: 'DE', party: 'CDU/CSU', year: '2013', sort: 'newest',
  });
});

test('German shortcuts resolve to the original searches while preserving manual search text', () => {
  const all = shortcuts.flat();
  assert.equal(all.length, 12);
  for (const [, query, de] of all) assert.equal(canonicalQuery(de.toUpperCase()), query);
  assert.equal(canonicalQuery('  Deutsche Bahn  '), '  Deutsche Bahn  ');
  assert.equal(controls.de.countries.DE, 'Deutschland');
  assert.equal(controls.de.newest, 'Neueste zuerst');
});
