import type { Metadata } from 'next';
import { SiteHeader } from '../SiteChrome';
import Explorer from './Explorer';
import './explorer.css';

export const metadata: Metadata = {
  title: 'ElectionWatch',
  description: 'Compare election promises, parliamentary votes and outcomes.',
  alternates: { canonical: '/electionwatch' },
};

export default function ElectionWatchPage() {
  return <main className="ew-page"><SiteHeader/><Explorer/></main>;
}
