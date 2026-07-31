import { content, Lang } from '@/lib/content';

export default function Pricing({ lang }: { lang: Lang }) {
  const t = content[lang].pricing;

  return (
    <section className="section" id="cennik">
      <div className="wrap">
        <div className="section__head reveal">
          <div className="section-tag">
            <span className="num">{t.tag}</span>
            <span className="line" />
          </div>
          <h2 className="section__title">{t.title}</h2>
          <p className="section__sub">{t.sub}</p>
        </div>

        {t.groups.map((group) => (
          <div className="price-group" key={group.label}>
            <p className="price-group__label reveal">{group.label}</p>
            <div className="price-list">
              {group.items.map((item, i) => (
                <article
                  className="price-row reveal"
                  key={item.name}
                  style={i > 0 ? { ['--reveal-delay' as string]: `${i * 60}ms` } : undefined}
                >
                  <h3 className="price-row__name">{item.name}</h3>
                  <span className="price-row__price">{item.price}</span>
                  <p className="price-row__scope">{item.scope}</p>
                </article>
              ))}
            </div>
          </div>
        ))}

        <p className="price-note reveal">{t.note}</p>
      </div>
    </section>
  );
}
