# PolitParadoxes specialist handoff
Task: implement global editorial hub; SPECIALIST. Execution: sequential passes, no separate agents invoked.
- Research: source links and dated claims in lib/politparadoxes.ts, from OECD, Bundestag, CBO, National Assembly, Crisis Group, OSCE, OBR, UN. Seven initial records. Remaining nine countries are research placeholders, not published allegations.
- Content: factual claims separated from limitations; no individual motives inferred, forecasts identified. Germany includes tax wedge and two parliamentary proposals; Döpfner case still requires direct evidence. Five-language interface; articles explicitly labeled English, not translated.
- Design: orange shell, white responsive cards, search and country buttons.
- Engineering: localized middleware rewrite, sitemap, navigation, evidence records. ElectionWatch reuses records later; no ElectionWatch page yet.
- QA challenge (separate sequential source review): filter includes country names; no unsupported diaspora or corruption assertions. Build and live browser not independently tested yet. Individual article routes, Learn consolidation, article translations and public-wide orange redesign remain outstanding. Not complete.
