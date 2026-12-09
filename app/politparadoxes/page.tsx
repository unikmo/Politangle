import publicCatalogue from '../../lib/politparadoxes-public.json';
import type { CatalogueArticle } from '../../lib/politparadoxes-catalogue';
import { franceAfrique } from '../../lib/politparadox-france-afrique';
import Catalogue from './Catalogue';

const catalogueArticles = publicCatalogue as unknown as readonly CatalogueArticle[];
const catalogueCountries = [...new Set(catalogueArticles.map(c => c.country))].filter(c => c !== franceAfrique && c !== 'Universal').sort();

export default async function PolitParadoxesPage({ searchParams }: { searchParams: Promise<{ region?: string }> }) {
  const { region } = await searchParams;
  return <Catalogue articles={catalogueArticles} countries={catalogueCountries} initialCountry={region === 'france-afrique' ? franceAfrique : ''}/>;
}
