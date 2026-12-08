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
      <p>Compare what parties promised, how they voted, and what happened.</p>
      <p className="ew-scope">Selected, source-checked U.S. and German federal records. Coverage is not yet complete.</p>
    </div>
    <section className="filters ex-filters" aria-label="Search and filters">
      <div className="field country-field"><label htmlFor="country">Country</label><select id="country"><option value="">All countries</option><option value="US">United States</option><option value="DE">Germany</option></select></div>
      <div className="field"><label htmlFor="category">Topic</label><select id="category"><option value="">All topics</option></select></div>
      <div className="field search"><label htmlFor="q">Search an issue</label><input id="q" type="search" placeholder="e.g. minimum wage" autoComplete="off"/></div>
      <div className="field"><label htmlFor="party">Party</label><select id="party"><option value="">All parties</option></select></div>
      <div className="field"><label htmlFor="term">Year</label><select id="term"><option value="">All years</option></select></div>
    </section>
    <div id="browseIntro" hidden/>
    <nav id="presets" className="presets" aria-label="Common issues"/>
    <div className="result-head"><h2 id="resultTitle">Browse topics</h2><p id="actualCount" role="status"/></div>
    <div id="results"><noscript>Enable JavaScript to filter ElectionWatch records.</noscript></div>
    <details className="ew-about"><summary>About the data</summary><p>A missing entry is not evidence that a party had no position. A vote is compared with a promise only where the underlying measure and pledge were checked together.</p></details>
  </section>;
}
