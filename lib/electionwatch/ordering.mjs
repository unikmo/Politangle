const name = (value) => value.toLowerCase().replace(/bündnis 90\/die /,"").replace(/b90\//,"").trim().replace(/^grünen$/,"grüne");

export function coalitionRole(party, phases = []) {
  const identity = name(party);
  const position = (phase) => {
    const list = phase.parties.map(name);
    if (identity === "cdu/csu" && list.includes("cdu") && list.includes("csu")) return list.indexOf("cdu");
    if (list.includes("cdu/csu") && ["cdu","csu"].includes(identity)) return list.indexOf("cdu/csu");
    return list.indexOf(identity);
  };
  const involved = phases.filter(phase => position(phase) !== -1);
  if (!involved.length) return { rank: Infinity, label: "" };
  const rank = Math.min(...involved.map(position));
  return {
    rank,
    label: rank === 0 ? "Führt die Regierung" : involved.length < phases.length && involved[0].period
      ? "Regierung " + involved[0].period.toLowerCase().replace(/nov\./, "Nov.")
      : "Regierung",
  };
}

export function coalitionOrder(parties, phases) {
  return [...parties].sort((a,b) => {
    const x = coalitionRole(a.name, phases).rank;
    const y = coalitionRole(b.name, phases).rank;
    return x === y ? a.name.localeCompare(b.name, "de") : x < y ? -1 : 1;
  });
}

export function timelineOrder(entries, order = "newest") {
  return [...entries].sort((a,b) => (a.year-b.year)*(order==="oldest"?1:-1) || a.country.localeCompare(b.country));
}
