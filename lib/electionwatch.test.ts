import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const text = readFileSync(new URL('./electionwatch/feed.js', import.meta.url), 'utf8');
const { records, dates, terms, comparisons, aliases } = runInNewContext(text.replace(/^export .*$/m, '') +
  '\n({records: EW_REGISTER.records, dates: EW_PARTY_ACTIONS, terms: ELECTIONWATCH_DATA.topics[0].terms, comparisons:EW_VOTE_COMPARISONS,aliases:EW_REGISTER.aliases})');

test('ElectionWatch public feed excludes unreviewed research rows', () => {
  assert.deepEqual(Array.from(records, (r: { title: string }) => r.title).sort(),
    ['Enact universal background checks', 'Expand eligibility for Veterans Affairs benefits', 'Improve drinking water and replace lead pipes', 'Increase public investment in broadband', 'Let Medicare negotiate drug prices for all purchasers', 'Make the Child Tax Credit easier for working families to claim', 'Pass Lilly Ledbetter legislation', 'Raise federal minimum wage to $15', 'Rejoin the Paris Agreement', 'Upgrade roads, bridges and public transit', 'Work to authorize up to $10,000 in student debt relief']);
  assert.deepEqual(Array.from(terms, (t: { year: number }) => t.year), [2013, 2021]);
  assert.equal(Object.keys(comparisons).length, 18);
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


test('The additional search shortcuts lead to sourced records', () => {
  for (const [label, expected] of [['Prescription drug prices','health'],['Climate policy','environment'],['Student debt','education'],['Infrastructure','transport'],['Gun safety','law'],['Child tax credit','welfare'],['Broadband access','tech'],['Clean drinking water','lands'],['Veterans’ health','health']]) {
    const match = aliases.find((a: { words: string[] }) => a.words.includes(label));
    const row = records.find((r: { keys: string[] }) => r.keys.includes(match?.id));
    assert.equal(row?.topic,expected);
    assert.ok(row.source.length && row.outcomeSources.length);
    if(label==='Prescription drug prices') assert.equal(comparisons['US:2020:Democratic:2022-08-12'].verdict,'partial');
    else if(expected==='environment'||expected==='education') assert.match(row.voteException,/^No vote/);
    else assert.ok(Object.values(comparisons).some((v: any)=>v.recordTitle===row.title&&v.sources.length>=3));
  }
});


test('Omnibus roll calls preserve distinct promise comparisons', () => {
  const infrastructureComparisons=Object.values(comparisons).filter((v: any)=>v.date==='2021-11-05') as {recordTitle:string}[];
  assert.deepEqual(infrastructureComparisons.map(v=>v.recordTitle).sort(),[
    'Improve drinking water and replace lead pipes',
    'Increase public investment in broadband',
    'Upgrade roads, bridges and public transit',
  ]);
});
