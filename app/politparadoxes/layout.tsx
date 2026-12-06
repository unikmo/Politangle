import type { Metadata } from 'next';
import type { ReactNode } from 'react';
export const metadata: Metadata = { title: 'PolitParadoxes', robots: { index: true, follow: true } };
export default function PolitParadoxesLayout({ children }: { children: ReactNode }) { return children; }
