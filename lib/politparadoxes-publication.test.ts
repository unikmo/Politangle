import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { paradoxes } from './politparadoxes';
test('public candidate release has exactly the approved IDs and no protected investigations',()=>{
  assert.deepEqual(paradoxes.map(p=>p.id).sort(), ["ar-digital-device-access","ar-imf-reserves","ar-industrial-capacity","ar-olivos-party","br-carbon","br-electricity","br-growth","br-oil","br-poverty","br-quotas","br-sanitation","br-tax","br-trade","br-women","ca-wait-times","ch-nuclear-disarmament-treaty","cm-debt","cm-exports","cm-forest","cm-growth","cm-oil","cm-representation","cm-textbooks","cm-work","de-berlin-election-review","de-debt","de-electoral-reform","de-hospital-financing","de-income","de-lobby-register","de-parliamentary-transparency","de-pay","de-pensions","fr-apprenticeship-controls","fr-civil-justice-delays","fr-climate","fr-debt","fr-employment","fr-housing","fr-industry","fr-medicine-supply-resilience","fr-pension","fr-primary-care-access","fr-renovation-measured-savings","fr-spending","fr-training-procurement-target","fr-wealth","gb-aviation","gb-border-administration","gb-climate","gb-gp-capacity-experience","gb-housing","gb-nhs","gb-pensions","gb-sovereignty","gb-water","hu-cohesion-suspension","in-coal-net-zero","in-farm-laws","in-groundwater-local-stress","in-shutdowns","in-urban-sewage-capacity","in-water-functionality","it-healthcare-access","it-protected-land-target","it-real-household-income","tr-deposits","tr-freedom","tr-inflation","tr-reconstruction","un-aid-target","un-corruption","un-democracy","un-diaspora","un-environment","un-equality","un-fiscal","un-freedom","un-income","un-literacy","un-loyalty","un-market","un-peace","un-religion","un-representation","un-self","un-sovereignty","un-taxation","un-wealth","un-workers","us-chips-research-delivery","us-crop-insurance-income","us-fiscal","us-grocery-purchasing-power","us-health","us-immigration","us-literacy","us-market","us-procurement-competition","us-productivity-compensation","us-retirement-benefit-access","us-securities-enforcement-remedies","us-tipped-wage-floor","us-veterans-pacific-access","us-well-reclamation-bonds","za-electricity-access","za-financial-inclusion","za-food-access","za-grant-reach","za-inequality-gini","za-medical-aid-regions"]);
  assert.equal(paradoxes.length,111);
  assert.ok(paradoxes.every(p=>p.country!=='France-Afrique'&&p.context.includes('final editorial certification are not complete')&&p.sources.length>0));
});
test('public projection contains only reader-facing fields',()=>{
  for(const p of paradoxes) assert.deepEqual(Object.keys(p).sort(), ['context','country','facts','id','sources','thesis','title','topic']);
  assert.doesNotMatch(readFileSync('lib/politparadoxes.ts','utf8'), /^\s*import\s/m);
});
test('published research is included in sitemap',()=>{
  assert.match(readFileSync('app/politparadoxes/layout.tsx','utf8'), /index: true/);
  assert.match(readFileSync('app/sitemap.ts','utf8'), /['"]\/politparadoxes['"]/);
});
