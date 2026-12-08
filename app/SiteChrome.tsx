'use client';

import Link from 'next/link';
import { useState } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { LanguageSelector, localePath, useLocale, type Locale } from './LocaleProvider';

const Mark = () => <span className="p-mark p-mark-logo" aria-hidden="true"><Image src="/images/politangle-mark.webp" alt="" width={44} height={44} priority /></span>;

type ChromeCopy = {
  method: string;
  learn: string;
  quizzes: string;
  schools: string;
  about: string;
  countries: string;
  guides: string;
  account: string;
  register: string;
  explore: string;
  practice: string;
  validation: string;
  privacy: string;
  imprint: string;
  terms: string;
  contact: string;
  faq: string;
};

const copy: Record<Locale, ChromeCopy> = {
  en: {
    method: 'Method', learn: 'Learn', guides: 'Guides', quizzes: 'Quizzes', countries: 'Countries', schools: 'For schools', about: 'About',
    account: 'Sign in', register: 'Register', explore: 'Explore', practice: 'Practice', validation: 'Validation',
    privacy: 'Privacy', imprint: 'Imprint', terms: 'Terms', contact: 'Contact', faq: 'FAQ',
  },
  de: {
    method: 'So funktioniert’s', learn: 'Wissen', guides: 'Themen', quizzes: 'Quizze', countries: 'Länder', schools: 'Für Schulen', about: 'Über Politangle',
    account: 'Anmelden', register: 'Registrieren', explore: 'Entdecken', practice: 'Wissen testen', validation: 'Qualität und Grenzen',
    privacy: 'Datenschutz', imprint: 'Impressum', terms: 'Nutzungsbedingungen', contact: 'Kontakt', faq: 'FAQ',
  },
  es: {
    method: 'Método', learn: 'Aprender', guides: 'Guías', quizzes: 'Quizzes', countries: 'Países', schools: 'Para centros', about: 'Acerca de',
    account: 'Iniciar sesión', register: 'Registrarse', explore: 'Explorar', practice: 'Práctica', validation: 'Validación',
    privacy: 'Privacidad', imprint: 'Aviso legal', terms: 'Condiciones', contact: 'Contacto', faq: 'Preguntas frecuentes',
  },
  fr: {
    method: 'Comment ça marche', learn: 'Comprendre', guides: 'Guides', quizzes: 'Quiz', countries: 'Pays', schools: 'Écoles', about: 'À propos',
    account: 'Se connecter', register: 'S’inscrire', explore: 'Découvrir', practice: 'S’entraîner', validation: 'Qualité et limites',
    privacy: 'Vie privée', imprint: 'Mentions légales', terms: 'Conditions', contact: 'Contact', faq: 'FAQ',
  },
  'pt-br': {
    method: 'Método', learn: 'Aprender', guides: 'Guias', quizzes: 'Quizzes', countries: 'Países', schools: 'Para escolas', about: 'Sobre',
    account: 'Entrar', register: 'Cadastrar-se', explore: 'Explorar', practice: 'Praticar', validation: 'Validação',
    privacy: 'Privacidade', imprint: 'Informações legais', terms: 'Termos', contact: 'Contato', faq: 'Perguntas frequentes',
  },
};

