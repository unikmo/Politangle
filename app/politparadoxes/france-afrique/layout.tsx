import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'France-Afrique: what changed and what stayed',
  description: 'A country-by-country guide to the monetary, defence and economic ties between France and African states since independence.',
};
export default function HistoryLayout({ children }: { children: ReactNode }) { return children; }
