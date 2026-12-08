'use client';

import { useEffect, useRef } from 'react';
import { mountElectionWatch } from '../../lib/electionwatch/explorer';

export default function Explorer() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (root.current) return mountElectionWatch(root.current);
  }, []);

  return <section className="explorer ew-wrap" ref={root} lang="en" aria-label="ElectionWatch issue explorer">
    <div className="ew-heading">
      <h1>ElectionWatch</h1>
      <p>Campaign promises, votes and outcomes.</p>
    </div>
    <section className="ew-search-panel" aria-label="Search and filters">
      <div className="filters ex-filters">
      <div className="field country-field"><label htmlFor="country">Country</label><select id="country"><option value="">All countries</option><option value="US">United States</option><option value="DE">Germany</option></select></div>
      <div className="field"><label htmlFor="category">Topic</label><select id="category"><option value="">All topics</option></select></div>
      <div className="field search"><label htmlFor="q">Search an issue</label><input id="q" type="search" placeholder="e.g. minimum wage" autoComplete="off"/></div>
      <div className="field"><label htmlFor="party">Party</label><select id="party"><option value="">All parties</option></select></div>
      <div className="field"><label htmlFor="term">Year</label><select id="term"><option value="">All years</option></select></div>
      </div>
      <nav id="presets" className="presets" aria-label="Common issues"/>
    </section>
    <div className="ew-results">
      <div className="result-head" id="resultHead" hidden><h2 id="resultTitle">Election records</h2><p id="actualCount" role="status" className="ew-visually-hidden"/><label id="resultTools" hidden>Order <select id="sortOrder"><option value="newest">Newest first</option><option value="oldest">Oldest first</option></select></label></div>
      <div id="results"/>
    </div>
    <noscript>Enable JavaScript to filter ElectionWatch records.</noscript>
    <details className="ew-about"><summary>About the data</summary><p>Coverage is limited to selected, source-checked U.S. and German federal records. A missing entry is not evidence that a party had no position. A vote is compared with a promise only where the underlying measure and pledge were checked together.</p></details>
  </section>;
}
