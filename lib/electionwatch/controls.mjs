export const shortcuts = [
  [
    ["Minimum wage", "Minimum wage", "Mindestlohn"],
    ["Civil rights", "Civil Rights & Liberties", "Bürgerrechte"],
    ["Campaign finance", "Campaign finance", "Wahlkampffinanzierung"],
    ["Drug prices", "Prescription drug prices", "Arzneimittelpreise"],
    ["Climate policy", "Climate policy", "Klimapolitik"],
    ["Student debt", "Student debt", "Studienschulden"],
  ],
  [
    ["Infrastructure", "Infrastructure", "Infrastruktur"],
    ["Gun safety", "Gun safety", "Waffenrecht"],
    ["Child tax credit", "Child tax credit", "Kinder-Steuergutschrift"],
    ["Broadband access", "Broadband access", "Breitbandausbau"],
    ["Clean drinking water", "Clean drinking water", "Sauberes Trinkwasser"],
    ["Veterans’ health", "Veterans’ health", "Gesundheit von Veteranen"],
  ],
];

export const controls = {
  en: {
    explorer: "ElectionWatch issue explorer", subtitle: "Campaign promises, votes and outcomes.",
    filters: "Search and filters", country: "Country", allCountries: "All countries",
    countries: { US: "United States", DE: "Germany" },
    topic: "Topic", allTopics: "All topics", policy: "Policy areas", lenses: "Cross-cutting lenses",
    search: "Search an issue", example: "e.g. minimum wage", party: "Party", allParties: "All parties",
    year: "Year", allYears: "All years", common: "Common issues", records: "Election records",
    order: "Order", newest: "Newest first", oldest: "Oldest first", noResults: "No reviewed entries for these filters.",
    positions: n => n === 1 ? "1 position" : n + " positions",
    entries: n => n === 1 ? "1 entry" : n + " entries",
    election: year => year + " election", allElections: "All election years", earlier: "Earlier context: ",
    infrastructureScope: "Selected U.S. federal transport records, not a complete history of infrastructure bills or party platforms.",
    script: "Enable JavaScript to filter ElectionWatch records.", about: "About the data",
    coverage: "Coverage is limited to selected, source-checked U.S. and German federal records. A missing entry is not evidence that a party had no position. A vote is compared with a promise only where the underlying measure and pledge were checked together.",
  },
  de: {
    explorer: "Themensuche von ElectionWatch", subtitle: "Wahlversprechen, Abstimmungen und Ergebnisse.",
    filters: "Suche und Filter", country: "Land", allCountries: "Alle Länder",
    countries: { US: "Vereinigte Staaten", DE: "Deutschland" },
    topic: "Thema", allTopics: "Alle Themen", policy: "Politikfelder", lenses: "Querschnittsthemen",
    search: "Thema suchen", example: "z. B. Mindestlohn", party: "Partei", allParties: "Alle Parteien",
    year: "Jahr", allYears: "Alle Jahre", common: "Häufig gesuchte Themen", records: "Wahlübersicht",
    order: "Sortierung", newest: "Neueste zuerst", oldest: "Älteste zuerst", noResults: "Keine geprüften Einträge für diese Auswahl.",
    positions: n => n === 1 ? "1 Position" : n + " Positionen",
    entries: n => n === 1 ? "1 Eintrag" : n + " Einträge",
    election: year => "Wahl " + year, allElections: "Alle Wahljahre", earlier: "Früherer Kontext: ",
    infrastructureScope: "Ausgewählte US-Bundesdaten zur Verkehrspolitik; keine vollständige Übersicht über Infrastrukturgesetze oder Wahlprogramme.",
    script: "Aktivieren Sie JavaScript, um die Einträge zu filtern.", about: "Über die Daten",
    coverage: "Die Übersicht enthält ausgewählte, quellengeprüfte Einträge zur Bundespolitik in den USA und Deutschland. Ein fehlender Eintrag bedeutet nicht, dass eine Partei keine Position hatte. Abstimmungen werden nur dann mit Wahlversprechen verglichen, wenn beides gemeinsam geprüft wurde.",
  },
};

export const normalize = value => String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/ß/g,"ss").replace(/[^a-z0-9 ]/g," ").replace(/\s+/g," ").trim();
const germanShortcuts = new Map(shortcuts.flat().map(([, query, de]) => [normalize(de), query]));
export const canonicalQuery = query => germanShortcuts.get(normalize(query)) ?? query;

export function readFilters(search) {
  const qs = new URLSearchParams(search);
  const legacy = qs.has("partei") || qs.has("periode");
  return {
    q: qs.get("q") || qs.get("thema") || (legacy ? "Mindestlohn" : ""),
    topic: qs.get("topic") || "",
    country: qs.get("country") || (legacy ? "DE" : ""),
    party: qs.get("party") || qs.get("partei") || "",
    year: qs.get("year") || qs.get("periode") || "",
    sort: qs.get("sort") === "oldest" ? "oldest" : "newest",
  };
}
