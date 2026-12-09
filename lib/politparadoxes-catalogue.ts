import { paradoxes } from './politparadoxes';
import { reviewedCases } from './politparadoxes-reviewed';
import { franceAfrique } from './politparadox-france-afrique';

export type CatalogueArticle = {
  id: string;
  country: string;
  topic: string;
  title: string;
  summary: string;
  sections: readonly (readonly [string, string])[];
  sources: readonly (readonly [string, string])[];
  search?: string;
  de?: Pick<CatalogueArticle, 'topic' | 'title' | 'summary' | 'sections'>;
};

const publicContext: Record<string, string> = {
  'fa-senegal-base-employment': 'Job losses following a base handover do not on their own establish the handover’s net economic effect or settle the question of sovereignty.',
  'fa-senegal-constitutional-election-2024': 'The decision concerns Senegal’s own electoral institutions. It does not show French intervention.',
  'za-phala-phala': 'The parliamentary panel’s finding was preliminary. It was not a court judgment of wrongdoing.',
  'gb-fuel': 'The borrowing estimate assumes the freeze lasts longer than the announced policy. It is not a realised cost.',
};
const reviewedIds = new Set(reviewedCases.map(c => c.id));
export const readerText = (value: string) => value
  .split(/(?:^|\s)Editorial (?:evidence )?disposition\b/i)[0]
  .replace(/[^.!?]*(?:(?:the|an?|this) (?:earlier|original|prior|previous|current) (?:research )?draft|in this (?:editorial )?review|independent(?:ly)? (?:claim verification|verified|reconciled)|not (?:yet )?been (?:established in the editorial evidence record|reconciled|certified)|editorial (?:review|certification)|final certification|(?:unverified )?research lead|(?:earlier |previous |archived |master )+(?:draft|record)|this execution|this pass|internal (?:register|review|notes?)|claim-specific receipt)[^.!?]*[.!?]?\s*/gi, ' ')
  .replace(/\bPrior research (?:reports?|summary)\s*\([^)]*\):\s*/gi, '')
  .replace(/(^|[.!?]\s+)(?:Further work:\s*)?(?:Obtain|Retrieve|Retain to test|Use early|Do not imply|Do not infer|Do not generalise|Do not attribute|Do not present|A second source should be added|No operational or weapons details included)\b[^.!?]*[.!?]?\s*/gi, '$1')
  .replace(/[^.!?]*(?:\b(?:not independently (?:inspected|established|obtained|checked|rechecked|assessed)|(?:was|were) retrieved as indexed text|the (?:sources?|record) (?:fetched|does not cover)|retained under [a-z]{2}-[a-z-]+|before (?:publication|public admission|stronger conclusions))\b)[^.!?]*[.!?]?\s*/gi, ' ')
  .replace(/\b(?:Counterargument to weigh|Limit|Opinion, not fact|Critics' view):\s*/gi, '')
  .replace(/\b(?:no wrongdoing is established by this record|this record does not (?:establish|measure)|this investigation does not (?:establish|measure))\b/gi, match => match.startsWith('no wrongdoing') ? 'the available evidence does not establish wrongdoing' : 'the available evidence does not ' + match.split(' ').pop())
  .replace(/\b(?:this (?:record|investigation) (?:examines|reports|focuses on|concerns|covers)|(?:the )?cited (?:research|sources|publications)|the sources reviewed)\b/gi, match => match.toLowerCase().startsWith('this ') ? 'The issue is' : 'the available sources')
  .replace(/[^.!?]*(?:\b(?:not (?:checked|rechecked|retrieved|located|fetched|verified|established here|asserted)|reviewed source record|before certification|claim-specific receipt|editorial evidence record|source fetched|available in this record|in the sources fetched|in this record|research pass|cross-reference fa-|link to fa-|A second source should be added|this record (?:does not|makes no|sets no|takes no))\b)[^.!?]*[.!?]?\s*/gi, ' ')
  .replace(/\s{2,}/g, ' ')
  .trim()
  .replace(/^[a-z]/, c => c.toUpperCase());

// Do not send the archive, its workflow notes, or a status field to the browser.
export const catalogueArticles: readonly CatalogueArticle[] = [
  ...reviewedCases,
  ...paradoxes.filter(c => !reviewedIds.has(c.id)).map(c => ({
    id: c.id,
    country: c.country,
    topic: readerText(c.topic),
    title: readerText(c.title),
    summary: readerText(c.thesis),
    sections: [
      ['evidence', readerText(c.facts)],
      ['context', readerText(publicContext[c.id] ?? c.context)],
    ].filter((pair): pair is [string, string] => !!pair[1]),
    sources: [...new Map(c.sources.map(s => [s.url, [s.publisher, s.url] as const])).values()],
  })),
];
export const catalogueCountries = [...new Set(catalogueArticles.map(c => c.country))].filter(c => c !== franceAfrique && c !== 'Universal').sort();
