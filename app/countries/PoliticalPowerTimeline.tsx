import Link from 'next/link';
import type { Locale } from '../LocaleProvider';

const usa = [
['1973–75','Nixon / Ford','R','D','D'],['1975–77','Ford','R','D','D'],
['1977–79','Carter','D','D','D'],['1979–81','Carter','D','D','D'],
['1981–83','Reagan','R','D','R'],['1983–85','Reagan','R','D','R'],['1985–87','Reagan','R','D','R'],['1987–89','Reagan','R','D','D'],
['1989–91','G. H. W. Bush','R','D','D'],['1991–93','G. H. W. Bush','R','D','D'],
['1993–95','Clinton','D','D','D'],['1995–97','Clinton','D','R','R'],['1997–99','Clinton','D','R','R'],['1999–01','Clinton','D','R','R'],
['2001–03','G. W. Bush','R','R','M'],['2003–05','G. W. Bush','R','R','R'],['2005–07','G. W. Bush','R','R','R'],['2007–09','G. W. Bush','R','D','D'],
['2009–11','Obama','D','D','D'],['2011–13','Obama','D','R','D'],['2013–15','Obama','D','R','D'],['2015–17','Obama','D','R','R'],
['2017–19','Trump I','R','R','R'],['2019–21','Trump I','R','D','R'],['2021–23','Biden','D','D','D'],['2023–25','Biden','D','R','D'],['2025–26','Trump II','R','R','R']
];
const copy = {
en:['Political Power Timeline','Period','President','House','Senate','Democrats','Republicans','Changed control','Congressional overview, not exact decision-date control. Short transitions omitted. Cutoff: 3 December 2026.','Official House records','Official Senate records','ElectionWatch'],
de:['Politische Macht im Zeitverlauf','Zeitraum','Präsident','Repräsentantenhaus','Senat','Demokraten','Republikaner','Mehrheitswechsel','Vereinfachte Übersicht; kurze Übergangszeiten fehlen. Stand: 3. Dezember 2026.','Offizielle Daten des Repräsentantenhauses','Offizielle Senatsdaten','ElectionWatch'],
es:['Cronología del poder político','Periodo','Presidente','Cámara','Senado','Demócratas','Republicanos','Cambio de mayoría','Resumen simplificado; se omiten transiciones breves. Datos al 3 de diciembre de 2026.','Datos oficiales de la Cámara','Datos oficiales del Senado','ElectionWatch'],
fr:['Chronologie du pouvoir politique','Période','Président','Chambre','Sénat','Démocrates','Républicains','Changement de majorité','Vue simplifiée ; transitions courtes omises. Au 3 décembre 2026.','Données officielles de la Chambre','Données officielles du Sénat','ElectionWatch'],
'pt-br':['Cronologia do poder político','Período','Presidente','Câmara','Senado','Democratas','Republicanos','Mudança de maioria','Visão simplificada; transições breves omitidas. Dados até 3 de dezembro de 2026.','Dados oficiais da Câmara','Dados oficiais do Senado','ElectionWatch']
} as const;
export function PoliticalPowerTimeline({locale, country, linkToWatch=true}:{locale:Locale;country:string;linkToWatch?:boolean}) {
 if (!['usa','united-states','us'].includes(country)) return null;
 const t=copy[locale];
 const cell=(p:string)=><span style={{display:'block',padding:'6px',borderRadius:5,textAlign:'center',color:'#fff',background:p==='D'?'#235ca0':p==='R'?'#a32f36':'#515866'}}>{p==='D'?t[5]:p==='R'?t[6]:t[7]}</span>;
 return <section className="country-system" aria-label={t[0]}><h2>{t[0]}</h2><p>{t[8]}</p><div style={{overflowX:'auto'}}><table style={{width:'100%',borderSpacing:'5px',minWidth:480}}><caption>USA · 1973–2026</caption><thead><tr>{[t[1],t[2],t[3],t[4]].map(h=><th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{usa.map(([period,name,p,h,s],i)=><tr key={period} style={{outline:i===0||usa[i-1][1]!==name?'1px solid currentColor':undefined}}><th scope="row">{period}</th><td><strong>{name}</strong>{cell(p)}</td><td>{cell(h)}</td><td>{cell(s)}</td></tr>)}</tbody></table></div><p><a href="https://history.house.gov/Institution/Presidents-Coinciding/Party-Government/">{t[9]}</a> · <a href="https://www.senate.gov/about/parties-leadership/party-division.shtml">{t[10]}</a></p>{linkToWatch&&<Link href="/electionwatch">{t[11]} →</Link>}</section>;
}
