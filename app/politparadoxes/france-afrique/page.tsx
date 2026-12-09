'use client';
import { SiteHeader } from '../../SiteChrome';
import { localePath, useLocale } from '../../LocaleProvider';
import { historyBlocks } from '../../../lib/france-afrique-history';
import './history.css';

const en = {
  title: 'France-Afrique',
  subtitle: 'What changed, and what stayed',
  lead: 'France-Afrique was never one treaty. It is the name for formal agreements and informal political and business networks linking France with some African states through and after independence. The arrangements and the balance of power varied by country.',
  heading: 'What did the arrangements cover?',
  scope: [
    ['Money', 'Some countries pooled central-bank reserves and used currencies whose convertibility France guaranteed. Others did not join or later left.'],
    ['Defence and strategic resources', 'Some agreements covered training, military access or mutual assistance. A 1961 defence accord with Côte d’Ivoire, Dahomey (now Benin) and Niger also dealt with strategic materials including uranium and petroleum. It did not give France ownership of those resources. Benin and Niger later left that accord; a new France–Côte d’Ivoire treaty replaced the previous bilateral defence arrangements in 2015.'],
    ['Trade, finance and technical cooperation', 'Separate agreements covered economic cooperation and, in some cases, trade, development finance, education or technical advisers. Today some trade preferences are negotiated with the EU rather than bilaterally with France.'],
  ],
  takeaway: 'The key distinction: a country can take back a base without changing its currency, or change its currency arrangements without ending diplomatic or commercial ties.',
  jump: 'Countries and regional blocs',
  covers: 'What it covered', changed: 'What changed', remains: 'What remains', sources: 'Sources',
};
const fr = {
  title: 'France-Afrique',
  subtitle: 'Ce qui a changé et ce qui demeure',
  lead: 'France-Afrique ne désigne pas un traité unique. Le terme recouvre des accords officiels et des réseaux politiques et économiques informels reliant la France à certains États africains au moment des indépendances et après celles-ci. Les accords et les rapports de pouvoir variaient selon les pays.',
  heading: 'Que couvraient ces accords ?',
  scope: [
    ['Monnaie', 'Certains pays mettaient en commun leurs réserves et utilisaient des monnaies dont la France garantissait la convertibilité. D’autres ne les ont pas rejoints ou en sont sortis.'],
    ['Défense et ressources stratégiques', 'Certains accords portaient sur la formation, l’accès à des bases ou l’assistance mutuelle. Un accord de défense de 1961 avec la Côte d’Ivoire, le Dahomey (aujourd’hui Bénin) et le Niger traitait aussi de matières stratégiques, dont l’uranium et le pétrole. Il ne donnait pas à la France la propriété de ces ressources. Le Bénin et le Niger ont ensuite quitté cet accord. Un nouveau traité franco-ivoirien a remplacé les anciens accords bilatéraux de défense en 2015.'],
    ['Commerce, financement et coopération technique', 'Des accords distincts couvraient la coopération économique et, dans certains cas, le commerce, le financement du développement, l’éducation ou l’assistance technique. Certaines préférences commerciales relèvent désormais d’accords avec l’UE, non d’accords bilatéraux avec la France.'],
  ],
  takeaway: 'La distinction essentielle : un pays peut récupérer une base sans changer de monnaie, ou modifier ses accords monétaires sans mettre fin à ses relations diplomatiques ou commerciales.',
  jump: 'Pays et organisations régionales',
  covers: 'Ce que couvrait l’accord', changed: 'Ce qui a changé', remains: 'Ce qui demeure', sources: 'Sources',
};
const back = { en:'Back to France-Afrique cases', fr:'Retour aux dossiers France-Afrique', de:'Zurück zu den Fällen zu France-Afrique', es:'Volver a los casos de France-Afrique', 'pt-br':'Voltar aos casos de France-Afrique' } as const;

export default function FranceAfriqueHistoryPage() {
  const { locale } = useLocale();
  const french = locale === 'fr';
  const text = french ? fr : en;
  const target = localePath(locale, '/politparadoxes') + '?region=france-afrique';
  return <main className="home paradox-page">
    <SiteHeader/>
    <div className="paradox-shell"><div className="p-shell">
      <article className="fa-guide" lang={french ? 'fr' : 'en'}>
        <header className="paradox-hero">
          <a className="fa-back" lang={locale} href={target}>← {back[locale]}</a>
          <h1>{text.title}</h1><p className="fa-subtitle">{text.subtitle}</p>
        </header>
        <section className="paradox-card fa-panel">
          <p className="fa-lead">{text.lead}</p>
          <h2>{text.heading}</h2>
          <dl>{text.scope.map(([name, description]) => <div key={name}><dt>{name}</dt><dd>{description}</dd></div>)}</dl>
          <p className="fa-takeaway">{text.takeaway}</p>
          <details className="paradox-details"><summary>{text.sources}</summary>
            <ul>
              <li><a href="https://www.senat.fr/comptes-rendus-seances/5eme/pdf/1960/11/s19601103_1413_1447.pdf#page=12">{french ? 'Sénat : débats et accords de coopération de 1960' : 'French Senate: 1960 cooperation agreements'}</a></li>
              <li><a href="https://www.senat.fr/leg/1960-1961/i1960_1961_0226.pdf#page=6">{french ? 'Sénat : annexe sur les matières stratégiques de 1961' : 'French Senate: 1961 strategic materials annex'}</a></li>
              <li><a href="https://rdf.archives-nationales.culture.gouv.fr/garance/entities/agent/051643/">{french ? 'Archives nationales : les fonctions de Jacques Foccart' : 'French National Archives: Jacques Foccart’s roles'}</a></li>
              <li><a href="https://www.senat.fr/rap/l09-639/l09-6391.pdf#page=12">{french ? 'Sénat : retrait du Bénin et du Niger de l’accord de 1961' : 'French Senate: Benin and Niger’s withdrawal from the 1961 accord'}</a></li>
              <li><a href="https://www.legifrance.gouv.fr/eli/decret/2014/12/31/MAEJ1430007D/jo/texte">{french ? 'Nouveau traité de défense entre la Côte d’Ivoire et la France' : 'Côte d’Ivoire–France: replacement defence treaty'}</a></li>
            </ul>
          </details>
        </section>
        <nav className="paradox-card fa-panel fa-jump" aria-labelledby="fa-countries">
          <h2 id="fa-countries">{text.jump}</h2>
          <ul>{historyBlocks.map(([id, names]) => <li key={id}><a href={'#' + id}>{names[french ? 1 : 0]}</a></li>)}</ul>
        </nav>
        {historyBlocks.map(([id, names, english, frenchText, links]) => {
          const values = french ? frenchText : english;
          return <section id={id} key={id} className="paradox-card fa-panel fa-block">
            <h2>{names[french ? 1 : 0]}</h2>
            <dl>{[text.covers, text.changed, text.remains].map((label, i) => <div key={label}><dt>{label}</dt><dd>{values[i]}</dd></div>)}</dl>
            <details className="paradox-details"><summary>{text.sources}</summary><ul lang="en">{links.map(([name, url]) => <li key={url}><a href={url}>{name}</a></li>)}</ul></details>
          </section>;
        })}
        <a className="paradox-card fa-panel fa-return" lang={locale} href={target}>← {back[locale]}</a>
      </article>
    </div></div>
  </main>;
}
