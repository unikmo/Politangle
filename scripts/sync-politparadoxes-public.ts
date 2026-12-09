import { writeFileSync } from 'node:fs';
import { catalogueArticles } from '../lib/politparadoxes-catalogue';

// Generate the browser-safe catalogue off the request path.
writeFileSync(new URL('../lib/politparadoxes-public.json', import.meta.url), JSON.stringify(catalogueArticles) + '\n');
