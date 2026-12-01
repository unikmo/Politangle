# PolitParadoxes specialist handoff
Task: implement global editorial hub; SPECIALIST. Execution: sequential passes, no separate agents invoked.
- Research: source links and dated claims in lib/politparadoxes.ts, from OECD, Bundestag, CBO, National Assembly, Crisis Group, OSCE, OBR, UN. Seven initial records. Remaining nine countries are research placeholders, not published allegations.
- Content: factual claims separated from limitations; no individual motives inferred, forecasts identified. Germany includes tax wedge and two parliamentary proposals; Döpfner case still requires direct evidence. Five-language interface; articles explicitly labeled English, not translated.
- Design: orange shell, white responsive cards, search and country buttons.
- Engineering: localized middleware rewrite, sitemap, navigation, evidence records. ElectionWatch reuses records later; no ElectionWatch page yet.
- QA challenge (separate sequential source review): filter includes country names; no unsupported diaspora or corruption assertions. Build and live browser not independently tested yet. Individual article routes, Learn consolidation, article translations and public-wide orange redesign remain outstanding. Not complete.

## Universal research expansion — 2026-11-30
SPECIALIST; sequential passes. Research: web search of academic, UN, OECD, IEA, IMF, ILO, Pew and WHO sources for 14 additional categories. Content: 14 records added with facts, contextual limits and links; commit ecd35df6b9bd3632465447e253888cc2afd9eca4. Engineering: existing schema retained, no country records changed. QA: separate structural check on refetched repository data: {"count":20,"uniqueIds":true,"uniqueTopics":true,"missing":[],"https":true,"sourceLinks":37}. Editorial challenge: avoid inferring individual motives from aggregate data, distinguish experimental results, estimates and laws. Some examples remain thematic rather than fully documented actor-level case studies; link-by-link full-text verification, translations and build QA not complete. No production release. Prior six universal entries not independently reverified in this pass.

## Editorial clarity pass
SPECIALIST, sequential Content, Engineering and QA passes. Content: 90 tailored questions, reader-facing context cleaned; no new factual claims. Engineering: expose thesis, searchable text and draft label; remove obsolete reviewed property access. QA: refetched data {"records":90,"theses":90,"uniqueTheses":90,"missing":0,"drafts":90}. Questions identify tensions, not necessarily empirically demonstrated contradictions. Full factual verification, depth, translations and build verification remain open. No production release.

