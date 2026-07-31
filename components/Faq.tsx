import { content, Lang } from '@/lib/content';

export default function Faq({ lang }: { lang: Lang }) {
  const t = content[lang].faq;

  return (
    <section className="section" id="pytania">
      <div className="wrap">
        <div className="section__head reveal">
          <div className="section-tag">
            <span className="num">{t.tag}</span>
            <span className="line" />
          </div>
          <h2 className="section__title">{t.title}</h2>
        </div>

        <div className="faq-list">
          {t.items.map((item, i) => (
            <details
              className="faq-item reveal"
              key={item.q}
              style={i > 0 ? { ['--reveal-delay' as string]: `${i * 70}ms` } : undefined}
            >
              <summary>{item.q}</summary>
              <p className="faq-item__a">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
