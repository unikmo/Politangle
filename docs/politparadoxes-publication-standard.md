# PolitParadoxes publication standard

The public site shows one catalogue, ordered with reviewed versions first, without reader-facing review labels, flags, counts or editorial notes. `lib/politparadoxes-reviewed.ts` and the private review registers track this internally. The archive is unchanged; the site sends only explicitly selected public fields to the browser. Evidence limits that a reader actually needs (for example that a result is a forecast) are not editorial workflow notes and must remain.

A case qualifies only when a reader can identify:

1. The context and what changing the policy was meant to achieve.
2. A concrete promise, target or public commitment, with the original statement, speaker and date.
3. The named decision-makers and their actions or positions. Distinguish bills, motions, votes, agreements and implementation.
4. A documented outcome that fell short, reversed direction or left the target unchanged. Explain who was affected, and what the evidence cannot establish.

Use primary records for the key links. Do not equate parallel trends, forecasts, criticism, allegations or positive delivery with a documented shortfall. Avoid inferring motives or causation without evidence. Review entries individually. Do not remove an entry merely because its review is pending. If an individual review finds that a case cannot be substantiated or rewritten to this standard, record why and remove it from the public catalogue while preserving the original research. For France-Afrique, explain the arrangement and the affected African parties' positions; keep this spelling in every locale.

On adding a case, record its claim-specific sources, review all factual anchors, and update the publication regression test. The tests protect the archive byte-for-byte at the parsed-record level and check one catalogue, reviewed-first ordering, no duplicated or lost cases, and no internal notes in the public payload.

After content changes, run `node --import tsx scripts/sync-politparadoxes-public.ts` to refresh the sanitized projection. Serving this projection avoids loading or sanitizing the editorial archive inside the Cloudflare Worker. A regression test requires it to match the private-to-public mapping exactly.
