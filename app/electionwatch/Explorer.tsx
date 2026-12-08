'use client';

import { useEffect, useRef } from 'react';
import { mountElectionWatch } from '../../lib/electionwatch/explorer';
import { controls } from '../../lib/electionwatch/controls.mjs';
import { useLocale } from '../LocaleProvider';

export default function Explorer() {
  const { locale } = useLocale();
  const language = locale === 'de' ? 'de' : 'en';
  return <ExplorerControls key={language} locale={language}/>;
}

function ExplorerControls({ locale }: { locale: 'en' | 'de' }) {
  const root = useRef<HTMLElement>(null);
  const c = controls[locale];

  useEffect(() => {
    if (root.current) return mountElectionWatch(root.current, locale);
  }, [locale]);

  return <section className="explorer ew-wrap" ref={root} lang={locale} aria-label={c.explorer}>
    <div className="ew-heading">
      <h1>ElectionWatch</h1>
      <p>{c.subtitle}</p>
    </div>
    <section className="ew-search-panel" aria-label={c.filters}>
      <div className="filters ex-filters">
      <div className="field country-field"><label htmlFor="country">{c.country}</label><select id="country"><option value="">{c.allCountries}</option><option value="US">{c.countries.US}</option><option value="DE">{c.countries.DE}</option></select></div>
      <div className="field"><label htmlFor="category">{c.topic}</label><select id="category"><option value="">{c.allTopics}</option></select></div>
      <div className="field search"><label htmlFor="q">{c.search}</label><input id="q" type="search" placeholder={c.example} autoComplete="off"/></div>
      <div className="field"><label htmlFor="party">{c.party}</label><select id="party"><option value="">{c.allParties}</option></select></div>
      <div className="field"><label htmlFor="term">{c.year}</label><select id="term"><option value="">{c.allYears}</option></select></div>
      </div>
      <nav id="presets" className="presets" aria-label={c.common}/>
    </section>
    <div className="ew-results">
      <div className="result-head" id="resultHead" hidden><h2 id="resultTitle">{c.records}</h2><p id="actualCount" role="status" className="ew-visually-hidden"/><label id="resultTools" hidden>{c.order} <select id="sortOrder"><option value="newest">{c.newest}</option><option value="oldest">{c.oldest}</option></select></label></div>
      <div id="results"/>
    </div>
    <noscript>{c.script}</noscript>
    <details className="ew-about"><summary>{c.about}</summary><p>{c.coverage}</p></details>
  </section>;
}
