'use client';
import { useState } from 'react';
import { SiteHeader } from '../SiteChrome';
import { useLocale, type Locale } from '../LocaleProvider';
import { franceAfrique, franceAfriqueHistory, franceAfriqueIntro } from '../../lib/politparadox-france-afrique';
import { findReviewedCases, publishedCountries } from '../../lib/politparadoxes-reviewed';

const copy = {
  en: ['They Promised "A" and Implemented "B"','All cases','Explore by country','Search cases','No published cases match these filters.','Historical context','Read more & sources','View details','Close details'],
  de: ['Sie versprachen „A“ und setzten „B“ um','Alle Fälle','Nach Land','Fälle suchen','Keine veröffentlichten Fälle für diese Auswahl.','Historischer Hintergrund','Mehr erfahren & Quellen','Details ansehen','Details schließen'],
  es: ['Prometieron «A» e hicieron «B»','Todos los casos','Explora por país','Buscar casos','No hay casos publicados que coincidan.','Contexto histórico','Leer más y fuentes','Ver detalles','Cerrar detalles'],
  fr: ['Ils ont promis « A » et mis en œuvre « B »','Tous les cas','Explorer par pays','Rechercher','Aucun cas publié ne correspond à ces filtres.','Contexte historique','En savoir plus et sources','Voir les détails','Fermer les détails'],
  'pt-br': ['Prometeram “A” e implementaram “B”','Todos os casos','Explore por país','Buscar casos','Nenhum caso publicado corresponde aos filtros.','Contexto histórico','Leia mais e fontes','Ver detalhes','Fechar detalhes'],
} as const;

function FranceAfriqueContext({ locale }: { locale: Locale }) {
  return <section className="paradox-card paradox-expanded france-afrique-context" aria-label={franceAfrique} lang={locale}>
    <h2>{franceAfrique}</h2><p>{franceAfriqueIntro[locale]}</p><a href={franceAfriqueHistory}>{copy[locale][5]}</a>
  </section>;
}

export default function PolitParadoxesPage() {
  const { locale } = useLocale();
  const [headline, all, countryLabel, searchLabel, empty, , more, view, close] = copy[locale];
  const [country, setCountry] = useState('');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState<string | null>(null);
  const select = (country: string) => { setCountry(country); setExpanded(null); };
  const visible = findReviewedCases(country, query);
  return <main className="home paradox-page"><SiteHeader/><section className="paradox-shell"><div className="p-shell">
    <header className="paradox-hero"><p>POLITPARADOXES</p><h1>{headline}</h1></header>
    <div className="paradox-controls">
      <button type="button" aria-pressed={!country} onClick={() => select('')}>{all}</button>
      <button type="button" aria-pressed={country === franceAfrique} onClick={() => select(franceAfrique)}>{franceAfrique}</button>
      <label>{countryLabel} <select value={country} onChange={e => select(e.target.value)}>
        <option value="">{all}</option><option>{franceAfrique}</option>
        {publishedCountries.map(c => <option key={c}>{c}</option>)}
      </select></label>
      <label>{searchLabel} <input value={query} onChange={e => { setQuery(e.target.value); setExpanded(null); }} type="search"/></label>
    </div>
    {country === franceAfrique && <FranceAfriqueContext locale={locale}/>}
    <div className="paradox-grid">{visible.map(entry => {
      const article = locale === 'de' && entry.de ? entry.de : entry;
      const lang = article === entry ? 'en' : 'de';
      const open = expanded === entry.id;
      const detailsId = 'details-' + entry.id;
      return <article id={entry.id} key={entry.id} className="paradox-card" lang={lang}>
        <h2 className="paradox-headline"><button type="button" className="paradox-headline-button" aria-expanded={open} aria-controls={detailsId} onClick={() => setExpanded(open ? null : entry.id)}>
          <span><small>{entry.country} · {article.topic}</small><strong>{article.title}</strong><span className="paradox-preview">{article.summary}</span></span>
          <span lang={locale} className="paradox-headline-action">{open ? close : view} <span aria-hidden="true">{open ? '−' : '+'}</span></span>
        </button></h2>
        <div id={detailsId} hidden={!open} className="paradox-expanded">{open && <>
          {entry.country === franceAfrique && country !== franceAfrique && <FranceAfriqueContext locale={locale}/>}
          {article.sections.map(([heading, body]) => <section key={heading}><h3>{heading}</h3><p>{body}</p></section>)}
          <details className="paradox-details"><summary lang={locale}>{more}</summary><ul lang="en">
            {entry.sources.map(([name, url]) => <li key={url}><a href={url}>{name}</a></li>)}
          </ul></details>
        </>}</div>
      </article>;
    })}</div>
    {!visible.length && <p role="status">{empty}</p>}
  </div></section></main>;
}
