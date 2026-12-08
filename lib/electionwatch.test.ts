import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const text = readFileSync(new URL('./electionwatch/feed.js', import.meta.url), 'utf8');
const { records, dates, terms, comparisons } = runInNewContext(text.replace(/^export .*$/m, '') +
  '\n({records: EW_REGISTER.records, dates: EW_PARTY_ACTIONS, terms: ELECTIONWATCH_DATA.topics[0].terms, comparisons:EW_VOTE_COMPARISONS})');

test('ElectionWatch public feed excludes unreviewed research rows', () => {
  assert.deepEqual(Array.from(records, (r: { title: string }) => r.title).sort(),
    ['Pass Lilly Ledbetter legislation', 'Raise federal minimum wage to $15']);
  assert.deepEqual(Array.from(terms, (t: { year: number }) => t.year), [2013, 2021]);
  assert.equal(Object.keys(comparisons).length, 10);
  assert.equal(Object.keys(dates).length, 10);
  for (const [k,v] of Object.entries(dates) as [string,{fundingPeriod: { from:string;through:string };recipients:unknown[]}][]) {
    const year = Number(k.split(':')[1]);
    assert.equal(v.fundingPeriod.from, `${year-1}-01-01`);
    assert.equal(v.fundingPeriod.through, `${year}-12-31`);
    assert.equal(v.recipients.length, 3);
  }
});
