import { content, Lang } from '@/lib/content';

export default function Cennik({ lang }: { lang: Lang }) {
  const t = content[lang].cennik;

  return (
    <section className="section cennik" id="cennik">
      <div className="wrap">
        <div className="section__head">
          <span className="label">{t.eyebrow}</span>
          <h2 className="section__title">{t.title}</h2>
          <p className="section__sub">{t.intro}</p>
        </div>

        <div className="cennik__grid">
          {t.tiers.map((tier, i) => (
            <div className="tier" key={i}>
              <h3 className="tier__name">{tier.name}</h3>
              <p className="tier__desc">{tier.desc}</p>
              <p className="tier__price">{tier.price}</p>
            </div>
          ))}
        </div>

        <p className="cennik__footnote">{t.footnote}</p>
      </div>
    </section>
  );
}
