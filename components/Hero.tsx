import { content, Lang } from '@/lib/content';
import { PHONE } from '@/lib/site';

export default function Hero({ lang }: { lang: Lang }) {
  const t = content[lang].hero;

  return (
    <section className="hero" id="hero">
      <div className="hero__grid" />
      <div className="wrap hero__inner">

        <div className="hero__lead">
          <div className="hero__tagline reveal">
            <span className="tagline">{t.tagline}</span>
          </div>
          <h1 className="display hero__title reveal" style={{ ['--reveal-delay' as string]: '80ms' }}>
            <span>{t.title1}</span>{' '}
            <em>{t.title2}</em>
          </h1>
          <p className="hero__desc reveal" style={{ ['--reveal-delay' as string]: '160ms' }}>
            {t.desc}
          </p>
          <div className="hero__cta reveal" style={{ ['--reveal-delay' as string]: '240ms' }}>
            <a className="btn btn--gold" href="#kontakt">{t.cta1}</a>
            <a className="btn btn--ghost" href="#projekty">
              <span>{t.cta2}</span>
              <span className="arrow">→</span>
            </a>
          </div>
          <p className="hero__note reveal" style={{ ['--reveal-delay' as string]: '300ms' }}>
            {t.note} {t.callLabel} <a href={PHONE.href}>{PHONE.display}</a>
          </p>
        </div>

        {/* Tylko na szerokim ekranie: panel i telefon z wdrożonych systemów, na danych zastępczych. */}
        <figure className="hero__visual reveal" style={{ ['--reveal-delay' as string]: '200ms' }}>
          <span className="demo-badge">{content[lang].projects.demoBadge}</span>
          <img className="hero__panel" src="/hero/panel.webp" width={1600} height={967} alt={t.panelAlt} fetchPriority="high" />
          <img className="hero__phone" src="/hero/telefon.webp" width={540} height={919} alt={t.phoneAlt} />
        </figure>

      </div>

    </section>
  );
}