export function SiteHeader() {
  const { locale } = useLocale();
  const c = copy[locale];
  const pathname = usePathname();
  const href = (path: string) => localePath(locale, path);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuLabels: Record<Locale, [string, string]> = {
    en: ['Open menu', 'Close menu'], de: ['Menü öffnen', 'Menü schließen'],
    es: ['Abrir menú', 'Cerrar menú'], fr: ['Ouvrir le menu', 'Fermer le menu'],
    'pt-br': ['Abrir menu', 'Fechar menu'],
  };

  return (
    <header className="p-nav">
      <Link className="p-brand" href={href('/')}><Mark/><span>Politangle</span></Link>
      <nav id="politangle-primary-nav" className={mobileMenuOpen ? 'p-nav-main is-open' : 'p-nav-main'} aria-label="Primary navigation" onClick={() => setMobileMenuOpen(false)} onKeyDown={(event) => { if (event.key === 'Escape') setMobileMenuOpen(false); }}>
        <Link href={href('/quizzes')}>{c.quizzes}</Link>
        <Link href={href('/school')}>{c.schools}</Link>
        <Link href={href('/politparadoxes')} aria-current={pathname.endsWith('/politparadoxes') ? 'page' : undefined}>PolitParadoxes</Link>
        {/* On the explorer itself, reload its clean URL to reset imperatively managed filters. */}
        {pathname.endsWith('/electionwatch')
          ? <a href={href('/electionwatch')} aria-current="page">ElectionWatch</a>
          : <Link href={href('/electionwatch')}>ElectionWatch</Link>}
        <a className="p-mobile-nav-link" href={href('/account?mode=sign-in')}>{c.account}</a>
        <a className="p-mobile-nav-link" href={href('/account?mode=create')}>{c.register}</a>
      </nav>
      <div className="p-nav-actions">
        <LanguageSelector/>
        <button type="button" className="p-mobile-nav-toggle" aria-controls="politangle-primary-nav" aria-expanded={mobileMenuOpen} aria-label={mobileMenuOpen ? menuLabels[locale][1] : menuLabels[locale][0]} onClick={() => setMobileMenuOpen((open) => !open)}><span aria-hidden="true">{mobileMenuOpen ? '×' : '☰'}</span></button>
        <a className="p-account-link" href={href('/account?mode=sign-in')}>{c.account}</a>
        <span className="p-account-separator" aria-hidden="true">|</span>
        <a className="p-account-link" href={href('/account?mode=create')}>{c.register}</a>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const context = useLocale();
  const pathname = usePathname();
  const routeLocale = pathname.match(/^\/(en|de|es|fr|pt-br)(?=\/|$)/)?.[1] as Locale | undefined;
  const locale = routeLocale ?? context.locale;
  const c = copy[locale];
  const href = (path: string) => localePath(locale, path);

  return (
    <footer className="p-footer p-shell site-footer">
      <Link className="p-brand" href={href('/')}><Mark/><span><b>Politangle</b><small>politangle.org</small></span></Link>
      <nav className="p-footer-groups" aria-label={locale === 'de' ? 'Informationen und Rechtliches' : locale === 'fr' ? 'Informations et mentions légales' : locale === 'es' ? 'Información y aspectos legales' : locale === 'pt-br' ? 'Informações e assuntos legais' : 'Information and legal'}>
        <div className="p-footer-group">
          <h2>{c.explore}</h2>
          <Link href={href('/learn')}>{c.learn}</Link>
          <Link href={href('/method')}>{c.method}</Link>
          <Link href={href('/guides')}>{c.guides}</Link>
          <Link href={href('/countries')}>{c.countries}</Link>
        </div>
        <div className="p-footer-group">
          <h2>{locale === 'de' ? 'Hilfe & Kontakt' : locale === 'fr' ? 'Aide et contact' : locale === 'es' ? 'Ayuda y contacto' : locale === 'pt-br' ? 'Ajuda e contato' : 'Help & contact'}</h2>
          <Link href={href('/faq')}>{c.faq}</Link>
          <Link href={href('/contact')}>{c.contact}</Link>
        </div>
        <div className="p-footer-group">
          <h2>{locale === 'de' ? 'Vertrauen & Transparenz' : locale === 'fr' ? 'Confiance et transparence' : locale === 'es' ? 'Confianza y transparencia' : locale === 'pt-br' ? 'Confiança e transparência' : 'Trust & transparency'}</h2>
          <Link href={href('/about')}>{c.about}</Link><Link href={href('/validation')}>{c.validation}</Link>
          <Link href={href('/privacy')}>{c.privacy}</Link>
        </div>
        <div className="p-footer-group">
          <h2>{locale === 'de' ? 'Rechtliches' : locale === 'fr' ? 'Informations légales' : locale === 'es' ? 'Información legal' : locale === 'pt-br' ? 'Informações legais' : 'Legal'}</h2>
          <Link href={href('/imprint')}>{c.imprint}</Link>
          <Link href={href('/terms')}>{c.terms}</Link>
        </div>
      </nav>
      <small>© 2026 Politangle</small>
    </footer>
  );
}