## Batch 2: 70 investigations for Argentina, India, South Africa, Hungary, Norway, Canada, Italy (2026-11-30)
Scope: order from the handover of 30 Nov 2026. Branch `feature/politparadoxes-editorial` (draft PR #78), starting from `b165703`. Development branch only; nothing merged, deployed or released. Switzerland (10 more records, target 170) is a later step. ElectionWatch is out of scope.

### Result
- 70 new records added to `lib/politparadoxes.ts`, 10 for each of the seven countries; total 160 (90 existing preserved byte-for-byte, 70 new), all ids unique.
- Every new record: `editorialStatus: 'research-draft'`, `confidenceCertification: null`. Nothing is marked verified or certified. No 95/100 editorial score has been assigned or claimed to any record; that assessment has not been done.
- Each record separates "Documented" facts from allegations, projections and opinion, and carries a "Counterargument to weigh" and a "Limit" statement. Records that describe a policy tension rather than a demonstrated contradiction say so in the thesis ("A policy tension: ...").
- Texts remain English drafts; no translations were produced.

### Method and real verification evidence
1. Web searches identified candidate tensions and real source URLs for each topic. Search-engine summaries were treated only as leads.
2. Every cited URL was then fetched over HTTPS by script and each key figure, date or quotation used in the record was required to appear in the fetched page text (HTML stripped, case-folded). Result on the final run: 154 source checks across 151 unique URLs, 351 phrase checks, all passed (status 200, no missing phrases). Raw results: `docs/politparadoxes-batch2-source-checks.json`.
3. Claims or sources that failed a fetch or a phrase check were removed or rewritten rather than kept. Examples: IMF, Government of Norway (regjeringen.no), OECD, Norwegian Offshore Directorate, CIHI, JURIST, The Citizen, Times of Israel, ThePrint, The Wire and several others refused automated fetches (HTTP 403/406), so they are not cited and nothing in the records depends on them. No attempt was made to bypass those blocks.
4. Structural checks on the edited `lib/politparadoxes.ts` (script run with tsx): total 160; 15 country groups (7 new x 10, Universal 20, existing seven x 10); unique ids true; all required fields (id, country, topic, title, thesis, facts, context, sources, editorialStatus, confidenceCertification) present and non-empty (certification null); every source has a publisher and an https URL; the 90 existing records are identical to those at `b165703`; new records carry 154 source references across 151 unique URLs.
5. `tsc --noEmit` on the project: exit code 0. `npm run verify:engine`: 362 tests, 361 pass, 1 fail ("footer navigation is for contact, trust and legal information instead of repeating primary routes", /guides duplicated in footer). The same single failure occurs on the unmodified baseline, so it is pre-existing and unrelated to this change; it was not fixed here.
6. `next build` (run directly, skipping the `prebuild` hook because of the unrelated failing footer test below) completed with exit code 0.

### Topics replaced because the evidence was weak or unfetchable
- Argentina: federal autonomy / provincial transfers (the Congress outcome of the ATN veto was not confirmed); IMF waiver details (IMF pages not fetchable, so the IMF record rests on a think-tank analysis).
- India: federalism, growth-versus-jobs (generic) and the farm-sector economics were not developed; the farm record documents only the reversal.
- South Africa: electricity reliability (no fetched load-shedding statistic) is represented as an access-versus-planning-assumption tension only.
- Hungary: the Pride-ban record was dropped (no fetchable corroborating source) and replaced by Ukraine-accession positions; "Christian values" was not developed.
- Norway: agricultural protection (OECD pages blocked) and salmon-farming regulation (source blocked) were replaced by a gender-board-quota record; the EEA record rests on a single secondary source (see limits).
- Canada: the housing-incentive angle (principal-residence exemption) was not retrieved; the housing record documents competing gap estimates only.
- Italy: Mezzogiorno income-gap figures and tax amnesties were not retrieved; the autonomy and tax-gap records do not quantify them.

### Known limits and unverified items
- Records with a single fetched source (need a second independent source before any certification): ar-imf-reserves, za-inequality-gini, hu-single-bid, no-eea-sovereignty, ca-wait-times (updated after the follow-up pass below; five earlier single-source records now have a second fetched source).
- Records that rely partly on Wikipedia as a secondary source because primary pages were unavailable: no-eea-sovereignty, no-fiscal-rule, ca-seats-votes-2025 (figures to be replaced by Elections Canada / Norwegian government primary data).
- Primary documents (judgments, decrees, IMF/OECD reports, Elections Canada results) were mostly not retrieved; many records cite news or think-tank reporting of them.
- "Counterargument to weigh" statements are analytical framing, not quotations of named actors, unless a record attributes them to a named source. Individual actors' motives are not asserted.
- Allegation records (ar-libra, za-phala-phala) are labelled as allegations or non-final findings; the responses of the people concerned are only partly captured and must be added before any publication.
- Figures that sources report inconsistently (e.g. Hungary deficit revisions, Canadian housing-gap estimates, Italian tax-gap editions) are flagged in the relevant record's limit statement.
- Page and UI code were not changed; the country filter already lists these countries via `plannedCountries`. Live-browser QA of the 160-record page was not run.
- No production release. Not merged.

### Commit receipt and post-commit check
- Commit `a64ad1e` pushed to `origin/feature/politparadoxes-editorial` (parent `b165703`).
- After the push the database file was refetched from the remote branch: git blob `ce772a7c85e50b0e625ba6bb2180116adedf38fe`, identical to the local file. Re-running the structural check on that refetched copy against `b165703` gave: 160 records, 70 new (10 for each of the seven countries), 90 baseline records identical, unique ids true, no field problems.

### Follow-up editorial pass (same day)
- Second fetched, phrase-checked sources added to ar-libra (also now records Milei's denial that he endorsed $LIBRA and his statement that the post was personal), hu-cohesion-suspension, hu-russian-energy, ca-emissions-cap, no-deep-sea-mining and it-youth-neet (6 further source checks, all passing). New totals: 159 source references on the 70 new records, 156 unique URLs; 5 records still have a single source (listed above). 90 baseline records still identical, `tsc --noEmit` exit 0.
- Still not done: scored editorial review of any record, second sources for the five listed, primary-document retrieval, Phala Phala response beyond the president's denial already recorded.

### Independent review and corrections (2026-11-30)
- Ten independent reviewer agents (one per new country, three groups for the 90 existing records) re-fetched every cited source and scored all 160 records on the 95/100 rubric. None passed: new-country records scored 48-85 and existing records 38-83; by the reviewers' verdicts about 102 records need revision and about 58 should be replaced. Full reports: shared notes folder `politparadoxes-reviews`. No score above was assigned by the drafter.
- The confirmed errors in the 70 new records were corrected and every revised record's sources were re-fetched and phrase-checked (148 source checks, 401 phrase checks, 146 unique URLs, all passing; log in `docs/politparadoxes-batch2-source-checks.json`). Corrections included: removing claims no cited source supported (Argentina labour-reform CGT strike, Hungary Article 7 'fraud' statement, several counterarguments); fixing wrong figures or framing (Norway exit-tax rate, Hungary births percentage, Canada election vote share, JETP totals, C-5 title, Argentina NDC 'step back' versus the accounting caveat); adding omitted facts (Milei's denial, Fosen turbines operating after the ruling, Court referral in Phala Phala); and retitling records whose titles implied an undocumented promise.
- Sources the reviewers or my script could not fetch were removed rather than cited, so these records now have a single fetched source (second source needed before any certification): in-farm-laws, za-electricity-access, za-inequality-gini, hu-china-investment, hu-single-bid, no-eea-sovereignty, no-first-time-buyers, no-fiscal-rule, ca-wait-times.
- Still weak and flagged in each record's limit statement as candidates for replacement: ar-university-veto, ar-poverty-inflation, ar-ficha-limpia, ar-glacier-law, ar-labour-reform, in-manufacturing-share, in-criminal-candidates, hu-single-bid, no-eea-sovereignty, no-first-time-buyers, no-fiscal-rule, ca-supply-management, it-tax-gap, it-youth-neet, za-expropriation-act, za-icc-bashir-icj. These are policy tensions or statistics rather than documented promise-versus-outcome paradoxes.
- NOT done: the 90 existing records are unchanged and still carry the reviewers' findings (46 recommended for replacement, including `cm-exports`, whose claim the World Bank source contradicts, stray sentences from deleted drafts in fr-wealth, fr-education, us-literacy and un-self, and duplicate pairs). No record is verified or certified; all remain `research-draft`.


## Replacement of weak batch 2 records (2026-11-30)

Five new-batch records that reviewers rated as not genuine paradoxes were replaced with documented promise-versus-outcome or rule-versus-conduct cases. Every cited URL was fetched and phrase-checked (11 source checks, 0 failures; `docs/politparadoxes-replacements-source-checks.json`). Still `research-draft`; none verified or certified.

| Replaced id | New id | Subject |
|---|---|---|
| ar-poverty-inflation | ar-macri-zero-poverty | 2015 "zero poverty" pledge vs INDEC/Cedlas poverty data (Chequeado, Wilson Center) |
| ar-ficha-limpia | ar-olivos-party | Birthday party hosted after the president banned gatherings (Al Jazeera/Reuters, Buenos Aires Times) |
| ar-university-veto | ar-vip-vaccine | Early vaccination of allies; minister resigned (Buenos Aires Times, Al Jazeera) |
| ca-supply-management | ca-electoral-reform | 2015 pledge that it would be the last first-past-the-post election, dropped in 2017 (CBC, Global News) |
| it-tax-gap | it-fuel-excise | End of the temporary fuel-excise discount vs opposition claims about earlier stance (Pagella Politica, 9Colonne, Il Post) |

Counts remain 160 records, 10 per new country, unique ids, 90 originals unchanged; `tsc --noEmit` passes.

Not replaced (no stronger, multi-source candidate was found): ar-glacier-law, ar-labour-reform, hu-single-bid, in-manufacturing-share, in-criminal-candidates, it-youth-neet, no-eea-sovereignty, no-first-time-buyers, no-fiscal-rule. Candidates dropped for lack of a second fetchable source or a sourced pledge: India farm-income doubling target, Italy-Albania centres, Norway Centre Party exit. The 46 flagged existing records are untouched.

## Replacement of the remaining nine weak batch 2 records (2026-12-01)

The nine records still flagged as weak were replaced in place with documented promise-versus-outcome, rule-versus-conduct or allegation-versus-denial cases. Each cites two or three fetched sources; every URL was fetched and every quoted phrase checked (24 source checks, 0 failures; log in `docs/politparadoxes-replacements2-source-checks.json`). Sources that refused automated access (Euronews 406, regjeringen.no 403, ThePrint, Jurist-type sites) were not cited and no bypass was attempted.

| Replaced id | New id | Subject (sources) |
|---|---|---|
| ar-glacier-law | ar-andis-audios | Leaked audios attributed to the disability-agency chief: allegations and denials, no court finding cited (Buenos Aires Times, Chequeado) |
| ar-labour-reform | ar-kirchner-vialidad | Supreme Court upholds the Vialidad conviction; her claim of political motive (Al Jazeera, Buenos Aires Herald, NBC/AP) |
| hu-single-bid | hu-pegasus | Pegasus: denial, admission and the claim of legality (Direkt36, SecurityWeek/AP, CPJ) |
| in-manufacturing-share | in-demonetisation | 2016 cash ban and the 99.3% of notes returned (Al Jazeera, Arab News/AFP) |
| in-criminal-candidates | in-namami-gange | Ganga-cleaning pledge, 2020 spending window and committee findings (Mongabay India, The Tribune, Gulf News) |
| it-youth-neet | it-fornero-pledge | "Abolish Fornero" slogan vs pension rules in force (Pagella Politica x2, Money.it) |
| no-eea-sovereignty | no-centre-exit | Centre Party leaves government over EU energy directives (BusinessDay/Reuters, Barents Observer, Life in Norway) |
| no-first-time-buyers | no-norgespris | Norgespris fixed price and the cost estimate that rose (Store norske leksikon, tu.no x2) |
| no-fiscal-rule | no-solberg-shares | Spouse's share trading while Solberg was prime minister (News in English, The Local) |

Counts remain 160 records, 10 per new country, unique ids, 90 originals unchanged; `tsc --noEmit` and the structural validator pass. All records remain `research-draft`; none is verified or certified and none has been scored 95/100.

Known limits: ar-andis-audios rests on allegations and denials only (later court developments were seen in search results but not fetched, so they are not cited); in-namami-gange and no-norgespris draw on press reports of committee/budget figures, not primary documents; it-fornero-pledge treats the Lega slogan as a campaign statement and does not claim it was a formal government commitment. Still untouched: the 46 existing records flagged by reviewers (including `cm-exports`) and the single-source records listed above.

## France-Afrique section (2026-12-01)

Structure on `/politparadoxes`: International (records stored as `Universal`), France-Afrique (records stored with `country: "France-Afrique"`), and country-specific. Selecting France shows France-Afrique records first. The `Universal` data value is unchanged; only the label became International (en, de, es, fr, pt-br).

First batch, 7 research-draft records, 11 fetched source checks, 0 failures (`docs/politparadoxes-france-afrique-source-checks.json`): fa-cfa-reform, fa-military-withdrawals, fa-rwanda-duclert, fa-restitution-law, fa-maghreb-visas, fa-elf-affair, fa-ouagadougou.

Known limits: fa-military-withdrawals, fa-maghreb-visas and fa-ouagadougou rest on one source each. IMF, Euronews, Africanews and Quai Branly pages refused automated access or lacked the facts, so they are not cited. Nothing is scored or marked verified.
