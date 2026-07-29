import { content, Lang } from '@/lib/content';

export default function About({ lang }: { lang: Lang }) {
  const t = content[lang].oMnie;

  return (
    <section className="section about-section" id="o-mnie">
      <div className="wrap about-single">
        <div className="section__head">
          <h2 className="sr-only">{content[lang].nav.oMnie}</h2>
          <span className="label">{t.eyebrow}</span>
        </div>
        <div className="about__copy">
          {t.paras.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
