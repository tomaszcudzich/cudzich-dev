import { content, Lang } from '@/lib/content';

export default function Problem({ lang }: { lang: Lang }) {
  const t = content[lang].problem;

  return (
    <section className="section problem" id="problem">
      <div className="wrap">
        <div className="section__head">
          <span className="label">{t.eyebrow}</span>
          <h2 className="section__title problem__title">{t.title}</h2>
        </div>

        <ul className="problem__list">
          {t.points.map((point, i) => (
            <li className="problem__item" key={i}>
              <span className="problem__marker" aria-hidden="true">—</span>
              <span className="problem__text">{point}</span>
            </li>
          ))}
        </ul>

        <p className="problem__close">{t.close}</p>
      </div>
    </section>
  );
}
