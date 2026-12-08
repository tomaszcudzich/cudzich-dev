'use client';

import { useEffect, useState } from 'react';
import { content, Lang } from '@/lib/content';
import { EN_ENABLED, PHONE } from '@/lib/site';
import { VlMark, VlWordmark } from '@/components/VlLogo';

interface NavProps {
  lang: Lang;
  onLangChange: (l: Lang) => void;
  prefix?: string;
}

export default function Nav({ lang, onLangChange, prefix = '' }: NavProps) {
  const t = content[lang].nav;
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Kontakt nie ma osobnego linku — prowadzi do niego przycisk „Napisz” i pasek na telefonie.
  const links = [
    { href: `${prefix}#projekty`, label: t.work },
    { href: `${prefix}#uslugi`,  label: t.services },
    { href: `${prefix}#jak-pracuje`, label: t.process },
    { href: `${prefix}#cennik`, label: t.pricing },
    { href: `${prefix}#o-mnie`,  label: t.about },
  ];

  return (
    <>
      <header className={`nav${scrolled ? ' scrolled' : ''}`} id="nav">
        <div className="wrap nav__inner">
          <a className="logo" href={`${prefix}#top`} aria-label={`VL Code — ${t.role}`}>
            <VlMark className="logo__mark" />
            <span className="logo__text">
              <VlWordmark className="logo__name" />
              <span className="logo__role">{t.role}</span>
            </span>
          </a>

          <nav className="nav__links">
            {links.map((l) => (
              <a key={l.href} className="nav__link" href={l.href}>{l.label}</a>
            ))}
          </nav>

          <div className="nav__right">
            {EN_ENABLED && (
              <div className="lang" role="group" aria-label="Język / Language">
                <button
                  data-lang="pl"
                  aria-pressed={lang === 'pl' ? 'true' : 'false'}
                  onClick={() => onLangChange('pl')}
                >PL</button>
                <button
                  data-lang="en"
                  aria-pressed={lang === 'en' ? 'true' : 'false'}
                  onClick={() => onLangChange('en')}
                >EN</button>
              </div>
            )}
            <a className="nav__phone" href={PHONE.href}>{PHONE.display}</a>
            <a className="btn btn--gold nav__cta" href={`${prefix}#kontakt`}>{t.cta}</a>
            <button
              className="nav__burger"
              aria-label="Menu"
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>

        <nav className={`nav__mobile${menuOpen ? ' open' : ''}`}>
          {links.map((l) => (
            <a
              key={l.href}
              className="nav__link"
              href={l.href}
              onClick={() => setMenuOpen(false)}
            >{l.label}</a>
          ))}
        </nav>
      </header>

      {/* Telefon: stały pasek na dole ekranu, żeby kontakt był zawsze pod kciukiem.
          Poza <header>, bo backdrop-filter nagłówka zamknąłby position: fixed w jego obrysie. */}
      <div className="mobile-cta">
        <a href={PHONE.href}>{t.call}</a>
        <a href={`${prefix}#kontakt`}>{t.cta}</a>
      </div>
    </>
  );
}
