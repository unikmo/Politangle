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
  assert.equal(Object.keys(comparisons).length, 11);
  assert.equal(Object.keys(dates).length, 10);
  for (const [k,v] of Object.entries(dates) as [string,{fundingPeriod: { from:string;through:string };recipients:unknown[]}][]) {
    const year = Number(k.split(':')[1]);
    assert.equal(v.fundingPeriod.from, `${year-1}-01-01`);
    assert.equal(v.fundingPeriod.through, `${year}-12-31`);
    assert.equal(v.recipients.length, 3);
  }
});

test('Coalition leaders are first, then partners, even after filtering', async () => {
  const {coalitionOrder,coalitionRole,timelineOrder} = await import('./electionwatch/ordering.mjs');
  const g2021 = terms.find((t: { year: number })=>t.year===2021);
  const g2013 = terms.find((t: { year: number })=>t.year===2013);
  assert.deepEqual(Array.from(coalitionOrder(g2021.parties,g2021.government),p=>p.name),
    ['SPD','Bündnis 90/Die Grünen','FDP','AfD','Die Linke']);
  assert.deepEqual(Array.from(coalitionOrder(g2013.parties,g2013.government),p=>p.name),
    ['CDU/CSU','SPD','Bündnis 90/Die Grünen','Die Linke']);
  assert.match(coalitionRole('FDP',g2021.government).label,/6\. Nov\. 2024/);
  assert.equal(coalitionRole('AfD',g2021.government).label,'');
  const mixed = [{country:'US',year:2020},{country:'DE',year:2021},{country:'DE',year:2013}];
  assert.deepEqual(timelineOrder(mixed).map(r=>r.year),[2021,2020,2013]);
  assert.deepEqual(timelineOrder(mixed,'oldest').map(r=>r.year),[2013,2020,2021]);
});
