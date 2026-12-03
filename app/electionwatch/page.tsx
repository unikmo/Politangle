import Link from 'next/link';
import { PoliticalPowerTimeline } from '../countries/PoliticalPowerTimeline';
export default function ElectionWatchPage(){return <main className="home info-page countries-page"><section className="info-shell country-guide"><h1>ElectionWatch</h1><p>Institutional context for examining political commitments and implementation. Commitment research is not published on this preview.</p><PoliticalPowerTimeline country="usa" locale="en" linkToWatch={false}/><Link href="/countries">Explore country profiles</Link></section></main>;}
