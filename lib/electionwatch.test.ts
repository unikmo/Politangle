import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const text = readFileSync(new URL('./electionwatch/feed.js', import.meta.url), 'utf8');
const { records, dates, terms, comparisons, aliases } = runInNewContext(text.replace(/^export .*$/m, '') +
  '\n({records: EW_REGISTER.records, dates: EW_PARTY_ACTIONS, terms: ELECTIONWATCH_DATA.topics[0].terms, comparisons:EW_VOTE_COMPARISONS,aliases:EW_REGISTER.aliases})');

test('ElectionWatch public feed excludes unreviewed research rows', () => {
  assert.deepEqual(Array.from(records as {issue:string;year:number;title:string}[]).filter(r=>r.issue!=="Infrastructure"||r.year===2020).map(r=>r.title).sort(),
    ['Enact universal background checks', 'Expand eligibility for Veterans Affairs benefits', 'Improve drinking water and replace lead pipes', 'Increase public investment in broadband', 'Let Medicare negotiate drug prices for all purchasers', 'Make the Child Tax Credit easier for working families to claim', 'Pass Lilly Ledbetter legislation', 'Raise federal minimum wage to $15', 'Rejoin the Paris Agreement', 'Upgrade roads, bridges and public transit', 'Work to authorize up to $10,000 in student debt relief']);
  assert.deepEqual(Array.from(terms, (t: { year: number }) => t.year), [2013, 2021]);
  assert.equal(Object.keys(comparisons).length, 31);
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

test('U.S. infrastructure includes verified platform, action and outcome across election cycles', () => {
  const infrastructure=Array.from(records as {country:string;year:number;party:string;title:string;keys:string[];source:string[];measure:string;outcome:string;outcomeSources:string[]}[]).filter(r=>r.keys.includes('infrastructure'));
  assert.equal(infrastructure.length,14);
  assert.deepEqual([...new Set(infrastructure.map(r=>r.year))].sort((a,b)=>a-b), [1972,1976,1980,1984,1988,1996,2004,2008,2012,2016,2020]);
  const all=Object.values(comparisons) as {country:string;year:number;party:string;recordTitle:string;vote:string;date:string;sources:string[]}[];
  for(const r of infrastructure){
    const comparison=all.find(v=>v.country===r.country&&v.year===r.year&&v.party===r.party&&v.recordTitle===r.title);
    assert.ok(r.measure&&r.source[0].includes('presidency.ucsb.edu')&&r.outcomeSources.length);
    assert.ok(comparison&&comparison.vote&&comparison.sources.length>=3, r.measure);
    assert.ok(+comparison.date.slice(0,4)>=r.year&&+comparison.date.slice(0,4)<=r.year+4);
  }
  assert.match(all.find(v=>v.year===1976&&v.recordTitle.includes('rural roads'))!.vote,/Voice vote/);
  assert.match(all.find(v=>v.year===2016&&v.recordTitle.includes('bridges'))!.vote,/230–2.*No Senate vote/);
  assert.match(infrastructure.find(r=>r.year===2016)!.outcome,/did not become law/);
});
