import { content, Lang } from '@/lib/content';

export default function Hero({ lang }: { lang: Lang }) {
  const t = content[lang].hero;

  return (
    <section className="hero" id="hero">
      <div className="wrap hero__inner">
        <div className="hero__lead">
          <span className="tagline hero__eyebrow">{t.eyebrow}</span>

          <h1 className="display hero__quote">
            <span aria-hidden="true" className="hero__quote-mark">„</span>{t.quote}<span aria-hidden="true" className="hero__quote-mark">"</span>
          </h1>

          <p className="hero__subtitle">{t.subtitle}</p>

          <div className="hero__cta">
            <a className="btn btn--gold" href="#kontakt">{t.cta}</a>
            <a className="btn btn--ghost" href="#wdrozenia">
              <span>{t.ctaSecondary}</span>
              <span className="arrow" aria-hidden="true">↓</span>
            </a>
          </div>
          <p className="hero__cta-note">{t.ctaNote}</p>
        </div>
      </div>
    </section>
  );
}
