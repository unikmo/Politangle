import Link from 'next/link';
import { PoliticalPowerTimeline } from './PoliticalPowerTimeline';
import type { Locale } from '../LocaleProvider';
import type { CountryProfile } from '../../lib/countries';
import { countryPartyNames, partySlug } from '../../lib/country-parties';

type UiCopy = {
  eyebrow: string;
  hero: (name: string) => string;
  intro: (name: string) => string;
  threeTitle: string;
  threeIntro: string;
  labelsTitle: string;
  labelsIntro: string;
  globalLabelsTitle: string;
  globalLabelsIntro: string;
  globalFit: Record<'strong'|'partial'|'limited', string>;
  localDimensions: string;
  moreContext: string;
  systemTitle: string;
  systemIntro: string;
  historyTitle: string;
  historyIntro: string;
  current: string;
  sources: string;
  incomplete: string;
  sourceLink: string;
  back: string;
  profileContextTitle: string;
  profileContext: (name: string) => string;
};

const ui: Record<Locale, UiCopy> = {
  en: {
    eyebrow:'COUNTRY PERSPECTIVE',
    hero:(name)=>`What do familiar political labels mean in ${name}?`,
    intro:(name)=>`A familiar label can take on a different meaning in ${name}. Discover the institutions, history and distinctions that give it context. This guide neither changes your eight-dimension profile nor assigns you a party.`,
    threeTitle:'Start with the three details that change the picture', threeIntro:'The shortest useful version of how power works here.',
    labelsTitle:'What familiar labels mean here', labelsIntro:'Some political words change meaning across countries. These are the distinctions worth knowing first.', globalLabelsTitle:'How well do global labels travel?', globalLabelsIntro:'Politangle uses shared dimensions for comparison, but it does not force local politics into a left–right box when that would mislead.', globalFit:{strong:'Strong fit',partial:'Partial fit',limited:'Limited fit'}, localDimensions:'What the global labels miss', moreContext:'More context',
    systemTitle:'The system in 30 seconds', systemIntro:'Enough structure to make the rest of the page intelligible.',
    historyTitle:'Turning points worth knowing', historyIntro:'Only the events that help explain how today’s system got here.',
    current:'Current political snapshot', sources:'Sources and update status', incomplete:'Current-data work still open', sourceLink:'Source', back:'All country perspectives',
    profileContextTitle:'YOUR POLITANGLE RESULT, IN CONTEXT', profileContext:(name)=>`Your profile reflects your answers across eight political dimensions. This guide explains how those ideas appear in ${name}; it does not predict your vote or claim that you belong to a party.`,
  },
  de: {
    eyebrow:'LÄNDERPORTRÄT',
    hero:(name)=>`Was bedeuten bekannte politische Begriffe in ${name}?`,
    intro:(name)=>`Bekannte politische Begriffe können in ${name} eine andere Bedeutung haben. Entdecke, welche Institutionen und historischen Erfahrungen dahinterstehen. Dieser Überblick verändert weder dein Profil noch ordnet er dich einer Partei zu.`,
    threeTitle:'Drei Dinge, die den Blick verändern', threeIntro:'Ein kurzer Überblick darüber, wie politische Macht in diesem Land verteilt ist.',
    labelsTitle:'Was bekannte politische Begriffe hier bedeuten', labelsIntro:'Einige politische Begriffe verändern ihre Bedeutung von Land zu Land. Diese Unterschiede solltest du zuerst kennen.', globalLabelsTitle:'Wie gut funktionieren globale Kategorien?', globalLabelsIntro:'Politangle nutzt gemeinsame Dimensionen zum Vergleich, zwingt lokale Politik aber nicht in ein Links-rechts-Schema, wenn das irreführend wäre.', globalFit:{strong:'Gut vergleichbar',partial:'Nur teilweise vergleichbar',limited:'Kaum vergleichbar'}, localDimensions:'Was globale Kategorien nicht erfassen', moreContext:'Mehr Kontext',
    systemTitle:'Das politische System kurz erklärt', systemIntro:'Die wichtigsten Grundlagen, damit du den Rest der Seite einordnen kannst.',
    historyTitle:'Wendepunkte, die man kennen sollte', historyIntro:'Nur Ereignisse, die erklären, wie das heutige System entstanden ist.',
    current:'Aktueller politischer Überblick', sources:'Quellen und Stand der Angaben', incomplete:'Aktuelle Angaben noch in Arbeit', sourceLink:'Quelle', back:'Alle Länderporträts',
    profileContextTitle:'DEIN POLITANGLE-ERGEBNIS IM KONTEXT', profileContext:(name)=>`Dein Profil beruht auf deinen Antworten zu acht politischen Dimensionen. Dieser Überblick zeigt, wie diese Ideen in ${name} geprägt sind. Er sagt weder deine Wahlentscheidung voraus noch ordnet er dich einer Partei zu.`,
  },
  es: {
    eyebrow:'PERSPECTIVA DEL PAÍS',
    hero:(name)=>`¿Qué significan las etiquetas políticas conocidas en ${name}?`,
    intro:(name)=>`Una etiqueta familiar puede tener otro sentido en ${name}. Descubre qué instituciones e historias ayudan a entenderla. Esta guía no cambia tu perfil de ocho dimensiones ni te asigna un partido.`,
    threeTitle:'Tres claves que cambian el contexto', threeIntro:'La versión más breve y útil de cómo funciona el poder aquí.',
    labelsTitle:'Qué significan aquí las etiquetas conocidas', labelsIntro:'Algunas palabras políticas cambian de significado entre países. Estas son las diferencias que conviene conocer primero.', globalLabelsTitle:'¿Qué tan bien funcionan las etiquetas globales?', globalLabelsIntro:'Politangle usa dimensiones comunes para comparar, pero no fuerza la política local dentro de un eje izquierda–derecha cuando eso sería engañoso.', globalFit:{strong:'Encaje alto',partial:'Encaje parcial',limited:'Encaje limitado'}, localDimensions:'Lo que las etiquetas globales no captan', moreContext:'Más contexto',
    systemTitle:'El sistema en 30 segundos', systemIntro:'La estructura suficiente para entender el resto de la página.',
    historyTitle:'Puntos de inflexión que conviene conocer', historyIntro:'Solo los hechos que ayudan a explicar cómo se llegó al sistema actual.',
    current:'Panorama político actual', sources:'Fuentes y estado de actualización', incomplete:'Datos actuales aún pendientes', sourceLink:'Fuente', back:'Todas las perspectivas nacionales',
    profileContextTitle:'TU RESULTADO DE POLITANGLE EN CONTEXTO', profileContext:(name)=>`Tu perfil refleja tus respuestas en ocho dimensiones políticas. Esta guía explica cómo aparecen esas ideas en ${name}; no predice tu voto ni te asigna un partido.`,
  },
  fr: {
    eyebrow:'POLITIQUE PAR PAYS',
    hero:(name)=>`Que signifient les étiquettes politiques en ${name} ?`,
    intro:(name)=>`Une étiquette familière peut avoir un autre sens en ${name}. Découvre les institutions et l’histoire qui éclairent ces différences. Ce guide ne modifie pas ton profil à huit dimensions et ne t’attribue aucun parti.`,
    threeTitle:'Trois clés pour mieux comprendre', threeIntro:'Un aperçu rapide de la manière dont le pouvoir est organisé dans ce pays.',
    labelsTitle:'Ce que les mots politiques signifient ici', labelsIntro:'Certains termes changent de sens d’un pays à l’autre. Voici les principales différences à connaître.', globalLabelsTitle:'Peut-on comparer les étiquettes d’un pays à l’autre ?', globalLabelsIntro:'Politangle utilise des dimensions communes pour faciliter la comparaison, mais ne force pas la politique locale dans un simple axe gauche-droite lorsque ce serait trompeur.', globalFit:{strong:'Bonne correspondance',partial:'Correspondance partielle',limited:'Correspondance limitée'}, localDimensions:'Ce que ces catégories ne montrent pas', moreContext:'Pour aller plus loin',
    systemTitle:'Le système politique en bref', systemIntro:'Les bases nécessaires pour comprendre le reste de la page.',
    historyTitle:'Les tournants à connaître', historyIntro:'Uniquement les événements qui aident à expliquer la formation du système actuel.',
    current:'Situation politique actuelle', sources:'Sources et date de mise à jour', incomplete:'Certaines données actuelles restent à compléter', sourceLink:'Source', back:'Tous les pays',
    profileContextTitle:'TON RÉSULTAT POLITANGLE EN CONTEXTE', profileContext:(name)=>`Ton profil reflète tes réponses sur huit dimensions politiques. Ce guide explique comment ces idées prennent forme en ${name} ; il ne prédit pas ton vote et ne t’attribue aucun parti.`,
  },
  'pt-br': {
    eyebrow:'PERSPECTIVA POR PAÍS',
    hero:(name)=>`O que os rótulos políticos conhecidos significam em ${name}?`,
    intro:(name)=>`Um rótulo familiar pode ter outro sentido em ${name}. Descubra as instituições e os acontecimentos que ajudam a explicar essas diferenças. Este guia não altera seu perfil de oito dimensões nem atribui um partido a você.`,
    threeTitle:'Três pistas que mudam o contexto', threeIntro:'A versão mais curta e útil de como o poder funciona aqui.',
    labelsTitle:'O que rótulos conhecidos significam aqui', labelsIntro:'Algumas palavras políticas mudam de sentido entre países. Estas são as diferenças que vale entender primeiro.', globalLabelsTitle:'Até que ponto os rótulos globais funcionam?', globalLabelsIntro:'O Politangle usa dimensões comuns para comparação, mas não força a política local em um eixo esquerda–direita quando isso seria enganoso.', globalFit:{strong:'Boa correspondência',partial:'Correspondência parcial',limited:'Correspondência limitada'}, localDimensions:'O que os rótulos globais não captam', moreContext:'Mais contexto',
    systemTitle:'O sistema em 30 segundos', systemIntro:'Estrutura suficiente para entender o restante da página.',
    historyTitle:'Pontos de virada que vale conhecer', historyIntro:'Somente os acontecimentos que ajudam a explicar como o sistema atual chegou até aqui.',
    current:'Panorama político atual', sources:'Fontes e status de atualização', incomplete:'Dados atuais ainda pendentes', sourceLink:'Fonte', back:'Todas as perspectivas por país',
    profileContextTitle:'SEU RESULTADO DO POLITANGLE EM CONTEXTO', profileContext:(name)=>`Seu perfil reflete suas respostas em oito dimensões políticas. Este guia explica como essas ideias aparecem em ${name}; ele não prevê seu voto nem atribui um partido a você.`,
  },
};

