import { cfaCase, franceAfrique } from './politparadox-france-afrique';

export type Version = {
  topic: string; title: string; summary: string; sections: readonly (readonly [string,string])[];
};
export type ReviewedCase = Version & {
  id: string; country: string; search?: string; de?: Version;
  sources: readonly (readonly [string,string])[];
};

// Only cases with a sourced commitment, named actions, an observable outcome
// and an evidenced gap belong here. The old 425-case archive is not imported.
export const reviewedCases: readonly ReviewedCase[] = [
  { ...cfaCase, country: franceAfrique, search: 'Ivory Coast CFA franc WAMU UEMOA WAEMU ECOWAS' },
  {
    id: 'de-justice', country: 'Germany', topic: 'Inheritance tax', search: 'Erbschaftsteuer SPD Cum-Ex',
    title: 'The SPD pledged to curb inheritance tax privileges. It voted down a proposal to remove a major relief.',
    summary: 'The 2016 relief was used on 45 large inheritances and gifts in 2024. The federal government reported €3.4 billion waived and €182 million still due across those cases.',
    sections: [
      ['Why it mattered', 'The CDU/CSU and SPD passed a reform in 2016 under which recipients of qualifying business assets could ask for inheritance or gift tax to be waived if their available assets were insufficient to pay it. The relief matters because receiving a very large business can still result in a substantial tax waiver.'],
      ['What the SPD promised', 'In its 2025 federal election programme, the SPD pledged to end excessive tax privileges on large business fortunes and proposed an effective minimum tax for large business assets.'],
      ['Who voted for what', 'On 8 October 2026 the Greens proposed replacing the relief for qualifying transfers above €26 million with flexible payment deferrals. The SPD, CDU/CSU and AfD backed the committee recommendation to reject the motion. The Greens and Die Linke opposed rejection. The SPD cast 110 votes to reject, zero against rejection; ten SPD members did not vote.'],
      ['What voters got', 'The vote left that relief in place. The Greens’ proposal was not the SPD’s own minimum-tax plan, so the vote shows the SPD blocked this particular route to reducing the privilege, not that it abandoned every possible reform. The €3.4 billion is the amount waived in 2024, not a forecast of the revenue this motion would have produced.'],
    ],
    de: {
      topic: 'Erbschaftsteuer', title: 'Die SPD wollte Erbschaftsteuerprivilegien abbauen. Einen Antrag zum Abbau lehnte sie ab.',
      summary: 'Bei 45 großen Erbschaften und Schenkungen wurden 2024 insgesamt 3,4 Milliarden Euro erlassen. 182 Millionen Euro blieben fällig.',
      sections: [
        ['Warum es darauf ankam', 'CDU/CSU und SPD beschlossen 2016: Wer begünstigtes Betriebsvermögen erbt oder geschenkt bekommt, kann einen Steuererlass beantragen, wenn das verfügbare Vermögen nicht ausreicht. So kann selbst bei sehr großen Übertragungen ein erheblicher Teil der Steuer entfallen.'],
        ['Was die SPD versprach', 'Im Bundestagswahlprogramm 2025 wollte die SPD übermäßige Steuerprivilegien für große Unternehmensvermögen abschaffen und eine effektive Mindestbesteuerung einführen.'],
        ['Wer wie abstimmte', 'Am 8. Oktober 2026 wollten die Grünen den Steuererlass bei begünstigten Übertragungen ab 26 Millionen Euro durch flexible Stundungen ersetzen. SPD, CDU/CSU und AfD stimmten für die Ablehnung des Antrags. Die Grünen und Die Linke stimmten gegen die Ablehnung. Bei der SPD stimmten 110 für die Ablehnung, niemand dagegen; zehn stimmten nicht ab.'],
        ['Was dabei herauskam', 'Der Steuererlass blieb nach dieser Abstimmung bestehen. Der Grünen-Antrag war nicht der eigene Mindeststeuerplan der SPD. Die Abstimmung zeigt, dass die SPD diesen konkreten Weg blockierte. Die 3,4 Milliarden Euro sind die 2024 erlassenen Steuern, keine Schätzung möglicher Mehreinnahmen.'],
      ],
    },
    sources: [
      ['SPD · 2025 election programme', 'https://www.spd.de/bundestagswahl/programm/uebersicht/ii-ein-neuer-aufschwung-fuer-deutschland'],
      ['Bundestag · 2016 reform', 'https://www.bundestag.de/webarchiv/textarchiv/2016/kw25-ak-erbschaftssteuer-428998'],
      ['Bundestag · 2024 relief figures', 'https://www.bundestag.de/presse/hib/kurzmeldungen-1114018'],
      ['Bundestag · Greens’ proposal and individual votes on rejection', 'https://www.bundestag.de/parlament/plenum/abstimmung/abstimmung/?id=1026'],
    ],
  },
  {
    id: 'ca-electoral-reform', country: 'Canada', topic: 'Electoral reform', search: 'FPTP proportional representation Trudeau',
    title: 'Trudeau’s Liberals promised a new voting system. Canada kept the old one.',
    summary: 'The Liberals said 2015 would be the last federal election under first-past-the-post. They dropped the pledge in 2017, and Canadians voted under the same rules in 2019.',
    sections: [
      ['Why change was on the table', 'Under first-past-the-post, the candidate with the most votes in each district wins even without a majority. A party’s share of seats can differ sharply from its share of votes nationwide.'],
      ['What was promised', 'Justin Trudeau’s Liberal government used its December 2015 Speech from the Throne to pledge that the federal election held that October would be the last under first-past-the-post. It did not commit to a specific replacement.'],
      ['Who wanted what', 'A House of Commons committee recommended that the government develop a proportional option and put it to a referendum. In February 2017 the Trudeau government said it would no longer pursue a change, arguing that consultations had not identified a clear preference or consensus on a replacement.'],
      ['What voters got', 'Canada still used first-past-the-post in the 2019 federal election. The government did consult on alternatives, but it did not deliver the promised change to how votes elect MPs.'],
    ],
    sources: [
      ['Government of Canada · 2015 Speech from the Throne', 'https://www.canada.ca/en/privy-council/campaigns/speech-throne/making-real-change-happen.html'],
      ['Elections Canada · Consultations and government response', 'https://elections.ca/content.aspx?dir=his%2Fchap4&document=index&lang=e&section=res'],
      ['Elections Canada · 2016–17 departmental report', 'https://publications.gc.ca/collections/collection_2017/elections/SE2-16-2017-eng.pdf#page=11'],
      ['Elections Canada · 2019 official results', 'https://www.elections.ca/content.aspx?section=res&dir=rep/off/43gedata&document=index&lang=e'],
    ],
  },
  {
    id: 'gb-hs2-delivery', country: 'United Kingdom', topic: 'Rail infrastructure', search: 'HS2 Manchester railway',
    title: 'Boris Johnson backed HS2 to Manchester. Rishi Sunak cancelled that leg.',
    summary: 'The Conservative government backed a new high-speed line north of Birmingham in 2020. In 2023 it cut the part that would have taken HS2 to Manchester.',
    sections: [
      ['Why the route mattered', 'HS2 was designed to add rail capacity between London, the Midlands and northern England. The Manchester leg would have extended the new high-speed tracks north from the West Midlands.'],
      ['What was promised', 'In February 2020, after an independent review disclosed cost and delivery problems, Boris Johnson’s Conservative government confirmed it would proceed with HS2 and draw up an integrated plan for the northern routes.'],
      ['What changed', 'In October 2023 Rishi Sunak’s Conservative government cancelled phases 2a and 2b to Crewe and Manchester. It cited cost increases and put forward a package of alternative transport investment. The National Audit Office documented cost overruns and delays before the decision.'],
      ['What passengers got', 'Work continued on the southern line, but the dedicated high-speed route from the West Midlands to Manchester was removed from HS2. Other transport projects do not deliver that cancelled section.'],
    ],
    sources: [
      ['UK Government · 2020 decision to proceed', 'https://www.gov.uk/government/news/pm-confirms-hs2-will-go-ahead-alongside-revolution-in-local-transport'],
      ['Department for Transport · 2023 accounting officer letter', 'https://assets.publishing.service.gov.uk/media/655f8f530c7ec8001195bd99/accounting-officer-assessment-of-decision-to-complete-phase-1-of-hs2-letter-from-dft-permanent-secretary-to-public-accounts-commitee.pdf#page=1'],
      ['National Audit Office · Review of Phase 2 cancellation', 'https://www.nao.org.uk/reports/hs2-update-following-cancellation-of-phase-2/'],
    ],
  },
];

export const publishedCountries = [...new Set(reviewedCases.map(c => c.country))].filter(c => c !== franceAfrique).sort();

export function findReviewedCases(country: string, search: string) {
  const clean = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  return reviewedCases.filter(c => {
    if (country && c.country !== country) return false;
    const full = clean([c.country,c.topic,c.title,c.summary,c.search,c.de?.title,c.de?.topic,...c.sections.flat(),...(c.de?.sections.flat() ?? [])].join(' '));
    return clean(search).split(/\s+/).every(word => full.includes(word));
  });
}
