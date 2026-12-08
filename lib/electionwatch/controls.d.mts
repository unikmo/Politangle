type Copy = {
  explorer: string; subtitle: string; filters: string; country: string; allCountries: string;
  countries: { US: string; DE: string }; topic: string; allTopics: string; policy: string; lenses: string;
  search: string; example: string; party: string; allParties: string; year: string; allYears: string;
  common: string; records: string; order: string; newest: string; oldest: string; noResults: string;
  positions: (n: number) => string; entries: (n: number) => string;
  election: (year: number) => string; allElections: string; earlier: string;
  infrastructureScope: string; script: string; about: string; coverage: string;
};
export const controls: Record<"en" | "de", Copy>;
export const shortcuts: [string, string, string][][];
export function normalize(value: unknown): string;
export function canonicalQuery(query: string): string;
export function readFilters(search: string): { q: string; topic: string; country: string; party: string; year: string; sort: "oldest" | "newest" };
