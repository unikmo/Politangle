import { catalogueArticles, catalogueCountries } from '../../lib/politparadoxes-catalogue';
import { franceAfrique } from '../../lib/politparadox-france-afrique';
import Catalogue from './Catalogue';

export default async function PolitParadoxesPage({ searchParams }: { searchParams: Promise<{ region?: string }> }) {
  const { region } = await searchParams;
  return <Catalogue articles={catalogueArticles} countries={catalogueCountries} initialCountry={region === 'france-afrique' ? franceAfrique : ''}/>;
}
