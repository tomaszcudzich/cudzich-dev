import { content, Lang } from '@/lib/content';

export default function Process({ lang }: { lang: Lang }) {
  const t = content[lang].process;

  return (
    <section className="section" id="jak-pracuje">
      <div className="wrap">
        <div className="section__head reveal">
          <div className="section-tag">
            <span className="num">{t.tag}</span>
            <span className="line" />
          </div>
          <h2 className="section__title">{t.title}</h2>
          <p className="section__sub">{t.sub}</p>
        </div>

        <div className="process-list">
          {t.steps.map((step, i) => (
            <article
              className="process-step reveal"
              key={step.num}
              style={i > 0 ? { ['--reveal-delay' as string]: `${i * 80}ms` } : undefined}
            >
              <span className="process-step__num">{step.num}</span>
              <div>
                <h3 className="process-step__title">{step.title}</h3>
                <p className="process-step__desc">{step.desc}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="process-note reveal">{t.note}</p>
      </div>
    </section>
  );
}