export function CountryGuide({ country, locale, backHref }: { country: CountryProfile; locale: Locale; backHref: string }) {
  const c = ui[locale];
  return <>
    <section className="country-hero">
      <div className="info-shell">
        <p>{c.eyebrow}</p>
        <h1>{c.hero(country.name)}</h1>
        <div>{c.intro(country.name)}</div>
      </div>
    </section>

    <section className="info-shell country-guide">
      <aside className="country-profile-context">
        <span>{c.profileContextTitle}</span>
        <p>{c.profileContext(country.name)}</p>
      </aside>

      <section className="country-quick-read">
        <div className="method-section-head"><h2>{c.threeTitle}</h2><p>{c.threeIntro}</p></div>
        <div className="country-insight-grid">
          {country.power.slice(0, 3).map((paragraph, index) => (
            <article key={paragraph}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <p>{paragraph}</p>
            </article>
          ))}
        </div>
      </section>

      {country.globalLabels && <section className="country-language">
        <div className="method-section-head"><h2>{c.globalLabelsTitle}</h2><p>{c.globalLabelsIntro}</p></div>
        <aside className="country-purpose">
          <strong>{c.globalFit[country.globalLabels.fit]}</strong>
          <p>{country.globalLabels.summary}</p>
          <div className="country-local-dimensions"><b>{c.localDimensions}</b>{country.globalLabels.localDimensions.map((dimension, index) => <Link key={dimension} href={`${locale === 'en' ? '' : `/${locale}`}/countries/${country.slug}/${index + 1}`} className="country-topic-link">{dimension} ↗</Link>)}</div>
        </aside>
      </section>}

      <section className="country-language">
        <div className="method-section-head"><h2>{c.labelsTitle}</h2><p>{c.labelsIntro}</p></div>
        <div className="country-language-grid">
          {country.vocabulary.map((paragraph) => (
            <article key={paragraph}><p>{paragraph}</p></article>
          ))}
        </div>
      </section>

      <section className="country-language" aria-labelledby="country-parties-heading">
        <div className="method-section-head">
          <h2 id="country-parties-heading">{({en:'Political parties',de:'Politische Parteien',es:'Partidos políticos',fr:'Partis politiques','pt-br':'Partidos políticos'} as Record<Locale,string>)[locale]}</h2>
          <p>{({en:'Explore the parties active in this country. Party names are not predictions of your vote.',de:'Hier findest du Parteien dieses Landes. Die Liste ist keine Wahlempfehlung.',es:'Explore los partidos de este país. No es una recomendación electoral.',fr:'Découvrez les partis de ce pays. Il ne s’agit pas d’une recommandation de vote.','pt-br':'Conheça os partidos deste país. Não é uma recomendação de voto.'} as Record<Locale,string>)[locale]}</p>
        </div>
        <nav className="country-party-links" aria-label={({en:'Political parties',de:'Politische Parteien',es:'Partidos políticos',fr:'Partis politiques','pt-br':'Partidos políticos'} as Record<Locale,string>)[locale]}>
          {(countryPartyNames[country.slug] ?? []).map(name => <Link key={name} href={`${locale === 'en' ? '' : `/${locale}`}/countries/${country.slug}/parties/${partySlug(name)}`}>{name} ↗</Link>)}
        </nav>
      </section>

      <section className="country-system">
        <div className="method-section-head country-system-head"><h2>{c.systemTitle}</h2><p>{c.systemIntro}</p></div>
        <dl className="country-facts">{country.atAGlance.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      </section>

      <PoliticalPowerTimeline country={country.slug} locale={locale} />

      <section className="country-history">
        <div className="method-section-head country-history-head"><h2>{c.historyTitle}</h2><p>{c.historyIntro}</p></div>
        <div className="country-timeline concise">
          {country.timeline.slice(0, 4).map((event) => (
            <article key={`${event.year}-${event.title}`}>
              <time>{event.year}</time>
              <strong>{event.title}</strong>
              <p>{event.text}</p>
            </article>
          ))}
        </div>
      </section>

      {country.current && <details className="country-current-details">
        <summary>{c.current} · {country.current.asOf}</summary>
        <div className="country-current-body">
          <dl className="country-facts">{country.current.officeholders.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          <article><h3>{country.current.election.title}</h3><p>{country.current.election.summary}</p><small>{country.current.election.date} · {country.current.election.turnout}</small></article>
          <article><h3>{country.current.rights.provider} · {country.current.rights.edition}</h3><p>{country.current.rights.note}</p><a href={country.current.rights.url} rel="noreferrer">{c.sourceLink} →</a></article>
        </div>
      </details>}

      <details className="country-sources-details">
        <summary>{c.sources}</summary>
        <div>
          <ul className="country-sources">{country.sources.map((source) => <li key={source.url}><a href={source.url} rel="noreferrer">{source.title}</a><span>{source.publisher} · {source.checkedAt}</span></li>)}</ul>
          {country.incomplete.length > 0 && <p className="country-method-note">{locale === 'en' ? `${c.incomplete}: ${country.incomplete.join(' · ')}` : `${c.incomplete}.`}</p>}
        </div>
      </details>

      <div className="country-back"><Link href={backHref}>← {c.back}</Link> · <Link href={`/${locale}/quiz`}>{locale === 'de' ? 'Meine acht Dimensionen entdecken →' : locale === 'es' ? 'Explorar mis ocho dimensiones →' : locale === 'fr' ? 'Découvrir mes huit dimensions →' : locale === 'pt-br' ? 'Explorar minhas oito dimensões →' : 'Explore my eight dimensions →'}</Link> · <Link href={`/${locale}/faq`}>{locale === 'de' ? 'Fragen zum Ergebnis →' : locale === 'es' ? 'Dudas sobre los resultados →' : locale === 'fr' ? 'Questions sur les résultats →' : locale === 'pt-br' ? 'Dúvidas sobre resultados →' : 'Questions about results →'}</Link></div>
    </section>
  </>;
}
