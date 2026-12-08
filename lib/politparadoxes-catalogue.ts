import { paradoxes } from './politparadoxes';
import { reviewedCases } from './politparadoxes-reviewed';
import { franceAfrique } from './politparadox-france-afrique';

const reviewedIds = new Set(reviewedCases.map(c => c.id));
export const researchCases = paradoxes.filter(c => !reviewedIds.has(c.id));
export const catalogueCountries = [...new Set(paradoxes.map(c => c.country))].filter(c => c !== franceAfrique && c !== 'Universal').sort();
export const readerText = (value: string) => value.split(/\s*Editorial evidence disposition\s*\(/i)[0].trim();
const clean = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

export function findResearchCases(country: string, search: string) {
  const words = clean(search).split(/\s+/).filter(Boolean);
  return researchCases.filter(c => {
    if (country && c.country !== country && !(country === 'France' && c.country === franceAfrique)) return false;
    if (!words.length) return true;
    const full = clean([c.country, c.title, c.topic, c.thesis, readerText(c.facts)].join(' '));
    return words.every(word => full.includes(word));
  });
}
