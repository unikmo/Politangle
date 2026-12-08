'use client';
import { useState } from 'react';
import { SiteHeader } from '../SiteChrome';
import { useLocale, type Locale } from '../LocaleProvider';
import { franceAfrique, franceAfriqueHistory, franceAfriqueIntro } from '../../lib/politparadox-france-afrique';
import { findReviewedCases } from '../../lib/politparadoxes-reviewed';

import { catalogueCountries, findResearchCases, readerText } from '../../lib/politparadoxes-catalogue';

const catalogueCopy = {
  en: ['Reviewed cases', 'Research catalogue', 'These entries are available as research. They have not yet passed the new PolitParadoxes editorial review.', 'Evidence', 'Context and limitations', 'International'],
  de: ['Geprüfte Fälle', 'Recherchekatalog', 'Diese Beiträge sind als Recherche zugänglich. Sie haben die neue redaktionelle Prüfung noch nicht durchlaufen.', 'Belege', 'Kontext und Grenzen', 'International'],
  es: ['Casos revisados', 'Catálogo de investigación', 'Estas entradas están disponibles como material de investigación. Aún no han superado la nueva revisión editorial.', 'Evidencia', 'Contexto y límites', 'Internacional'],
  fr: ['Cas vérifiés', 'Catalogue de recherche', 'Ces entrées sont disponibles comme travaux de recherche. Elles n’ont pas encore satisfait aux nouveaux critères éditoriaux.', 'Éléments factuels', 'Contexte et limites', 'International'],
  'pt-br': ['Casos revisados', 'Catálogo de pesquisa', 'Estas entradas estão disponíveis como material de pesquisa. Ainda não passaram pela nova revisão editorial.', 'Evidências', 'Contexto e limites', 'Internacional'],
} as const;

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
  const [reviewedLabel, archiveLabel, archiveNote, evidenceLabel, contextLabel, international] = catalogueCopy[locale];
  const visible = findReviewedCases(country === 'France' ? franceAfrique : country, query);
  const research = findResearchCases(country, query);
  const showOrigins = country === 'France' || country === franceAfrique;
  return <main className="home paradox-page"><SiteHeader/><section className="paradox-shell"><div className="p-shell">
    <header className="paradox-hero"><p>POLITPARADOXES</p><h1>{headline}</h1></header>
    <div className="paradox-controls">
      <button type="button" aria-pressed={!country} onClick={() => select('')}>{all}</button>
      <button type="button" aria-pressed={country === franceAfrique} onClick={() => select(franceAfrique)}>{franceAfrique}</button>
      <button type="button" aria-pressed={country === 'Universal'} onClick={() => select('Universal')}>{international}</button>
      <label>{countryLabel} <select value={country} onChange={e => select(e.target.value)}>
        <option value="">{all}</option><option>{franceAfrique}</option><option value="Universal">{international}</option>
        {catalogueCountries.map(c => <option key={c}>{c}</option>)}
      </select></label>
      <label>{searchLabel} <input value={query} onChange={e => { setQuery(e.target.value); setExpanded(null); }} type="search"/></label>
    </div>
    {showOrigins && <FranceAfriqueContext locale={locale}/>}
    {!!visible.length && <h2>{reviewedLabel}</h2>}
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
          {entry.country === franceAfrique && !showOrigins && <FranceAfriqueContext locale={locale}/>}
          {article.sections.map(([heading, body]) => <section key={heading}><h3>{heading}</h3><p>{body}</p></section>)}
          <details className="paradox-details"><summary lang={locale}>{more}</summary><ul lang="en">
            {entry.sources.map(([name, url]) => <li key={url}><a href={url}>{name}</a></li>)}
          </ul></details>
        </>}</div>
      </article>;
    })}</div>

    {!!research.length && <section aria-labelledby="research-catalogue">
      <h2 id="research-catalogue">{archiveLabel} ({research.length})</h2>
      <p>{archiveNote}</p>
      <div className="paradox-grid">{research.map(entry => {
        const open = expanded === entry.id;
        const detailsId = 'details-' + entry.id;
        return <article id={entry.id} key={entry.id} className="paradox-card" lang="en">
          <h3 className="paradox-headline"><button type="button" className="paradox-headline-button" aria-expanded={open} aria-controls={detailsId} onClick={() => setExpanded(open ? null : entry.id)}>
            <span><small>{entry.country === 'Universal' ? international : entry.country} · {entry.topic}</small><strong>{entry.title}</strong><span className="paradox-preview">{readerText(entry.thesis)}</span></span>
            <span lang={locale} className="paradox-headline-action">{open ? close : view} <span aria-hidden="true">{open ? '−' : '+'}</span></span>
          </button></h3>
          <div id={detailsId} hidden={!open} className="paradox-expanded">{open && <>
            {entry.country === franceAfrique && !showOrigins && <FranceAfriqueContext locale={locale}/>}
            <p className="paradox-measure-note">{entry.evidenceNote}</p>
            <h4 lang={locale}>{evidenceLabel}</h4>
            <p>{readerText(entry.facts)}</p>
            <details className="paradox-details"><summary lang={locale}>{more}</summary>
              <h4 lang={locale}>{contextLabel}</h4><p>{readerText(entry.context)}</p>
              <ul>{entry.sources.map(s => <li key={s.url}><a href={s.url}>{s.publisher}</a></li>)}</ul>
            </details>
          </>}</div>
        </article>;
      })}</div>
    </section>}
    {!visible.length && !research.length && <p role="status">{empty}</p>}
  </div></section></main>;
}
